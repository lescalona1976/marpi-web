#!/bin/bash
# Publica la página provisional («Sitio en construcción») con el mismo mecanismo
# que usará el sitio Astro: copia a `releases/<fecha>_mantenimiento` y mueve el
# symlink `current`, que es instantáneo. Nginx sirve /var/www/marpi-web/current.
#
#   bash /var/www/marpi-web/deploy/publish-maintenance.sh
#
# Cuando exista el sitio Astro, deploy/publish.sh lo reemplaza y esta versión
# queda en releases/ para volver atrás con deploy/rollback-release.sh.
#
# No pide sudo.
set -euo pipefail

ROOT=/var/www/marpi-web
SRC="$ROOT/maintenance"
STAMP=$(date +%Y%m%d_%H%M%S)
REL="$ROOT/releases/${STAMP}_mantenimiento"
KEEP=3

echo "[1/3] Copiando maintenance/ a releases/$(basename "$REL")"
mkdir -p "$ROOT/releases"
cp -a "$SRC" "$REL"
# Toda ruta desconocida muestra la misma página, con código 404 (error_page en Nginx).
cp "$REL/index.html" "$REL/404.html"
# La página lleva `noindex`; robots.txt permite el rastreo para que Google lo lea.
printf 'User-agent: *\nAllow: /\n' > "$REL/robots.txt"
chmod -R g+rX,o+rX "$REL"

for f in index.html 404.html marpi-horizontal.svg favicon.ico favicon.svg apple-touch-icon.png robots.txt; do
  [ -s "$REL/$f" ] || { echo "      ✗ falta $f. No se publica." >&2; rm -rf "$REL"; exit 1; }
done
echo "      archivos presentes ✓"

echo "[2/3] Publicando (cambio de symlink)"
PREV=""; [ -L "$ROOT/current" ] && PREV=$(readlink -f "$ROOT/current")
ln -sfn "$REL" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
echo "      current → releases/$(basename "$REL")"
[ -n "$PREV" ] && echo "      anterior: $(basename "$PREV")"

echo "[3/3] Limpiando versiones viejas (se conservan $KEEP)"
cd "$ROOT/releases"
ls -1dt */ 2>/dev/null | tail -n +$((KEEP + 1)) | xargs -r rm -rf
echo "      versiones guardadas: $(ls -1d */ 2>/dev/null | wc -l)"
