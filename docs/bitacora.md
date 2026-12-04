# Bitácora — Marpi web

Lo más reciente va arriba. Horas en Costa Rica (UTC−6).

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
