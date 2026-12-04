#!/usr/bin/env bash
# Enables the repo's git hooks (deploy/wp-landing/githooks) for this clone. Run once.
#   to switch off:  git config --unset core.hooksPath
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
chmod +x deploy/wp-landing/githooks/pre-commit deploy/wp-landing/pull-content.sh
git config core.hooksPath deploy/wp-landing/githooks
echo "Hooks enabled: core.hooksPath = deploy/wp-landing/githooks"
echo "  pre-commit  compares the content JSON you commit with what is live (needs 'ssh ${CH_SSH_TARGET:-wp-vps}')"
