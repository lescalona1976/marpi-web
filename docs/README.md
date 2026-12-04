# Marpi web — estado y pendientes

Actualizado el 2026-12-04.

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `CLAUDE.md` | Reglas del proyecto |
| `docs/bitacora.md` | Una entrada por sesión, lo último arriba |
| `docs/investigacion.md` | Datos de la empresa con su fuente y estado |
| `docs/propuesta-marpi.html` | Brochure, maqueta de inicio y plan (4-dic-2026) |
| `docs/referencias/idea-oscar-2026-12-04.jpeg` | Idea de Oscar para el inicio (imagen hecha con IA) |
| `assets-source/logo/` | Logo final (SVG, PNG, favicon) y el PNG original de 2020; ver su README |
| `assets-source/original/` (750, **fuera del repo**) | PDF y PPTX «Marpi 2020» de Oscar |
| `maintenance/` | Página provisional «Sitio en construcción» (en producción desde el 4-dic) |
| `deploy/` | `publish-maintenance.sh`, `install-nginx.sh` y `uninstall-nginx.sh` (sudo), `nginx/` |
| `PROMPT-ARRANQUE.md` | Texto para abrir la primera sesión de Claude en este proyecto |

## Estado

- Propuesta lista. Luis la está revisando.
- RIF, dirección y WhatsApp (+58 412 719 2580) confirmados por Luis el 4-dic. Faltan horario, líneas actuales, clientes y marcas.
- **Logo decidido** (4-dic): escudo redibujado en SVG, versiones horizontal, negativo, círculo y favicon. Falta que Oscar lo vea.
- **Proyecto Astro sin crear.**
- **DNS apunta al servidor** (A `@` = 147.182.146.51; `www` CNAME). MX nulo, SPF `-all` y DMARC `reject` se dejan igual (Marpi usa Gmail).
- **En producción desde el 4-dic:** página provisional en https://representacionesmarpi.com, con server block `marpi-prod` y certificado Let's Encrypt propio (apex + www, renovación automática con el autenticador nginx). Sin formulario todavía.

## Pendientes, en orden

0. ~~Página provisional con server block y certificado~~ **Hecho el 4-dic.**
1. Luis revisa la propuesta. Oscar mandó su idea (`docs/referencias/`): definir catálogo con precios o «Cotizar».
2. Confirmar con Oscar lo que falta de `docs/investigacion.md` (horario, si hay almacén aparte, líneas actuales, clientes y permisos, marcas).
3. ~~Redibujar el logo en SVG~~ **Hecho el 4-dic.** Publicar la página provisional con el logo nuevo (espera visto bueno) y mostrárselo a Oscar.
4. ~~Repositorio~~ **Hecho el 4-dic:** `lescalona1976/marpi-web` con deploy key y primer push.
5. Proyecto Astro (patrón de alisotec-web, puerto 4324), páginas, formulario y capturas.
6. Publicación del sitio Astro: `deploy/publish.sh` sobre el mismo `current`; alta de Marpi en contact-api (producción, por script de Luis), `include snippets/contact-api.conf` en `marpi-prod` y prueba real del formulario. Nginx y certificado ya están.
7. Visibilidad: Search Console, perfil de Google Business y WhatsApp Business.
