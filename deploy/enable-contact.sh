#!/bin/bash
# Formulario de cotización de Marpi: activa el código nuevo de contact-api y
# conecta /api/contact en el server block de representacionesmarpi.com.
#
#   sudo bash /var/www/marpi-web/deploy/enable-contact.sh
#
# contact-api está EN PRODUCCIÓN para stelliscorp.com y alisotec.com. Por eso:
#   1. Antes de tocar nada: el servicio responde, las pruebas pasan y el snippet existe.
#   2. Reinicia contact-api (toma el código y el .env nuevos) y verifica que Stellis y
#      Alisotec sigan respondiendo igual. Si algo falla, vuelve SOLO al código anterior
#      (commit PREV) y reinicia de nuevo.
#   3. Reinstala el server block de Marpi (deploy/install-nginx.sh: respaldo, nginx -t,
#      sin tocar los demás sitios) y verifica que /api/contact de Marpi llegue al servicio.
#
# Ningún paso envía correos: las verificaciones usan un POST vacío, que el servicio
# rechaza con 400 sin enviar nada.
set -euo pipefail

APP=/home/lescalona/contact-api
SITE_ROOT=/var/www/marpi-web
PREV=be15b3f   # último commit de contact-api antes de agregar Marpi
SERVICE=contact-api

[ "$(id -u)" -eq 0 ] || { echo "Correr con sudo." >&2; exit 1; }

post_code() { # url → código HTTP de un POST vacío (esperado 400)
  curl -so /dev/null -m 10 -w '%{http_code}' -X POST -H 'Content-Type: application/json' -d '{}' "$1/api/contact" || true
}
check_others() {
  local ok=0
  for u in https://stelliscorp.com https://alisotec.com; do
    local page post
    page=$(curl -so /dev/null -m 10 -w '%{http_code}' "$u/" || true)
    post=$(post_code "$u")
    printf "      %-26s página %s · POST /api/contact %s (esperado 200 · 400)\n" "$u" "$page" "$post"
    [ "$page" = 200 ] && [ "$post" = 400 ] || ok=1
  done
  return $ok
}

echo "[1/4] Comprobaciones previas"
curl -sf -m 3 http://127.0.0.1:4330/health >/dev/null || { echo "      ✗ contact-api no responde. No se toca nada." >&2; exit 1; }
[ -f /etc/nginx/snippets/contact-api.conf ] || { echo "      ✗ falta /etc/nginx/snippets/contact-api.conf" >&2; exit 1; }
grep -q '^CONTACT_TO_MARPI=' "$APP/.env" || { echo "      ✗ falta CONTACT_TO_MARPI en $APP/.env" >&2; exit 1; }
grep -q 'include snippets/contact-api.conf;' "$SITE_ROOT/deploy/nginx/marpi-prod.conf" || { echo "      ✗ marpi-prod.conf no incluye el snippet" >&2; exit 1; }
if ! sudo -u lescalona bash -c "cd $APP && npm test" > /tmp/contact-api-test.log 2>&1; then
  echo "      ✗ las pruebas de contact-api fallan (ver /tmp/contact-api-test.log). No se toca nada." >&2; exit 1
fi
echo "      servicio, snippet, .env y pruebas ($(grep -E '^# pass' /tmp/contact-api-test.log | awk '{print $3}') OK) ✓"
echo "      estado actual de los otros sitios:"
check_others || { echo "      ✗ Stellis o Alisotec ya responden mal ANTES del cambio. No se toca nada." >&2; exit 1; }

echo "[2/4] Reiniciando contact-api con el código nuevo"
systemctl restart "$SERVICE"
sleep 2
if curl -sf -m 3 http://127.0.0.1:4330/health >/dev/null && check_others; then
  echo "      contact-api nuevo en marcha; Stellis y Alisotec igual ✓"
else
  echo "      ✗ algo falló. Volviendo al código anterior ($PREV)..." >&2
  journalctl -u "$SERVICE" -n 20 --no-pager | sed 's/^/      /' >&2
  sudo -u lescalona git -C "$APP" checkout "$PREV" -- src package.json
  systemctl restart "$SERVICE"; sleep 2
  check_others || true
  echo "      Código anterior restaurado (queda como cambio sin commitear en $APP). Revisar antes de reintentar." >&2
  exit 1
fi

echo "[3/4] Conectando /api/contact en el server block de Marpi"
bash "$SITE_ROOT/deploy/install-nginx.sh" | sed 's/^/      /'

echo "[4/4] Verificando Marpi"
CODE=$(post_code https://representacionesmarpi.com)
printf "      POST https://representacionesmarpi.com/api/contact → %s (esperado 400)\n" "$CODE"
[ "$CODE" = 400 ] || { echo "      ✗ el formulario de Marpi no llega al servicio." >&2; exit 1; }

echo
echo "✓ contact-api atiende a Marpi y /api/contact está conectado."
echo "  Falta: agregar los dominios de Marpi a la clave de reCAPTCHA (consola de Google)"
echo "  y publicar el sitio con el formulario (lo hace Claude, sin sudo)."
echo
echo "Para deshacer solo el formulario de Marpi: sacar el include de deploy/nginx/marpi-prod.conf"
echo "y volver a correr  sudo bash $SITE_ROOT/deploy/install-nginx.sh"
echo "Para volver contact-api al código anterior:  sudo -u lescalona git -C $APP checkout $PREV -- src package.json && sudo systemctl restart $SERVICE"
