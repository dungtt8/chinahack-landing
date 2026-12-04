#!/usr/bin/env bash
# Moves the OLD WordPress domain (OLD_URL) to this NEW instance, with a quick way back.
#
#   ./cutover.sh switch     final data sync, stop the old container, serve the old domain from this instance
#   ./cutover.sh rollback   put the old container back on the old domain
#
# What happens in `switch`:
#   1. ./clone-data.sh --final   fresh copy of the old DB + files (URLs stay on the old domain)
#   2. stop the OLD container     the old domain is released (its data stays untouched for rollback)
#   3. LANDING_DOMAIN := old domain and BLOCK_OUTBOUND_HTTP := 0 in .env (backup: .env.pre-cutover), then `docker compose up -d`
#   4. checks: health, siteurl, public REST answer; any failure triggers an automatic rollback
#   5. ./deploy.sh --no-pull --yes   provision + JSON content on top of the fresh data
#
# Traefik reuses the certificate it already holds for the old domain; DNS does not change.
# Everything written after the switch exists only in the new instance (rolling back loses it).
set -euo pipefail
cd "$(dirname "$0")"

[ -f .env ] || { echo "Missing .env" >&2; exit 1; }

getenv() {
  local value
  value="$(grep -E "^$1=" .env | tail -n 1 | cut -d= -f2- || true)"
  value="${value%\"}"; value="${value#\"}"
  printf '%s' "${value:-${2:-}}"
}

OLD="$(getenv OLD_CONTAINER wp_landing)"
NEW="$(getenv WP_CONTAINER wp_landing)"
OLD_URL="$(getenv OLD_URL)"
OLD_DOMAIN="${OLD_URL#*://}"; OLD_DOMAIN="${OLD_DOMAIN%%/*}"
CURRENT_DOMAIN="$(getenv LANDING_DOMAIN)"

[ -n "$OLD_DOMAIN" ] || { echo "Set OLD_URL in .env." >&2; exit 1; }
[ "$OLD" != "$NEW" ] || { echo "OLD_CONTAINER and WP_CONTAINER are the same ('$NEW'). Nothing to switch between." >&2; exit 1; }

healthy() { [ "$(docker inspect -f '{{.State.Health.Status}}' "$1" 2>/dev/null || echo missing)" = "healthy" ]; }
wait_healthy() {
  for _ in $(seq 1 30); do healthy "$1" && return 0; sleep 5; done
  return 1
}
confirm() {
  read -r -p "$1 [y/N] " answer
  [ "$answer" = "y" ] || { echo "Aborted, nothing changed."; exit 0; }
}

rollback() {
  echo "==> Rolling back: the old container serves $OLD_DOMAIN again"
  docker stop "$NEW" >/dev/null 2>&1 || true
  if [ -f .env.pre-cutover ]; then
    cp .env.pre-cutover .env
  fi
  docker start "$OLD" >/dev/null
  # The old container may have no healthcheck, so only check that it is running.
  sleep 3
  if docker inspect -f '{{.State.Running}}' "$OLD" | grep -q true; then
    echo "   $OLD is running."
  else
    echo "   $OLD is not running; check: docker logs $OLD" >&2
  fi
  # Bring the test instance back on its own domain. Its data now holds the old domain's URLs,
  # so re-run ./clone-data.sh --overwrite if you want to keep testing with it.
  docker compose up -d >/dev/null 2>&1 || true
  echo "Rolled back. The new instance is back on '$(getenv LANDING_DOMAIN)'."
}

switch() {
  [ "$CURRENT_DOMAIN" != "$OLD_DOMAIN" ] || { echo "LANDING_DOMAIN is already $OLD_DOMAIN: nothing to switch (or the cutover already happened)." >&2; exit 1; }
  docker inspect -f '{{.State.Running}}' "$OLD" 2>/dev/null | grep -q true || { echo "Old container '$OLD' is not running." >&2; exit 1; }
  healthy "$NEW" || { echo "New container '$NEW' is not healthy. Run ./deploy.sh first and check it on $CURRENT_DOMAIN." >&2; exit 1; }

  echo "Cutover: $OLD_DOMAIN  ($OLD  ->  $NEW)"
  if [ -z "$(getenv NEXTJS_URL)" ] || [ -z "$(getenv WORDPRESS_WEBHOOK_SECRET)" ]; then
    echo
    echo "WARNING: NEXTJS_URL or WORDPRESS_WEBHOOK_SECRET is empty in .env."
    echo "         After the switch edits will not refresh the Next.js site until you set them and run ./deploy.sh."
    confirm "Continue anyway?"
  fi
  echo
  echo "Before continuing: editors must stop editing the OLD site, and nobody should submit forms."
  confirm "Start the cutover?"

  echo "==> 1/5 Final data sync"
  ./clone-data.sh --final --yes

  echo "==> 2/5 Stopping the old container (data untouched)"
  docker stop "$OLD" >/dev/null

  echo "==> 3/5 Serving $OLD_DOMAIN from $NEW"
  # From here on the old container is down: any failure must put it back.
  if ! cp .env .env.pre-cutover; then echo "Could not back up .env." >&2; rollback; exit 1; fi
  set_env() { # set_env KEY VALUE  (replace the line or append it)
    if grep -q "^$1=" .env; then
      sed -i.bak "s#^$1=.*#$1=$2#" .env && rm -f .env.bak
    else
      printf '%s=%s\n' "$1" "$2" >> .env
    fi
  }
  # The live site must be able to call out again (webhooks, deploy hooks, updates).
  { set_env LANDING_DOMAIN "$OLD_DOMAIN" && set_env BLOCK_OUTBOUND_HTTP 0; } \
    || { echo "Could not update .env." >&2; rollback; exit 1; }
  if ! docker compose up -d; then
    echo "docker compose up failed." >&2
    rollback
    exit 1
  fi

  echo "==> 4/5 Checks"
  if ! wait_healthy "$NEW"; then echo "New container is not healthy." >&2; rollback; exit 1; fi
  siteurl="$(docker exec -u www-data "$NEW" wp --path=/var/www/html option get siteurl 2>/dev/null || true)"
  if [ "${siteurl%/}" != "${OLD_URL%/}" ]; then
    echo "siteurl is '$siteurl', expected '$OLD_URL'." >&2; rollback; exit 1
  fi
  code="000"
  for _ in $(seq 1 12); do
    code="$(curl -s -o /dev/null -w '%{http_code}' "${OLD_URL%/}/wp-json/wp/v2/mentor?per_page=1" || true)"
    [ "$code" = "200" ] && break
    sleep 5
  done
  if [ "$code" != "200" ]; then
    echo "Public REST check on ${OLD_URL%/} returned HTTP $code." >&2; rollback; exit 1
  fi
  echo "   health ok, siteurl ok, REST answers HTTP 200 on the public domain"

  echo "==> 5/5 Provisioning (plugins, options, JSON content)"
  ./deploy.sh --no-pull --yes || echo "Provisioning reported a problem; the site itself is up. Re-run ./deploy.sh after checking its output." >&2

  echo
  echo "Done. $OLD_DOMAIN is now served by $NEW."
  echo "Old container '$OLD' is stopped, not removed. Keep it for a few days; roll back with ./cutover.sh rollback."
}

case "${1:-}" in
  switch)   switch ;;
  rollback) rollback ;;
  *) echo "Usage: $0 switch|rollback" >&2; exit 1 ;;
esac
