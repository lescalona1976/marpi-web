#!/bin/bash
# Deshace deploy/install-nginx.sh: deshabilita el bloque de Marpi y recarga.
#
#   sudo bash /var/www/marpi-web/deploy/uninstall-nginx.sh
#
# El archivo queda en sites-available (para volver a habilitarlo) y el
# certificado no se borra. El dominio vuelve a caer en `default` (HTTP) y en el
# primer bloque 443 del droplet (alisotec.com): el estado anterior.
set -euo pipefail

ENABLED=/etc/nginx/sites-enabled/marpi-prod

[ "$(id -u)" -eq 0 ] || { echo "Correr con sudo." >&2; exit 1; }
[ -L "$ENABLED" ] || { echo "marpi-prod no está habilitado. Nada que hacer."; exit 0; }

rm -f "$ENABLED"
if nginx -t; then
  systemctl reload nginx
  echo "✓ marpi-prod deshabilitado y Nginx recargado."
else
  ln -sfn /etc/nginx/sites-available/marpi-prod "$ENABLED"
  echo "✗ nginx -t falla sin marpi-prod (no debería). Se dejó como estaba." >&2
  exit 1
fi
