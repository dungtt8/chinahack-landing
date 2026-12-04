#!/bin/bash
# Syncs the theme and plugins baked into the image into the wp-content volume, then hands over to
# the official WordPress entrypoint. Unlike a "copy if missing" approach this always overwrites,
# so the repo stays the single source of truth for this code.
set -euo pipefail

WP_CONTENT=/var/www/html/wp-content
THEME_SLUG="${WP_THEME_SLUG:-nextjs-headless}"

sync_dir() {
  local src="$1" dst="$2"
  [ -d "$src" ] || return 0
  mkdir -p "$(dirname "$dst")"
  rm -rf "${dst}.ch-new"
  cp -a "$src" "${dst}.ch-new"
  rm -rf "$dst"
  mv "${dst}.ch-new" "$dst"
  chown -R www-data:www-data "$dst"
}

# Only when starting the web server (not for one-off commands).
case "${1:-}" in
  apache2*|php-fpm*)
    echo "[ch] syncing theme '${THEME_SLUG}' and plugins from the image"
    sync_dir /usr/src/ch/theme "${WP_CONTENT}/themes/${THEME_SLUG}"
    sync_dir /usr/src/ch/plugins/next-revalidate "${WP_CONTENT}/plugins/next-revalidate"
    ;;
esac

exec docker-entrypoint.sh "$@"
