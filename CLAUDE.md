# Representaciones Marpi — sitio web

Sitio de **Representaciones Marpi 2020, C.A.** (`representacionesmarpi.com`): ferretería eléctrica industrial en Caracas, de **Oscar Martínez**, amigo de Luis Escalona. El sitio es un **regalo de Luis**: todo debe ser sin costo de servicios (correo en Gmail, hosting en el droplet stelliscorp).

Estado al 2026-12-04: **propuesta hecha, proyecto Astro sin crear.** Proyecto abierto el 2026-12-04; antes se trabajó en la sesión de `/home/lescalona`.

Antes de trabajar, lee en este orden:
1. `docs/README.md`: estado, pendientes y dónde está cada cosa.
2. `docs/bitacora.md`: lo último arriba.
3. `docs/investigacion.md`: datos de la empresa, qué está confirmado y qué no.
4. `docs/propuesta-marpi.html`: brochure, maqueta y plan aprobado como punto de partida.

## Reglas
- Conversación y documentos en **español**. El código va en inglés, con comentarios en español. Luis dicta por voz: interpreta los nombres mal transcritos («Marpin» = Marpi, «ekabel» = Cabel, «breques» = breakers…). Avanza paso a paso.
- Luis está en hora de **Costa Rica (UTC−6)**. Marpi está en Venezuela (UTC−4).
- **Hacer, mostrar, esperar validación:** construir, `npm run build` + `npm run preview`, capturas con Chromium headless (`/home/lescalona/tools/browser`) a 1280 y 390 px, y recién ahí pedir opinión. Certificar uno mismo antes de pedirle a Luis que pruebe.
- **Certificación 360** en cada cambio: validar antes, aguas arriba, aguas abajo y colaterales.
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
- Formulario: POST a `/api/contact` del propio dominio → contact-api (`/home/lescalona/contact-api`). Destino: `representacionesmarpi@gmail.com`.

## Repositorio
Privado `lescalona1976/marpi-web`, remoto `git@github-marpi:lescalona1976/marpi-web.git`, deploy key `~/.ssh/github_marpi`. Identidad local: Luis Escalona <lescalona@gmail.com>.
