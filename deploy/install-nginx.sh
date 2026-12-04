#!/bin/bash
# Nginx + certificado de representacionesmarpi.com
#
#   sudo bash /var/www/marpi-web/deploy/install-nginx.sh
#
# Requiere: una publicación hecha (`current` → releases/…), por ejemplo con
#   bash /var/www/marpi-web/deploy/publish-maintenance.sh
#
# Qué hace (y se puede correr de nuevo sin efectos extra):
#   1. Comprueba: root, `current`, que la config actual de Nginx ya pase `nginx -t`
#      y que el DNS de los dos nombres apunte a este droplet.
#   2. Si no hay certificado: instala un bloque temporal solo HTTP
#      (deploy/nginx/marpi-bootstrap.conf), recarga y emite con
#      `certbot certonly --nginx` (apex + www, linaje `representacionesmarpi.com`).
#      `certonly` no reescribe ningún archivo de Nginx.
#   3. Instala el bloque definitivo (deploy/nginx/marpi-prod.conf) y recarga.
#   4. Verifica: HTTP → 301, www → apex, certificado y que alisotec.com y
#      stelliscorp.com sigan respondiendo igual.
#
# Solo crea o cambia sites-available/marpi-prod y su enlace en sites-enabled.
# NO toca default, alisotec-prod, stelliscorp-prod, it-support ni rustdesk.
# Respaldo en /root/nginx-backup-marpi-<fecha>. `nginx -t` antes de cada reload:
# si falla, se restaura lo anterior y no se recarga.
#
# Para deshacer:  sudo bash /var/www/marpi-web/deploy/uninstall-nginx.sh
set -euo pipefail

ROOT=/var/www/marpi-web
APEX=representacionesmarpi.com
WWW=www.representacionesmarpi.com
SERVER_IP=147.182.146.51
BOOT_SRC="$ROOT/deploy/nginx/marpi-bootstrap.conf"
PROD_SRC="$ROOT/deploy/nginx/marpi-prod.conf"
AVAIL=/etc/nginx/sites-available/marpi-prod
ENABLED=/etc/nginx/sites-enabled/marpi-prod
CERT_DIR="/etc/letsencrypt/live/$APEX"
# Cuenta ACME de los certificados más recientes del droplet (rustdesk, support).
# Hay dos cuentas registradas; sin --account, certbot preguntaría cuál usar.
ACME_ACCOUNT=0a452f76f6891e4facd17ba9640d4a6c

[ "$(id -u)" -eq 0 ] || { echo "Correr con sudo." >&2; exit 1; }

echo "[1/5] Comprobaciones previas"
[ -L "$ROOT/current" ] && [ -f "$ROOT/current/index.html" ] \
  || { echo "      ✗ no hay publicación: correr antes  bash $ROOT/deploy/publish-maintenance.sh" >&2; exit 1; }
echo "      current → $(basename "$(readlink -f "$ROOT/current")") ✓"
nginx -t >/dev/null 2>&1 \
  || { echo "      ✗ la configuración actual de Nginx ya falla 'nginx -t'. No se toca nada." >&2; nginx -t; exit 1; }
echo "      nginx -t de la configuración actual ✓"
for h in "$APEX" "$WWW"; do
  ip=$(getent ahostsv4 "$h" | awk 'NR==1{print $1}')
  [ "$ip" = "$SERVER_IP" ] \
    || { echo "      ✗ $h resuelve a '${ip:-nada}', no a $SERVER_IP" >&2; exit 1; }
done
echo "      DNS de $APEX y $WWW → $SERVER_IP ✓"

STAMP=$(date +%Y%m%d_%H%M%S)
BACKUP="/root/nginx-backup-marpi-$STAMP"
mkdir -p "$BACKUP"
HAD_AVAIL=0; [ -f "$AVAIL" ] && { cp -a "$AVAIL" "$BACKUP/"; HAD_AVAIL=1; }
HAD_ENABLED=0; [ -L "$ENABLED" ] && HAD_ENABLED=1
echo "      respaldo en $BACKUP"

# Instala $1 como marpi-prod, prueba y recarga. Si `nginx -t` falla, deja todo
# como estaba al empezar el script y sale.
install_block() {
  local src=$1
  install -m 644 "$src" "$AVAIL"
  ln -sfn "$AVAIL" "$ENABLED"
  if ! nginx -t > "$BACKUP/nginx-t.log" 2>&1; then
    sed 's/^/      /' "$BACKUP/nginx-t.log"
    echo "      ✗ la configuración no pasa. Restaurando, sin recargar." >&2
    if [ "$HAD_AVAIL" = 1 ]; then cp -a "$BACKUP/marpi-prod" "$AVAIL"; else rm -f "$AVAIL"; fi
    [ "$HAD_ENABLED" = 1 ] || rm -f "$ENABLED"
    exit 1
  fi
  systemctl reload nginx
  sleep 2
}

echo "[2/5] Certificado"
if [ -f "$CERT_DIR/fullchain.pem" ]; then
  echo "      ya existe $CERT_DIR ✓ (no se emite de nuevo)"
else
  echo "      no existe: bloque temporal solo HTTP para validar"
  install_block "$BOOT_SRC"
  if ! certbot certonly --nginx --non-interactive \
        --account "$ACME_ACCOUNT" \
        --cert-name "$APEX" -d "$APEX" -d "$WWW"; then
    echo "      ✗ certbot falló. Queda el bloque temporal (página por HTTP, sin HTTPS)." >&2
    echo "        Revisar /var/log/letsencrypt/letsencrypt.log y volver a correr este script." >&2
    exit 1
  fi
  echo "      certificado emitido ✓"
fi
openssl x509 -in "$CERT_DIR/fullchain.pem" -noout -subject -enddate -ext subjectAltName 2>/dev/null \
  | sed 's/^/      /'

echo "[3/5] Bloque definitivo"
install_block "$PROD_SRC"
echo "      sites-enabled/marpi-prod → marpi-prod.conf, nginx recargado ✓"

echo "[4/5] Renovación (simulada, sin cambiar nada)"
certbot renew --cert-name "$APEX" --dry-run 2>&1 | grep -E 'Simulating|success|fail|error' | sed 's/^/      /' || true

echo "[5/5] Verificando"
FAIL=0
check() { # url esperado [args extra de curl]
  local url=$1 want=$2; shift 2
  local got; got=$(curl -so /dev/null -m 10 -w '%{http_code} %{redirect_url}' "$@" "$url" || true)
  local mark="✓"; [ "${got%% *}" = "$want" ] || { mark="✗"; FAIL=1; }
  printf "      %s %-46s %s (esperado %s)\n" "$mark" "$url" "$got" "$want"
}
check "https://$APEX/" 200
check "https://$APEX/no-existe" 404
check "http://$APEX/" 301
check "http://$WWW/" 301
check "https://$WWW/" 301
check https://alisotec.com/ 200
check https://stelliscorp.com/ 200
check http://alisotec.com/ 301

echo
if [ "$FAIL" -ne 0 ]; then
  echo "Algo no respondió como se esperaba. Para deshacer:"
else
  echo "✓ $APEX sirve la página con su certificado. Para deshacer, si hiciera falta:"
fi
echo "  sudo bash $ROOT/deploy/uninstall-nginx.sh"
