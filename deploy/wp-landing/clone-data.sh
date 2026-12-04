#!/usr/bin/env bash
# Copies the data of the OLD WordPress into this NEW instance, so both can run side by side.
#
#   ./clone-data.sh               dump old DB -> import into the new DB, copy uploads/plugins/languages,
#                                 rewrite URLs old -> new, compare row counts
#   ./clone-data.sh --overwrite   same, but allowed to replace tables that already exist in the new DB
#                                 (use this for the final re-sync right before switching)
#   ./clone-data.sh --final       the last sync before this instance takes over the OLD domain: implies
#                                 --overwrite and does NOT rewrite URLs (the data keeps the old domain)
#   ./clone-data.sh --yes         no confirmation prompts
#
# It only READS from the old database and volume and only WRITES to the new ones. Prerequisites:
#   - the new database and its user already exist (empty database), see env.example
#   - the new volume exists: docker volume create <LANDING_VOLUME>
#   - LANDING_TABLE_PREFIX equals the old site's table prefix (the tables are copied as they are)
#   - .env has the OLD_* values filled in
set -euo pipefail
cd "$(dirname "$0")"

[ -f .env ] || { echo "Missing .env - run: cp env.example .env  and fill it in." >&2; exit 1; }

overwrite=0; assume_yes=0; final=0
for arg in "$@"; do
  case "$arg" in
    --overwrite) overwrite=1 ;;
    --final) final=1; overwrite=1 ;;
    --yes) assume_yes=1 ;;
    *) echo "Usage: $0 [--overwrite] [--final] [--yes]" >&2; exit 1 ;;
  esac
done

# Read KEY=value from .env without sourcing it (passwords may contain shell characters).
getenv() {
  local value
  value="$(grep -E "^$1=" .env | tail -n 1 | cut -d= -f2- || true)"
  value="${value%\"}"; value="${value#\"}"
  printf '%s' "${value:-${2:-}}"
}

DB_CONTAINER="$(getenv DB_CONTAINER mariadb)"
NEW_CONTAINER="$(getenv WP_CONTAINER wp_landing)"
PREFIX="$(getenv LANDING_TABLE_PREFIX wp_)"
NEW_DB="$(getenv LANDING_DB_NAME)"; NEW_USER="$(getenv LANDING_DB_USER)"; NEW_PASS="$(getenv LANDING_DB_PASSWORD)"
NEW_VOLUME="$(getenv LANDING_VOLUME)"; NEW_URL="https://$(getenv LANDING_DOMAIN)"
OLD_DB="$(getenv OLD_DB_NAME)"; OLD_USER="$(getenv OLD_DB_USER)"; OLD_PASS="$(getenv OLD_DB_PASSWORD)"
OLD_VOLUME="$(getenv OLD_VOLUME)"; OLD_URL="$(getenv OLD_URL)"
# In final mode the new instance will serve the old domain, so URLs must stay as they are.
[ "$final" -eq 0 ] || NEW_URL="$OLD_URL"
BACKUP_DIR="./backups"

for v in NEW_DB NEW_USER NEW_PASS NEW_VOLUME OLD_DB OLD_USER OLD_PASS OLD_VOLUME OLD_URL; do
  [ -n "${!v}" ] || { echo "Missing value in .env for: $v" >&2; exit 1; }
done
[ "$NEW_URL" != "https://" ] || { echo "Set LANDING_DOMAIN in .env." >&2; exit 1; }
# Hard stop: never let the "new" side point at the old data.
[ "$OLD_DB" != "$NEW_DB" ] || { echo "OLD_DB_NAME and LANDING_DB_NAME are the same. Refusing to continue." >&2; exit 1; }
[ "$OLD_VOLUME" != "$NEW_VOLUME" ] || { echo "OLD_VOLUME and LANDING_VOLUME are the same. Refusing to continue." >&2; exit 1; }
[ "$final" -eq 1 ] || [ "${OLD_URL%/}" != "${NEW_URL%/}" ] || { echo "OLD_URL and the new URL are the same. Refusing to continue (use --final for the takeover sync)." >&2; exit 1; }
docker volume inspect "$OLD_VOLUME" >/dev/null
docker volume inspect "$NEW_VOLUME" >/dev/null

# mysql/mariadb client calls. The password is exported only for the docker CLI process and inherited
# with `-e MYSQL_PWD` (no value), so it never appears in the process list.
sql() { # sql <db> <user> <pass> <query>
  MYSQL_PWD="$3" docker exec -e MYSQL_PWD -e DB="$1" -e DBUSER="$2" "$DB_CONTAINER" sh -c \
    'c=$(command -v mariadb || command -v mysql); exec "$c" -u"$DBUSER" -N -B "$DB" -e "$0"' "$4"
}
dump() { # dump <db> <user> <pass>
  MYSQL_PWD="$3" docker exec -e MYSQL_PWD -e DB="$1" -e DBUSER="$2" "$DB_CONTAINER" sh -c \
    'c=$(command -v mariadb-dump || command -v mysqldump); exec "$c" -u"$DBUSER" --single-transaction --add-drop-table "$DB"'
}
import_sql() { # import_sql <db> <user> <pass>   (reads stdin)
  MYSQL_PWD="$3" docker exec -i -e MYSQL_PWD -e DB="$1" -e DBUSER="$2" "$DB_CONTAINER" sh -c \
    'c=$(command -v mariadb || command -v mysql); exec "$c" -u"$DBUSER" "$DB"'
}
counts() { # counts <db> <user> <pass>
  sql "$1" "$2" "$3" "SELECT post_type, post_status, COUNT(*) FROM ${PREFIX}posts WHERE post_status IN ('publish','draft','private') GROUP BY post_type, post_status ORDER BY post_type, post_status"
}
wpcli() { docker exec -u www-data "$NEW_CONTAINER" wp --path=/var/www/html "$@"; }
confirm() {
  [ "$assume_yes" -eq 1 ] && return 0
  read -r -p "$1 [y/N] " answer
  [ "$answer" = "y" ] || { echo "Aborted, nothing further changed."; exit 0; }
}

