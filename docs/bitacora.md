# Bitácora — Marpi web

Lo más reciente va arriba. Horas en Costa Rica (UTC−6).

## 2026-12-04 (viernes, tarde): traspaso a la sesión propia

- Luis decidió cerrar el trabajo de Marpi en la sesión de `/home/lescalona` y seguir en una sesión de Claude abierta en este proyecto.
- `CLAUDE.md` deja como **primera tarea la página de mantenimiento («Próximamente»)**, con su server block y su certificado por script que corre Luis. También anota las decisiones pendientes: logo oficial, precios o «Cotizar», alcance de líneas y confirmación de datos.
- `PROMPT-ARRANQUE.md` actualizado para empezar por esa tarea.
- Riesgo señalado a Luis: hasta publicar la página, el dominio muestra Nginx o Alisotec. Si la sesión nueva tarda más de un día, conviene volver a poner temporalmente el A de Hostinger (2.57.91.91).

## 2026-12-04 (viernes, tarde): repositorio, DNS e idea de Oscar

- **Repositorio:** Luis creó `lescalona1976/marpi-web` con la deploy key. Primer push hecho (`c913ae6`).
- **DNS cambiado por Luis:** `representacionesmarpi.com` → A **147.182.146.51** (TTL 60); `www` es CNAME a la raíz. Sin AAAA.
- **⚠️ Lo que ve hoy un visitante** (probado desde afuera): por HTTP, «Welcome to nginx!» (el `default_server`). Por HTTPS, el certificado de **alisotec.com** (advertencia del navegador) y, si se acepta, **redirección a alisotec.com**. Falta el server block de Marpi y su certificado (requiere sudo de Luis).
- **Idea de Oscar** (`docs/referencias/idea-oscar-2026-12-04.jpeg`, imagen hecha con IA):
  - paleta **verde y gris carbón**, igual que el logo;
  - logo en **versión circular** (la «M» dentro de un círculo verde), distinta del escudo de 2020;
  - menú: Inicio, Catálogo, Nosotros, Contacto y el botón verde «Cotizar»;
  - hero: «Soluciones en materiales eléctricos y ferretería» y «Todo en cables, iluminación, herramientas, seguridad industrial y papelería en Caracas», con fotos de cable de cobre, carretes, tiras LED y bombillos;
  - «Nuestras categorías»: Materiales eléctricos, Herramientas, Seguridad industrial y Papelería;
  - «**Productos destacados con precios en $**» (cable n.º 2 AWG, bombillos recargables);
  - los textos pequeños vienen deformados por la IA: es una idea, no un contenido.
- **A decidir con Luis y Oscar:** Oscar imagina un **catálogo con precios** y líneas de detal (herramientas, papelería, bombillos). Luis lo describió como ferretería industrial, no de menudeo. Mostrar precios en un sitio estático obliga a mantenerlos al día, o se cambia por «Consultar precio / Cotizar».

## 2026-12-04 (viernes, mediodía): apertura del proyecto

- **Origen:** el trabajo empezó en la sesión de `/home/lescalona`. Luis compró `representacionesmarpi.com` para la empresa de su amigo Oscar Martínez y pidió investigación, brochure, maqueta y plan. Después pidió llevarlo a su propio proyecto: `/var/www/marpi-web`, creado por Luis con `sudo install -d -o lescalona -g www-data -m 2775`.
- **Investigación:**
  - sin presencia pública de Marpi;
  - el dominio está en Hostinger, estacionado;
  - referencias leídas: Anzu y Alicanto;
  - correcciones de Luis: ferretería eléctrica industrial y no venta al detal, repuestos de A/A y no mantenimiento, clientes Coca-Cola y Cabel, y correo en Gmail sin pagar dominio de correo. Detalle en `investigacion.md`.
- **Presentación «Marpi 2020»** (PDF y PPTX de Luis):
  - de ahí salieron la razón social, el RIF, la dirección, los teléfonos, el correo (sin «n»), el lema, la lista de productos de 2020 y el **logo**;
  - el PDF no se pudo ver como imagen (falta poppler); el PPTX se leyó como zip;
  - la lámina de clientes (editoriales de libros médicos, con RIF y nombres) **no se usa ni se copia**;
  - los originales quedan en `assets-source/original/` (750, fuera del repo).
- **Logo:** PNG de 354 × 144 px. Colores medidos: verde #7AC143 y gris carbón #3A3A3A. La paleta del sitio pasará a esos colores.
- **contact-api:** ya admite varios sitios (una clave de reCAPTCHA por sitio en `src/config.js`). Sumar Marpi es un cambio en producción que requiere aprobación de Luis.
- **Creados:** `CLAUDE.md`, `docs/` (README, bitácora, investigación y propuesta), `.gitignore`, `PROMPT-ARRANQUE.md` y el repositorio git local. La propuesta se movió desde `/home/lescalona/docs/marpi/`.
