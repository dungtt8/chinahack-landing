#!/usr/bin/env bash
# One-command deploy of the landing WordPress, run on the VPS from a clone of this repo.
#
#   ./deploy.sh              git pull, build image, restart, show the provision plan, ask, apply
#   ./deploy.sh --yes        same without the confirmation prompt (used by CI)
#   ./deploy.sh plan         show what provisioning would change on the running container
#   ./deploy.sh export       capture the live plugins / options / ACF groups into the repo, to commit
#   ./deploy.sh export-content [post_type ...]
#                            dump existing posts (default: university success_story mentor) to wp/content/*.json
#
# Add --no-pull to skip `git pull` (e.g. when deploying a local checkout).
set -euo pipefail
cd "$(dirname "$0")"
REPO_ROOT="$(git rev-parse --show-toplevel)"

assume_yes=0; no_pull=0; cmd="deploy"; extra=()
for arg in "$@"; do
  case "$arg" in
    --yes) assume_yes=1 ;;
    --no-pull) no_pull=1 ;;
    deploy|plan|export|export-content) cmd="$arg" ;;
    *) extra+=("$arg") ;;
  esac
done
if [ "$cmd" != "export-content" ] && [ "${#extra[@]}" -gt 0 ]; then
  echo "Usage: $0 [deploy|plan|export|export-content [post_type ...]] [--yes] [--no-pull]" >&2
  exit 1
fi

[ -f .env ] || { echo "Missing .env - run: cp env.example .env  and fill it in." >&2; exit 1; }

# Container name of THIS instance (differs from the old one when running side by side).
CONTAINER="$(grep -E '^WP_CONTAINER=' .env | tail -n 1 | cut -d= -f2- | tr -d '"')"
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
    git -C "$REPO_ROOT" status --short -- deploy/wp-landing/wp wordpress-theme/theme/acf-json
    ;;

  export-content)
    tmp="/tmp/ch-content"
    "${WP[@]}" rm -rf "$tmp"
    "${WP[@]}" wp --path=/var/www/html eval-file /usr/local/share/ch/export-content.php "$tmp" ${extra[@]+"${extra[@]}"}
    mkdir -p ./wp/content
    docker cp "$CONTAINER:$tmp/." ./wp/content/
    echo
    echo "Exported. Review and commit (validate with: node wp/validate-content.mjs):"
    git -C "$REPO_ROOT" status --short -- deploy/wp-landing/wp/content
    ;;

  deploy)
    if [ "$no_pull" -eq 0 ]; then
      echo "==> git pull"
      git -C "$REPO_ROOT" pull --ff-only
    fi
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