echo "Old site : $OLD_URL  (db $OLD_DB, volume $OLD_VOLUME)"
echo "New site : $NEW_URL  (db $NEW_DB, volume $NEW_VOLUME, container $NEW_CONTAINER)"
echo

# The old DB must actually use the prefix we expect, otherwise the compose file would not find the tables.
[ "$(sql "$OLD_DB" "$OLD_USER" "$OLD_PASS" "SHOW TABLES LIKE '${PREFIX}posts'" | wc -l | tr -d ' ')" = "1" ] \
  || { echo "Table ${PREFIX}posts not found in $OLD_DB. Set LANDING_TABLE_PREFIX to the old site's prefix." >&2; exit 1; }

existing="$(sql "$NEW_DB" "$NEW_USER" "$NEW_PASS" "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE()")"
if [ "$existing" != "0" ] && [ "$overwrite" -eq 0 ]; then
  echo "The new database $NEW_DB already has $existing table(s). Re-run with --overwrite to replace them." >&2
  exit 1
fi
[ "$existing" = "0" ] || echo "Note: $existing table(s) in $NEW_DB will be replaced."

confirm "Copy data from the OLD site into the NEW one?"

mkdir -p "$BACKUP_DIR"
ts="$(date +%Y%m%d-%H%M%S)"

echo "==> 1/6 Dumping the old database (read-only)"
dump "$OLD_DB" "$OLD_USER" "$OLD_PASS" | gzip > "$BACKUP_DIR/clone-source-$ts.sql.gz"
[ -s "$BACKUP_DIR/clone-source-$ts.sql.gz" ] || { echo "Dump is empty, aborting." >&2; exit 1; }
ls -lh "$BACKUP_DIR/clone-source-$ts.sql.gz"

echo "==> 2/6 Importing into the new database"
gunzip -c "$BACKUP_DIR/clone-source-$ts.sql.gz" | import_sql "$NEW_DB" "$NEW_USER" "$NEW_PASS"

echo "==> 3/6 Copying uploads, plugins, languages from the old volume"
docker run --rm -v "$OLD_VOLUME":/from:ro -v "$NEW_VOLUME":/to alpine sh -c '
  set -e
  for d in uploads plugins languages; do
    if [ -d "/from/$d" ]; then
      mkdir -p "/to/$d"
      if [ "$d" = plugins ]; then
        # next-revalidate is shipped by the image (ch-entrypoint); never overwrite it with the old copy.
        (cd /from/plugins && tar cf - --exclude=./next-revalidate .) | (cd /to/plugins && tar xf -)
      else
        cp -a "/from/$d/." "/to/$d/"
      fi
      echo "   copied $d"
    fi
  done
  if [ -f /from/object-cache.php ]; then cp -a /from/object-cache.php /to/object-cache.php; echo "   copied object-cache.php"; fi
  chown -R 33:33 /to
'

echo "==> 4/6 Starting the new container"
docker compose up -d
for _ in $(seq 1 30); do
  [ "$(docker inspect -f '{{.State.Health.Status}}' "$NEW_CONTAINER" 2>/dev/null || echo missing)" = "healthy" ] && break
  sleep 5
done
[ "$(docker inspect -f '{{.State.Health.Status}}' "$NEW_CONTAINER" 2>/dev/null || echo missing)" = "healthy" ] \
  || { echo "$NEW_CONTAINER is not healthy. Check: docker logs $NEW_CONTAINER" >&2; exit 1; }

if [ "$final" -eq 1 ]; then
  echo "==> 5/6 Final mode: URLs are NOT rewritten, the data keeps $OLD_URL"
else
  echo "==> 5/6 Rewriting URLs: $OLD_URL -> $NEW_URL"
  OLD_ESC="${OLD_URL//\//\\/}"; NEW_ESC="${NEW_URL//\//\\/}"   # also fix JSON-escaped URLs (block markup)
  echo "   dry run:"
  wpcli search-replace "${OLD_URL%/}" "${NEW_URL%/}" --all-tables --skip-columns=guid --dry-run --report-changed-only || true
  confirm "Apply the URL rewrite to the NEW database?"
  wpcli search-replace "${OLD_URL%/}" "${NEW_URL%/}" --all-tables --skip-columns=guid --report-changed-only
  wpcli search-replace "${OLD_ESC%/}" "${NEW_ESC%/}" --all-tables --skip-columns=guid --report-changed-only || true
fi
wpcli cache flush || true
wpcli rewrite flush || true

echo "==> 6/6 Comparing published/draft rows (old vs new)"
if diff <(counts "$OLD_DB" "$OLD_USER" "$OLD_PASS") <(counts "$NEW_DB" "$NEW_USER" "$NEW_PASS"); then
  echo "   identical:"
  counts "$NEW_DB" "$NEW_USER" "$NEW_PASS" | sed 's/^/   /'
else
  echo "   ^ differences above ('<' old, '>' new). Expected only if the old site changed during the copy." >&2
fi

echo
echo "Done. Next: ./deploy.sh   (syncs theme/plugins, applies provision and JSON content to the new instance)"
echo "NEXTJS_URL stays empty until you switch the frontend, so this instance does not revalidate production."
