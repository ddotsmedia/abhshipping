#!/bin/bash
# Run ON the VPS by Claude Code (read the header, never blind-run). Scope: abhshipping only.
# Usage: bash vps-setup.sh <domain> <web_port>      e.g. new.abhshipping.com 3301
set -euo pipefail
DOMAIN="${1:?domain}"; PORT="${2:?port}"
APP_DIR="/opt/abh"
SRC="$(cd "$(dirname "$0")" && pwd)"

# gates: abort, never fix, never clean
FREE_GB=$(df --output=avail -BG / | tail -1 | tr -dc 0-9); [ "$FREE_GB" -ge 15 ] || { echo "ABORT disk"; exit 1; }
ss -ltn | awk '{print $4}' | grep -q ":${PORT}\$" && { echo "ABORT port $PORT busy"; exit 1; }
grep -rqs "127.0.0.1:${PORT}\b" /etc/nginx/ && { echo "ABORT port $PORT referenced in nginx"; exit 1; }
docker ps --format '{{.Ports}}' | grep -q ":${PORT}->" && { echo "ABORT port $PORT used by docker"; exit 1; }
nginx -t

mkdir -p "$APP_DIR"
[ "$(realpath "$SRC/../docker-compose.yml")" = "$(realpath "$APP_DIR/docker-compose.yml")" ] || cp "$SRC/../docker-compose.yml" "$APP_DIR/docker-compose.yml"

if [ ! -f "$APP_DIR/.env" ]; then
  umask 077
  cat > "$APP_DIR/.env" <<ENV
POSTGRES_PASSWORD=$(openssl rand -hex 24)
AUTH_SECRET=$(openssl rand -base64 32)
AUTH_URL=https://${DOMAIN}
RESEND_API_KEY=
QUOTE_RECIPIENT_EMAIL=info@abhshipping.com
WEB_PORT=${PORT}
WEB_IMAGE=ghcr.io/ddotsmedia/abhshipping:latest
ENV
fi

CONF=/etc/nginx/sites-available/abh-${DOMAIN}
[ -e "$CONF" ] && { echo "ABORT vhost exists: $CONF"; exit 1; }
sed -e "s/__WEB_PORT__/${PORT}/g" -e "s/__DOMAIN__/${DOMAIN}/g" "$SRC/nginx/site.conf.tpl" > "$CONF"
echo "vhost written: $CONF (not enabled yet; HTTPS block needs the cert first)"
echo "NEXT (Claude Code): certbot certonly --webroot -d ${DOMAIN} -d www.${DOMAIN}; ln -s into sites-enabled; nginx -t; ONLY if ok: systemctl reload nginx"
