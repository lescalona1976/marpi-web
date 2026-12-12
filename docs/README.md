# Marpi web — estado y pendientes

Actualizado el 2026-12-12 (Google Analytics 4 y Search Console). **Sitio en producción:** https://representacionesmarpi.com

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `CLAUDE.md` | Reglas del proyecto |
| `docs/PENDIENTES.md` | **Lo que falta. Empezar por acá** |
| `docs/bitacora.md` | Bitácora cronológica, lo último arriba |
| `docs/SESSION_2026-12-04.md` | Resumen de la sesión que puso el sitio en el aire |
| `docs/SESSION_2026-12-05.md` | Logo de C&V y formulario de cotización |
| `docs/SESSION_2026-12-06.md` | Botones al formulario, WhatsApp en pestaña nueva, vista previa con el escudo |
| `docs/SESSION_2026-12-12.md` | Google Analytics y Search Console; Google Business pospuesto |
| `docs/CHANGELOG.md` | Versiones publicadas en producción |
| `docs/ARCHITECTURE.md` | Plataforma, estructura y decisiones de diseño |
| `docs/DEPLOY.md` | Publicar, volver atrás, Nginx, certificado, Git |
| `docs/DNS.md` | Registros del dominio en Hostinger |
| `docs/ASSETS.md` | Logo, fotos (licencias) y logos de empresas |
| `docs/investigacion.md` | Datos de la empresa con su fuente y estado |
| `docs/propuesta-marpi.html` | Brochure, maqueta de inicio y plan (4-dic-2026) |
| `tools/` | `screenshots.mjs` (capturas 1280/390 con chequeos) y `snap.mjs` (captura de un HTML suelto) |
| `docs/*.pdf` (**fuera del repo**) | Documentos de clientes que sube Luis (p. ej. la nota de entrega de C&V) |
| `docs/referencias/idea-oscar-2026-12-04.jpeg` | Idea de Oscar para el inicio (imagen hecha con IA) |
| `assets-source/logo/` | Logo final (SVG, PNG, favicon) y el PNG original de 2020; ver su README |
| `assets-source/original/` (750, **fuera del repo**) | PDF y PPTX «Marpi 2020» de Oscar |
| `src/` | Sitio Astro: `data/site.ts` (datos y catálogo), `pages/`, `components/`, `assets/photos/` |
| `maintenance/` | Página provisional «Sitio en construcción» (en producción desde el 4-dic) |
| `deploy/` | `publish-maintenance.sh`, `rollback-release.sh`, `install-nginx.sh` y `uninstall-nginx.sh` (sudo), `nginx/` |
| `PROMPT-ARRANQUE.md` | Texto para abrir la primera sesión de Claude en este proyecto |

## Estado

- Propuesta lista. Luis la está revisando.
- RIF, dirección y WhatsApp (+58 412 719 2580) confirmados por Luis el 4-dic. Faltan horario, líneas actuales, clientes y marcas.
- **Logo aprobado** (4-dic): escudo redibujado en SVG, versiones horizontal, negativo, círculo y favicon.
- **Sin precios** (4-dic): todo se cotiza; los conductores siguen el precio del cobre.
- **Sitio Astro en el aire** desde el 4-dic (13:33): 11 páginas. Publicar: `bash deploy/publish.sh`; volver atrás: `bash deploy/rollback-release.sh`. Formulario de cotización en producción desde el 5-dic (contact-api).
- **DNS apunta al servidor** (A `@` = 147.182.146.51; `www` CNAME). MX nulo, SPF `-all` y DMARC `reject` se dejan igual (Marpi usa Gmail).
- **En producción desde el 4-dic:** página provisional en https://representacionesmarpi.com, con server block `marpi-prod` y certificado Let's Encrypt propio (apex + www, renovación automática con el autenticador nginx). Sin formulario todavía.

## Pendientes, en orden

0. ~~Página provisional con server block y certificado~~ **Hecho el 4-dic.**
1. ~~Precios o «Cotizar»~~ **Decidido el 4-dic: «Cotizar», sin precios.** Líneas también decididas (ver `CLAUDE.md`).
2. Confirmar con Oscar lo que falta de `docs/investigacion.md` (horario, si hay almacén aparte, líneas actuales, clientes y permisos, marcas).
3. ~~Logo~~ **Hecho y aprobado el 4-dic.**
4. ~~Repositorio~~ **Hecho el 4-dic:** `lescalona1976/marpi-web` con deploy key y primer push.
5. ~~Proyecto Astro y páginas~~ **Primera versión el 4-dic.** Clientes y marcas con logos y **publicado** el 4-dic. Falta: formulario.
6. Publicación del sitio Astro: `deploy/publish.sh` sobre el mismo `current`; alta de Marpi en contact-api (producción, por script de Luis), `include snippets/contact-api.conf` en `marpi-prod` y prueba real del formulario. Nginx y certificado ya están.
7. Visibilidad: Search Console, perfil de Google Business y WhatsApp Business.
