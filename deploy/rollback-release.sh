#!/bin/bash
# Vuelve a la versión publicada anterior. Instantáneo, sin reconstruir.
#
#   bash /var/www/marpi-web/deploy/rollback-release.sh
#
# Copia del de alisotec-web. No pide sudo.
set -euo pipefail

ROOT=/var/www/marpi-web
cd "$ROOT/releases"

CURRENT=$(basename "$(readlink -f "$ROOT/current")")
PREV=$(ls -1dt */ | tr -d '/' | grep -v "^${CURRENT}$" | head -1 || true)

if [ -z "$PREV" ]; then
  echo "No hay una versión anterior guardada." >&2
  exit 1
fi

echo "  actual:      $CURRENT"
echo "  volviendo a: $PREV"
ln -sfn "$ROOT/releases/$PREV" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
sleep 1
printf "  https://representacionesmarpi.com/ → %s\n" "$(curl -so /dev/null -m 15 -w '%{http_code}' https://representacionesmarpi.com/)"
