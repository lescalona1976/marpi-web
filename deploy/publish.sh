#!/bin/bash
# Construye y publica el sitio SIN dejarlo caído.
#
#   bash /var/www/marpi-web/deploy/publish.sh
#
# Por qué existe: `npm run build` borra el directorio de salida antes de escribirlo.
# Si nginx sirve ese mismo directorio, el sitio devuelve 404 durante los segundos
# que dura la construcción. Acá se construye en `releases/<fecha>` y recién al
# terminar se mueve el symlink `current`, que es una operación instantánea.
#
# Copia de alisotec-web/deploy/publish.sh. Diferencias: las páginas y rutas de Marpi.
#
# SKIP_LIVE_CHECK=1 omite la comprobación en vivo.
#
# No pide sudo.
set -euo pipefail

ROOT=/var/www/marpi-web
STAMP=$(date +%Y%m%d_%H%M%S)
REL="$ROOT/releases/$STAMP"
KEEP=3

cd "$ROOT"

echo "[1/4] Construyendo en releases/$STAMP"
mkdir -p "$ROOT/releases"
OUT_DIR="$REL" npm run build 2>&1 | tail -3

echo "[2/4] Verificando el resultado"
PAGES=$(find "$REL" -name '*.html' ! -name 'google*.html' | wc -l)
echo "      páginas HTML: $PAGES"
[ "$PAGES" -ge 11 ] || { echo "      ✗ se esperaban al menos 11 (10 + 404). No se publica." >&2; rm -rf "$REL"; exit 1; }
for f in index.html productos/index.html contacto/index.html robots.txt sitemap-index.xml favicon.ico 404.html; do
  [ -e "$REL/$f" ] || { echo "      ✗ falta $f. No se publica." >&2; rm -rf "$REL"; exit 1; }
done
echo "      archivos clave presentes ✓"

echo "[3/4] Publicando (cambio de symlink, instantáneo)"
PREV=""; [ -L "$ROOT/current" ] && PREV=$(readlink -f "$ROOT/current")
ln -sfn "$REL" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
echo "      current → releases/$STAMP"
[ -n "$PREV" ] && echo "      anterior: $(basename "$PREV")"

if [ "${SKIP_LIVE_CHECK:-0}" = 1 ]; then
  echo "[4/4] Comprobación en vivo omitida (SKIP_LIVE_CHECK=1)"
else
  echo "[4/4] Comprobando el sitio en vivo"
  FAIL=0
  for u in / /productos /productos/cables-y-conductores /contacto; do
    c=$(curl -so /dev/null -m 15 -w '%{http_code}' "https://representacionesmarpi.com$u")
    printf "      %-28s %s\n" "https://representacionesmarpi.com$u" "$c"
    [ "$c" = 200 ] || FAIL=1
  done
  if [ "$FAIL" -ne 0 ] && [ -n "$PREV" ]; then
    echo "      ✗ Algo falló. Volviendo a la versión anterior..." >&2
    ln -sfn "$PREV" "$ROOT/current.tmp" && mv -Tf "$ROOT/current.tmp" "$ROOT/current"
    exit 1
  fi
fi

# Conservar solo las últimas versiones, para poder volver atrás sin llenar el disco.
cd "$ROOT/releases"
ls -1dt */ 2>/dev/null | tail -n +$((KEEP + 1)) | xargs -r rm -rf
echo
echo "Publicado. Versiones guardadas: $(ls -1d */ 2>/dev/null | wc -l) (se conservan $KEEP)"
echo "Para volver a la anterior:  bash $ROOT/deploy/rollback-release.sh"
