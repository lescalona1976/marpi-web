# Deploy — marpi-web

Estado al 2026-12-04: **en producción** desde las 13:33 (hora de Costa Rica).

---

## 1. Publicar y volver atrás (sin sudo)

```bash
bash /var/www/marpi-web/deploy/publish.sh           # construye en releases/<fecha> y mueve `current`
bash /var/www/marpi-web/deploy/rollback-release.sh  # vuelve a la versión anterior, instantáneo
```

- `publish.sh` (copia del de alisotec-web): construye con `OUT_DIR=releases/<fecha>`, verifica que
  haya ≥ 11 páginas y los archivos clave, cambia el symlink `current` de forma atómica y comprueba
  4 URL en vivo; **si alguna no da 200, vuelve solo a la versión anterior**. Conserva 3 versiones.
- Nginx sirve `/var/www/marpi-web/current`: publicar nunca deja el sitio a medio construir.
- **Página provisional:** su fuente está en `maintenance/`. `bash deploy/publish-maintenance.sh` la
  vuelve a poner en `current` (útil si hubiera que bajar el sitio). Ojo: con 3 versiones guardadas,
  la provisional sale de `releases/` en la próxima publicación, pero se puede regenerar siempre.

## 2. Nginx y certificado (sudo, lo corre Luis)

| | |
|---|---|
| Server block | `/etc/nginx/sites-available/marpi-prod` (fuente: `deploy/nginx/marpi-prod.conf`), habilitado en `sites-enabled/` |
| Patrón | el de `alisotec-prod` y `stelliscorp-prod`: 80 → 301 a HTTPS, `www` → apex, HSTS 2 años sin `includeSubDomains`, caché de estáticos, `try_files` para Astro |
| Certificado | Let's Encrypt, linaje `representacionesmarpi.com` (apex + www), vence 2027-03-04, **renovación automática** con el autenticador `nginx` (como los demás sitios); `--dry-run` probado |
| Cuenta ACME | `0a452f76…` (la de rustdesk y support); hay dos cuentas en el droplet |
| Instalación | `sudo bash deploy/install-nginx.sh` — idempotente; corrido por Luis el 2026-12-04 12:21 |
| Deshacer | `sudo bash deploy/uninstall-nginx.sh` (deshabilita el bloque; no borra el certificado) |
| Respaldo | `/root/nginx-backup-marpi-20261204_122152` |

`install-nginx.sh`: comprueba `nginx -t`, DNS y `current`; si no hay certificado pone un bloque
temporal solo HTTP (`deploy/nginx/marpi-bootstrap.conf`) y corre `certbot certonly --nginx`; después
instala el bloque definitivo. `nginx -t` antes de cada `reload`; si falla, restaura y no recarga.
**No toca** `default`, `alisotec-prod`, `stelliscorp-prod`, `it-support` ni `rustdesk`.

Antes de correrlo, las configuraciones se probaron en una Nginx aislada, sin root, con certificado
autofirmado y otros puertos (comando en la sesión del 2026-12-04).

## 2b. Formulario: contact-api (sudo, lo corre Luis)

`sudo bash deploy/enable-contact.sh` (corrido por Luis el 2026-12-05 14:07): pruebas de contact-api,
reinicio del servicio verificando Stellis y Alisotec (vuelta atrás automática al commit `be15b3f` si
fallan), reinstalación del bloque de Marpi con el `include` del snippet y verificación de
`/api/contact` (POST vacío → 400, sin enviar correo). Configuración del servicio: `CONTACT_TO_MARPI` y
`RECAPTCHA_SECRET_MARPI` en `/home/lescalona/contact-api/.env` (600); respaldo `.env.bak-20261205`.

## 3. Verificación desde afuera

Desde el droplet `rdp.alicanto` (`ssh -i ~/.ssh/rdp.alicanto lescalona@157.245.230.23`):
las páginas dan 200, `/no-existe` da 404, `http://` y `www` dan 301 al apex conservando la ruta,
el certificado cubre los dos nombres, y alisotec.com y stelliscorp.com siguen igual.

Capturas con Chromium headless (`/home/lescalona/tools/browser`) a 1280 y 390 px. El script recorre
la página antes de capturar (las imágenes son `lazy`) y avisa si alguna visible no cargó.

## 4. Git y GitHub

| | |
|---|---|
| Repo | `github.com/lescalona1976/marpi-web`, **privado**, rama `main` |
| Remoto | `git@github-marpi:lescalona1976/marpi-web.git` |
| Deploy key | `~/.ssh/github_marpi` (600, ed25519), fingerprint `SHA256:7z6BnJec3wbYQvBJdGnsXQ1Uuey7IIvgBhMCTdrnw4o` |
| Alias SSH | `github-marpi` en `~/.ssh/config`, con `IdentitiesOnly yes` |
| Identidad | Luis Escalona (`git config` local del repo) |

Fuera del repo: `assets-source/original/` (presentación de 2020 con datos de terceros), `node_modules/`,
`dist/`, `releases/`, `current`.
