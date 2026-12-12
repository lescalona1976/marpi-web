# Representaciones Marpi — sitio web

Sitio de **Representaciones Marpi 2020, C.A.** (`representacionesmarpi.com`): ferretería eléctrica industrial en Caracas, de **Oscar Martínez**, amigo de Luis Escalona. El sitio es un **regalo de Luis**: todo debe ser sin costo de servicios (correo en Gmail, hosting en el droplet stelliscorp).

Estado al 2026-12-12: **sitio completo en producción** (desde el 2026-12-04 13:33; formulario de cotización desde el 2026-12-05, certificado por Oscar; botones al formulario, WhatsApp en pestaña nueva y vista previa con el escudo desde el 2026-12-06; Google Analytics 4 `G-03WV4NH8NJ` y Search Console desde el 2026-12-12; **no borrar el meta `google-site-verification` de `Base.astro`**). A la espera de fotos o comentarios de Oscar en https://representacionesmarpi.com (server block `marpi-prod`, certificado Let's Encrypt propio para apex + www, renovación con el autenticador nginx). Publicar con `bash deploy/publish.sh` (sin sudo); volver atrás con `bash deploy/rollback-release.sh`. Desarrollo: `npm run dev` en el puerto 4324. Proyecto abierto el 2026-12-04; antes se trabajó en la sesión de `/home/lescalona`.

## Página provisional («Sitio en construcción») — hecha el 2026-12-04

- Fuente en `maintenance/`; se publica con `bash deploy/publish-maintenance.sh` (sin sudo: copia a `releases/` y mueve `current`).
- Nginx: `deploy/nginx/marpi-prod.conf`, instalado con `sudo bash deploy/install-nginx.sh` (idempotente; lo corre Luis). Para deshacer: `deploy/uninstall-nginx.sh`. El bloque incluye contact-api desde el 2026-12-05 (`deploy/enable-contact.sh`).
- Cuando llegue el sitio Astro, `deploy/publish.sh` publica sobre el mismo `current` y se quita el `noindex`. El logo provisional se sirve con caché de un año: un logo nuevo va con otro nombre de archivo.

## Decisiones pendientes (preguntar de a una)
- Fotos reales de Oscar (almacén, mercancía), cuando las tenga.
- Google Business: pospuesto; necesita la cuenta de Google de Marpi (de Oscar) y su verificación en el almacén. Ver `docs/PENDIENTES.md`.
- Créditos de imágenes: Luis preferiría quitarlos; solo se puede si se cambian las 10 fotos CC BY / CC BY-SA por otras de dominio público.

Antes de trabajar, lee en este orden:
1. `docs/PENDIENTES.md`: lo que falta.
2. `docs/README.md`: estado y dónde está cada cosa.
3. `docs/bitacora.md`: lo último arriba.
4. `docs/investigacion.md`: datos de la empresa, qué está confirmado y qué no.
5. Según la tarea: `docs/ARCHITECTURE.md`, `DEPLOY.md`, `ASSETS.md`, `DNS.md`.

## Decisiones tomadas
- **Logo (2026-12-04, aprobado por Luis; dice que a Oscar le va a gustar):** el escudo de 2020 es la marca; el círculo de Oscar es su versión para espacios redondos. Qué archivo va en cada lugar: `assets-source/logo/README.md`.
- **Sin precios en el sitio (2026-12-04, Luis):** todo producto lleva «Solicitar cotización» (WhatsApp o formulario), nunca un precio. Razón: los conductores eléctricos se cotizan según el cobre, que es un commodity y cambia todo el tiempo. La sección «Productos destacados con precios» de la idea de Oscar no va así.
- **Líneas de productos (2026-12-04, Luis):**
  - **Principales** (inicio y página propia cada una): cables y conductores; transformadores; tableros y protecciones (breakers); iluminación.
  - **Complementarias** (una sola página «Otros suministros»): materiales de construcción; repuestos de aire acondicionado (venta, no servicio); seguridad industrial; herramientas.
  - **Fuera:** papelería y artículos de oficina.

