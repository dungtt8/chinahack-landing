#!/usr/bin/env bash
# Pulls the content that is LIVE on the server into your working tree, so you start from what the editors
# have, not from an old copy:
#   - items edited, added or removed on the site are taken over
#   - items you changed locally are kept
#   - items changed both ways are reported as CONFLICT (yours is kept; resolve by hand)
# Review the result with `git diff`, then commit.
#
#   ./pull-content.sh [ssh-target]      (default: $CH_SSH_TARGET or wp-vps; $CH_REMOTE_DIR or /opt/chinahack-landing)
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
CONTENT="deploy/wp-landing/wp/content"
TARGET="${1:-${CH_SSH_TARGET:-wp-vps}}"
REMOTE_DIR="${CH_REMOTE_DIR:-/opt/chinahack-landing}"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/ch-content.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/base" "$TMP/live"

for path in "$ROOT/$CONTENT"/*.json; do
  name="$(basename "$path")"
  if git -C "$ROOT" cat-file -e "HEAD:$CONTENT/$name" 2>/dev/null; then
    git -C "$ROOT" show "HEAD:$CONTENT/$name" > "$TMP/base/$name"
  fi
done

echo "==> Exporting the live content from $TARGET"
ssh -o BatchMode=yes -o ConnectTimeout=10 "$TARGET" \
  "cd '$REMOTE_DIR/deploy/wp-landing' && ./deploy.sh export-content --stdout" 2>"$TMP/ssh.err" \
  | tar -xf - -C "$TMP/live" || { cat "$TMP/ssh.err" >&2; echo "Export failed." >&2; exit 1; }

echo "==> Merging into $CONTENT"
set +e
node "$ROOT/deploy/wp-landing/wp/content-merge.mjs" merge "$TMP/base" "$ROOT/$CONTENT" "$TMP/live"
rc=$?
set -e

echo
git -C "$ROOT" status --short -- "$CONTENT"
if [ "$rc" -eq 2 ]; then
  echo "Conflicts remain (marked CONFLICT above): your version was kept, decide by hand." >&2
fi
echo "Next: review with git diff, git add, commit."
