# Representaciones Marpi — sitio web

Sitio de **Representaciones Marpi 2020, C.A.** (`representacionesmarpi.com`): ferretería eléctrica industrial en Caracas, de **Oscar Martínez**, amigo de Luis Escalona. El sitio es un **regalo de Luis**: todo debe ser sin costo de servicios (correo en Gmail, hosting en el droplet stelliscorp).

Estado al 2026-12-04: **propuesta hecha, proyecto Astro sin crear, DNS ya apuntando al servidor sin sitio configurado.** Proyecto abierto el 2026-12-04; antes se trabajó en la sesión de `/home/lescalona`.

## ⚠️ Primera tarea: página de mantenimiento («Próximamente»)

Desde el 2026-12-04 el A de `representacionesmarpi.com` apunta a 147.182.146.51, pero **no hay server block de Marpi**: por HTTP sale «Welcome to nginx!» (`default_server`), y por HTTPS el certificado de **alisotec.com** (advertencia) y, si se acepta, **redirección a alisotec.com**. Antes que cualquier otra cosa:

1. **Página provisional, profesional y sobria**, estática, sin JavaScript de terceros ni analítica:
   - logo de Marpi (mientras no esté el SVG, el PNG original o el nombre en texto), «Representaciones Marpi 2020, C.A.» y RIF;
   - una línea de qué hacen: suministro eléctrico industrial (cables y conductores, transformadores, tableros y protecciones);
   - «Sitio en construcción»;
   - contacto: teléfono, WhatsApp (enlace `wa.me` al número que confirme Oscar; mientras tanto, solo teléfono), correo `representacionesmarpi@gmail.com` y ciudad;
   - colores del logo: verde #7AC143 y gris carbón #3A3A3A; en español, responsive y accesible;
   - mostrarla a Luis con capturas a 1280 y 390 px antes de publicarla.
2. **Ubicación:** servida desde `/var/www/marpi-web/current`, que apunta a una versión de `releases/`. Así el sitio Astro la reemplaza después con el mismo mecanismo.
3. **Nginx y certificado por script** (`deploy/`), revisado con Luis y **corrido por él con sudo**:
   - copiar el patrón de `/etc/nginx/sites-available/alisotec-prod` y `stelliscorp-prod`: el puerto 80 redirige a HTTPS, `www` redirige al apex y hay caché de estáticos;
   - Let's Encrypt para `representacionesmarpi.com` y `www`, con el mismo método que usan los otros sitios: revisar `/etc/letsencrypt/renewal/` antes de elegir webroot o el plugin de Nginx;
   - respaldo de lo que toque, `nginx -t` antes de cada `reload`, idempotente, y **sin tocar** `default`, `alisotec-prod`, `stelliscorp-prod`, `it-support` ni `rustdesk`;
   - el formulario y contact-api **todavía no**: la página provisional no tiene formulario.
4. **Verificar desde afuera** (por ejemplo desde el droplet `rdp.alicanto`, `ssh -i ~/.ssh/rdp.alicanto lescalona@157.245.230.23`): HTTP → 301 a HTTPS, `www` → apex, certificado válido para los dos nombres, y que alisotec.com y stelliscorp.com sigan iguales.
5. Documentar, commit y push.

## Decisiones pendientes (preguntar de a una)
- **Logo oficial:** el escudo de 2020 (`assets-source/logo/`) o la versión circular de la idea de Oscar (`docs/referencias/idea-oscar-2026-12-04.jpeg`).
- **Precios:** la idea de Oscar muestra «Productos destacados» con precios en $. Recomendación dada a Luis: «Consultar precio / Cotizar» (WhatsApp o formulario), porque los precios en un sitio estático hay que mantenerlos al día. Lo decide Luis con Oscar.
- **Alcance de líneas:** Luis la describe como ferretería eléctrica industrial, no de menudeo. La idea de Oscar suma herramientas, papelería e iluminación. Definir qué categorías van.
- Confirmar los datos de 2020 de `docs/investigacion.md` (RIF vigente, dirección, cuál número es WhatsApp, horario).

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