## Reglas
- **Regla n.º 1 (Luis, 2026-12-04; repetida el 2026-12-05 porque se volvió a romper): la conversación con Luis es siempre en español**, también los resúmenes, las tablas, las preguntas y los informes finales. Revisarlo antes de cada mensaje, sobre todo después de leer código o logs en inglés. Documentos en español. El código va en inglés, con comentarios en español. Luis dicta por voz: interpreta los nombres mal transcritos («Marpin» = Marpi, «ekabel» = Cabel, «breques» = breakers…). Avanza paso a paso.
- Luis está en hora de **Costa Rica (UTC−6)**. Marpi está en Venezuela (UTC−4).
- **Hacer, mostrar, esperar validación:** construir, `npm run build` + `npm run preview`, capturas con Chromium headless (`/home/lescalona/tools/browser`) a 1280 y 390 px, y recién ahí pedir opinión. **Las capturas se le pasan a Luis con una URL** que abra en el navegador (página de revisión publicada), nunca como rutas de `/tmp`. Certificar uno mismo antes de pedirle a Luis que pruebe.
- **Certificación 360** en cada cambio: validar antes, aguas arriba, aguas abajo y colaterales.
- **Fotos:** solo con licencia libre y créditos en `src/data/photo-credits.json` (Wikimedia Commons; Unsplash bloquea la descarga automática).
- **Enlaces (Luis, 2026-12-06):** WhatsApp siempre en pestaña nueva (`target="_blank" rel="noopener"`); los botones de cotización van al formulario (`/contacto?linea=…#quote-form`), nunca a un `mailto`. Comprobar con `tools/check-links.mjs`.
- **Google Analytics (2026-12-12):** nunca mandar visitas ni eventos de prueba a la propiedad real; probar con `tools/check-analytics.mjs`, que intercepta los envíos. Detalle en `docs/ARCHITECTURE.md` §6.
- **Sin datos inventados.** Años, clientes, marcas o cifras solo si los confirma Oscar o Luis. Nombres o logos de clientes solo con permiso.
- **Servidor compartido** (stelliscorp, 147.182.146.51): Nginx, certificados, contact-api y DNS se tocan **solo con aprobación de Luis**, mediante un script revisado que él corre con sudo. Las sesiones de Claude no tienen sudo.
- **contact-api está en producción** (formularios de Alisotec y Stellis): agregar Marpi requiere cambiar su configuración con aprobación de Luis.
- Los secretos van solo en `.env` o en archivos con permiso 600. Nunca en el chat, los docs ni el repo.
- `assets-source/original/` (PDF y PPTX de 2020) **no va al repo**: trae RIF y nombres de clientes de terceros.
- Al cerrar cada bloque o sesión: actualizar `docs/bitacora.md` y `docs/README.md`, y después commit y push.

## Plataforma (la misma de alisotec-web y stelliscorp-web)
- Astro + Tailwind, sitio estático, publicación por versiones (`releases/<fecha>` + symlink `current`) con `deploy/publish.sh` y vuelta atrás con `deploy/rollback-release.sh`. Copiar el patrón de `/var/www/alisotec-web`.
- Arrancar en la **versión estable vigente de Astro** (los otros dos sitios migran a Astro 7 en enero de 2027).
- Puerto local propuesto: **4324** (4321 equitimecronometro, 4322 stelliscorp-web, 4323 alisotec-web).
- Formulario (en producción desde el 2026-12-05): `src/components/QuoteForm.astro` → POST a `/api/contact` del propio dominio → contact-api (`/home/lescalona/contact-api`, sitio `marpi`). Destino: `representacionesmarpi@gmail.com`; envía `luis.escalona@stelliscorp.com`. reCAPTCHA v3: **clave propia de Marpi `…m6KsZ2`** (secreta en el `.env` de contact-api; la `…hBhWa9` de Alisotec no sirve en modo invisible). Solo una persona puede probarlo: un navegador automático saca puntaje 0.1 y se rechaza. Límite: 5 envíos cada 15 min por IP.

## Repositorio
Privado `lescalona1976/marpi-web`, remoto `git@github-marpi:lescalona1976/marpi-web.git`, deploy key `~/.ssh/github_marpi`. Identidad local: Luis Escalona <lescalona@gmail.com>.
