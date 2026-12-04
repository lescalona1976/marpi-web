# Marpi web — estado y pendientes

Actualizado el 2026-12-04.

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `CLAUDE.md` | Reglas del proyecto |
| `docs/bitacora.md` | Una entrada por sesión, lo último arriba |
| `docs/investigacion.md` | Datos de la empresa con su fuente y estado |
| `docs/propuesta-marpi.html` | Brochure, maqueta de inicio y plan (4-dic-2026) |
| `assets-source/logo/` | Logo original (PNG de 2020); acá irá el SVG redibujado |
| `assets-source/original/` (750, **fuera del repo**) | PDF y PPTX «Marpi 2020» de Oscar |
| `PROMPT-ARRANQUE.md` | Texto para abrir la primera sesión de Claude en este proyecto |

## Estado

- Propuesta lista. Luis la está revisando.
- Datos legales y de contacto casi completos (presentación de 2020), por confirmar con Oscar.
- Logo encontrado; falta redibujarlo.
- **Proyecto Astro sin crear.**
- Dominio registrado en Hostinger con DNS estacionado. **No cambiar todavía**: el A de `@` pasa a 147.182.146.51 el día de la publicación, justo antes de pedir el certificado. `www` (CNAME), MX nulo, SPF `-all` y DMARC `reject` se dejan igual: el dominio no envía correo; Marpi usa Gmail.

## Pendientes, en orden

1. Luis revisa la propuesta.
2. Confirmar con Oscar los datos de `docs/investigacion.md` (RIF vigente, dirección, cuál número es WhatsApp, horario, líneas actuales, clientes y permisos, marcas).
3. Redibujar el logo en SVG y aprobarlo.
4. Repositorio: Luis crea `lescalona1976/marpi-web` (privado, vacío) y agrega la deploy key `~/.ssh/github_marpi.pub` con escritura. Después, primer push.
5. Proyecto Astro (patrón de alisotec-web, puerto 4324), páginas, formulario y capturas.
6. Publicación, con aprobación de Luis y por script: server block de Nginx, certificado, alta de Marpi en contact-api (producción), cambio del A en Hostinger y prueba real del formulario.
7. Visibilidad: Search Console, perfil de Google Business y WhatsApp Business.
