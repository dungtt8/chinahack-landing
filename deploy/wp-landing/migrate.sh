#!/usr/bin/env bash
# Moves the "landing" WordPress from the old compose project to this folder, keeping all data.
#
#   ./migrate.sh backup     database dump + wp-content volume archive into ./backups
#   ./migrate.sh switch     backup, build, stop the old container (kept as <old>_old), start the new one
#   ./migrate.sh rollback   stop the new container and start the old one again
#
# Nothing is deleted: the database and the wp-content volume are shared by old and new containers,
# and the old container is only stopped and renamed.
set -euo pipefail
cd "$(dirname "$0")"

[ -f .env ] || { echo "Missing .env - run: cp env.example .env  and fill it in." >&2; exit 1; }

# Read KEY=value from .env without sourcing it (passwords may contain shell characters).
getenv() {
  local value
  value="$(grep -E "^$1=" .env | tail -n 1 | cut -d= -f2- || true)"
  value="${value%\"}"; value="${value#\"}"
  printf '%s' "${value:-${2:-}}"
}

OLD="$(getenv OLD_CONTAINER wp_landing)"
NEW_CONTAINER="$(getenv WP_CONTAINER wp_landing)"   # name given to the new container in docker-compose.yml
DB_CONTAINER="$(getenv DB_CONTAINER mariadb)"
DB_NAME="$(getenv LANDING_DB_NAME)"
DB_USER="$(getenv LANDING_DB_USER)"
DB_PASS="$(getenv LANDING_DB_PASSWORD)"
VOLUME="$(getenv LANDING_VOLUME)"
BACKUP_DIR="./backups"

for v in DB_NAME DB_USER DB_PASS VOLUME; do
  [ -n "${!v}" ] || { echo "Set LANDING_* values in .env (missing: $v)." >&2; exit 1; }
done

backup() {
  local ts; ts="$(date +%Y%m%d-%H%M%S)"
  mkdir -p "$BACKUP_DIR"

  echo "==> Dumping database $DB_NAME from $DB_CONTAINER"
  # The password is inherited from the environment (-e MYSQL_PWD without a value), not put on the command line.
  MYSQL_PWD="$DB_PASS" docker exec -e MYSQL_PWD "$DB_CONTAINER" \
    sh -c "command -v mariadb-dump >/dev/null && exec mariadb-dump -u'$DB_USER' --single-transaction '$DB_NAME' || exec mysqldump -u'$DB_USER' --single-transaction '$DB_NAME'" \
    | gzip > "$BACKUP_DIR/db-$ts.sql.gz"
  [ -s "$BACKUP_DIR/db-$ts.sql.gz" ] || { echo "Database dump is empty, aborting." >&2; exit 1; }

  echo "==> Archiving volume $VOLUME"
  docker run --rm -v "$VOLUME":/data:ro -v "$PWD/$BACKUP_DIR":/backup alpine \
    tar czf "/backup/wp-content-$ts.tar.gz" -C /data .

  echo "Backups written to $BACKUP_DIR:"
  ls -lh "$BACKUP_DIR"/*"$ts"*
}

wait_healthy() {
  echo "==> Waiting for the new container to become healthy"
  for _ in $(seq 1 30); do
    status="$(docker inspect -f '{{.State.Health.Status}}' "$NEW_CONTAINER" 2>/dev/null || echo missing)"
    [ "$status" = "healthy" ] && return 0
    sleep 5
  done
  return 1
}

rollback() {
  echo "==> Rolling back to the old container"
  docker compose down || true
  if docker inspect "${OLD}_old" >/dev/null 2>&1; then
    docker rename "${OLD}_old" "$OLD"
  fi
  docker start "$OLD"
  echo "Old container $OLD is running again."
}

switch() {
  docker inspect "$OLD" >/dev/null 2>&1 || { echo "Old container '$OLD' not found." >&2; exit 1; }
  docker inspect "${OLD}_old" >/dev/null 2>&1 && { echo "'${OLD}_old' already exists - finish or remove the previous attempt first." >&2; exit 1; }

  echo "==> Validating compose file"
  docker compose config -q

  backup

  echo "==> Building the new image"
  docker compose build

  echo
  echo "About to stop '$OLD' (kept as '${OLD}_old') and start the new container. Downtime is a few seconds."
  read -r -p "Continue? [y/N] " answer
  [ "$answer" = "y" ] || { echo "Aborted, nothing changed."; exit 0; }

  docker stop "$OLD"
  docker rename "$OLD" "${OLD}_old"

  if docker compose up -d && wait_healthy; then
    echo
    echo "New container is healthy. Check https://$(getenv LANDING_DOMAIN)/wp-login.php and the REST API."
    echo "Rollback any time with: ./migrate.sh rollback"
    echo "Once happy, remove the old service from the OLD compose file so it cannot be re-created by accident."
  else
    echo "New container failed - rolling back." >&2
    rollback
    exit 1
  fi
}

case "${1:-}" in
  backup)   backup ;;
  switch)   switch ;;
  rollback) rollback ;;
  *) echo "Usage: $0 backup|switch|rollback" >&2; exit 1 ;;
esac
