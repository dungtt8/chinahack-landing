#!/usr/bin/env bash
# Ships the WordPress code of this checkout to the VPS over SSH (a tar stream, no git on the server)
# and, unless told otherwise, runs deploy.sh there. Used by the GitHub Actions workflow and by hand.
#
#   ./ship.sh user@host|alias [--port N] [--identity ~/.ssh/key] [--remote-dir /opt/chinahack-landing]
#                       [--sha <commit>] [--no-deploy]
#
#   --no-deploy   only copy the files (first-time setup, before clone-data.sh)
#   The target can be a Host alias from ~/.ssh/config; --port and --identity are only passed to ssh
#   when given, so the alias keeps its own port and key.
#
# Only files tracked by git are shipped, so a local .env or backups/ can never leave your machine.
# On the server the repo-owned directories are replaced; .env, backups/ and everything else stay.
set -euo pipefail

usage() { sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'; }

target=""; port=""; identity=""; remote_dir="/opt/chinahack-landing"; sha=""; deploy=1
while [ $# -gt 0 ]; do
  case "$1" in
    --port) port="${2:?--port needs a value}"; shift 2 ;;
    --identity) identity="${2:?--identity needs a value}"; shift 2 ;;
    --remote-dir) remote_dir="${2:?--remote-dir needs a value}"; shift 2 ;;
    --sha) sha="${2:?--sha needs a value}"; shift 2 ;;
    --no-deploy) deploy=0; shift ;;
    -h|--help) usage; exit 0 ;;
    -*) echo "Unknown option: $1" >&2; usage >&2; exit 1 ;;
    *) [ -z "$target" ] || { echo "Only one target is allowed." >&2; exit 1; }; target="$1"; shift ;;
  esac
done
[ -n "$target" ] || { usage >&2; exit 1; }

cd "$(git rev-parse --show-toplevel)"
sha="${sha:-$(git rev-parse HEAD)}"
paths=(deploy/wp-landing wordpress-theme/theme wordpress-theme/next-revalidate)

if [ -n "$(git status --porcelain --untracked-files=no -- "${paths[@]}")" ]; then
  echo "Note: uncommitted changes in the shipped paths are sent as they are on disk (commit $sha)." >&2
fi

ssh_opts=(-o StrictHostKeyChecking=yes -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=30)
[ -z "$port" ] || ssh_opts+=(-p "$port")
[ -z "$identity" ] || ssh_opts+=(-i "$identity")

q_dir="$(printf '%q' "$remote_dir")"
q_sha="$(printf '%q' "$sha")"
# Runs on the server: unpack into a scratch directory, replace the repo-owned directories, keep the rest.
remote="set -euo pipefail; mkdir -p $q_dir; cd $q_dir; rm -rf .incoming; mkdir .incoming; \
tar --no-same-owner -xf - -C .incoming; \
rm -rf wordpress-theme deploy/wp-landing/wp deploy/wp-landing/wp-hardening deploy/wp-landing/php-config; \
cp -a .incoming/. .; rm -rf .incoming; printf '%s\n' $q_sha > deploy/wp-landing/.deployed-sha"
if [ "$deploy" -eq 1 ]; then
  # stdin is the tar stream above; deploy.sh must not read it.
  remote="$remote; cd deploy/wp-landing && ./deploy.sh --yes --no-pull </dev/null"
fi

echo "==> Shipping commit ${sha:0:12} to $target:$remote_dir"
# COPYFILE_DISABLE stops macOS tar from adding ._* metadata files.
git ls-files -z -- "${paths[@]}" | COPYFILE_DISABLE=1 tar --null -T - -cf - | ssh "${ssh_opts[@]}" "$target" "$remote"
echo "==> Done ($([ "$deploy" -eq 1 ] && echo 'shipped and deployed' || echo 'files only, not deployed'))"
