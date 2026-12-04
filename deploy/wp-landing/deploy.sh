#!/usr/bin/env bash
# One-command deploy of the landing WordPress, run on the VPS. The code arrives either through
# ship.sh / the GitHub Actions workflow (no git on the server, use --no-pull) or from a git clone.
#
#   ./deploy.sh              (git pull if this is a clone), build image, restart, show the provision plan, ask, apply
#   ./deploy.sh --yes        same without the confirmation prompt (used by CI)
#   ./deploy.sh plan         show what provisioning would change on the running container
#   ./deploy.sh export       capture the live plugins / options / ACF groups into the repo, to commit
#   ./deploy.sh export-content [post_type ...]
#                            dump the managed content types (default: every type that has a file in wp/content)
#                            to wp/content/*.json; name a type (e.g. mentor) to bring it under management
#   ./deploy.sh export-content --stdout [post_type ...]
#                            same, but stream a tar of the files to stdout and write nothing on the server
#                            (used by the pre-commit hook and pull-content.sh)
#
# Add --no-pull to skip `git pull` (always skipped when there is no git checkout).
set -euo pipefail
cd "$(dirname "$0")"
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || (cd ../.. && pwd))"
HAS_GIT=0; git rev-parse --git-dir >/dev/null 2>&1 && HAS_GIT=1

assume_yes=0; no_pull=0; to_stdout=0; cmd="deploy"; extra=()
for arg in "$@"; do
  case "$arg" in
    --yes) assume_yes=1 ;;
    --no-pull) no_pull=1 ;;
    --stdout) to_stdout=1 ;;
    deploy|plan|export|export-content) cmd="$arg" ;;
    *) extra+=("$arg") ;;
  esac
done
if [ "$cmd" != "export-content" ] && [ "${#extra[@]}" -gt 0 ]; then
  echo "Usage: $0 [deploy|plan|export|export-content [--stdout] [post_type ...]] [--yes] [--no-pull]" >&2
  exit 1
fi

[ -f .env ] || { echo "Missing .env - run: cp env.example .env  and fill it in." >&2; exit 1; }

set_env() { # set_env KEY VALUE  (replace the line or append it)
  if grep -q "^$1=" .env; then
    sed -i.bak "s#^$1=.*#$1=$2#" .env && rm -f .env.bak
  else
    printf '%s=%s\n' "$1" "$2" >> .env
  fi
}

# Container name of THIS instance (differs from the old one when running side by side).
# `|| true`: a missing line must fall back to the default, not stop the script (set -e + pipefail).
CONTAINER="$(grep -E '^WP_CONTAINER=' .env | tail -n 1 | cut -d= -f2- | tr -d '"' || true)"
CONTAINER="${CONTAINER:-wp_landing}"
WP=(docker exec -u www-data "$CONTAINER")

wait_healthy() {
  echo "==> Waiting for $CONTAINER to become healthy"
  for _ in $(seq 1 30); do
    [ "$(docker inspect -f '{{.State.Health.Status}}' "$CONTAINER" 2>/dev/null || echo missing)" = "healthy" ] && return 0
    sleep 5
  done
  echo "$CONTAINER did not become healthy. Check: docker logs $CONTAINER" >&2
  return 1
}

case "$cmd" in
  plan)
    "${WP[@]}" ch-provision plan
    ;;

  export)
    tmp="/tmp/ch-export"
    "${WP[@]}" rm -rf "$tmp"
    "${WP[@]}" wp --path=/var/www/html eval-file /usr/local/share/ch/export-state.php "$tmp"
    docker cp "$CONTAINER:$tmp/plugins.json" ./wp/plugins.json
    docker cp "$CONTAINER:$tmp/options.json" ./wp/options.json
    mkdir -p "$REPO_ROOT/wordpress-theme/theme/acf-json"
    docker cp "$CONTAINER:$tmp/acf-json/." "$REPO_ROOT/wordpress-theme/theme/acf-json/" 2>/dev/null || true
    echo
    echo "Captured. Review and commit:"
    if [ "$HAS_GIT" -eq 1 ]; then git -C "$REPO_ROOT" status --short -- deploy/wp-landing/wp wordpress-theme/theme/acf-json; else echo "(no git here: copy ./wp and wordpress-theme/theme/acf-json into your checkout and commit)"; fi
    ;;

  export-content)
    tmp="/tmp/ch-content"
    "${WP[@]}" rm -rf "$tmp"
    if [ "$to_stdout" -eq 1 ]; then
      # Only the tar goes to stdout; everything else (WP-CLI's messages) goes to stderr.
      "${WP[@]}" wp --path=/var/www/html eval-file /usr/local/share/ch/export-content.php "$tmp" ${extra[@]+"${extra[@]}"} >&2
      "${WP[@]}" tar -C "$tmp" -cf - .
      "${WP[@]}" rm -rf "$tmp"
      exit 0
    fi
    "${WP[@]}" wp --path=/var/www/html eval-file /usr/local/share/ch/export-content.php "$tmp" ${extra[@]+"${extra[@]}"}
    mkdir -p ./wp/content
    docker cp "$CONTAINER:$tmp/." ./wp/content/
    echo
    echo "Exported. Review and commit (validate with: node wp/validate-content.mjs):"
    if [ "$HAS_GIT" -eq 1 ]; then git -C "$REPO_ROOT" status --short -- deploy/wp-landing/wp/content; else echo "(no git here: copy ./wp/content into your checkout and commit)"; fi
    ;;

  deploy)
    if [ "$no_pull" -eq 0 ] && [ "$HAS_GIT" -eq 1 ]; then
      echo "==> git pull"
      git -C "$REPO_ROOT" pull --ff-only
    fi
    [ ! -f .deployed-sha ] || echo "==> Deploying commit $(cut -c1-12 .deployed-sha)"
    # The two files bind-mounted into the container are replaced (new inode) on every update, and a
    # running container would keep seeing the old ones. Their hash is a compose label, so a change
    # recreates the container.
    set_env CONFIG_HASH "$(cat wp-hardening/*.php php-config/*.ini 2>/dev/null | sha256sum | cut -c1-16)"
    docker compose config -q
    echo "==> Building image"
    docker compose build
    echo "==> Restarting container (code is synced into the volume on start)"
    docker compose up -d
    wait_healthy

    echo "==> Provision plan"
    "${WP[@]}" ch-provision plan
    if [ "$assume_yes" -eq 0 ]; then
      read -r -p "Apply these changes? [y/N] " answer
      [ "$answer" = "y" ] || { echo "Stopped before applying. The new code is already running."; exit 0; }
    fi

    echo "==> Applying (pass 1)"
    "${WP[@]}" ch-provision apply
    # Pass 2 runs migrations that had to wait for a theme/plugin change from pass 1. Cheap when nothing is pending.
    echo "==> Applying (pass 2)"
    "${WP[@]}" ch-provision apply
    echo "Done."
    ;;
esac
