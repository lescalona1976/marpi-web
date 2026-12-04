# Pendientes — marpi-web

Fuente de verdad sobre lo que falta. **Empezar cada sesión por acá.**
Estado al 2026-12-04, cierre de la tarde (hora de Costa Rica). El sitio está en producción.

---

## 1. Formulario de cotización (requiere aprobación de Luis)

Hoy se cotiza por WhatsApp, teléfono o correo. El formulario va como en Alisotec y Stellis:
POST a `/api/contact` del propio dominio → **contact-api** (`/home/lescalona/contact-api`,
`127.0.0.1:4330`, **en producción** para los otros dos sitios).

- [ ] Alta de Marpi en contact-api: sitio, destino `representacionesmarpi@gmail.com`, clave de
      reCAPTCHA propia (`src/config.js` ya admite una por sitio). Script revisado; **lo corre Luis**.
- [ ] `include snippets/contact-api.conf;` en `deploy/nginx/marpi-prod.conf` → reinstalar con
      `sudo bash deploy/install-nginx.sh`.
- [ ] Componente de formulario en `/contacto` (campos: nombre y empresa, teléfono/WhatsApp, correo,
      línea de interés, qué necesita) + página de privacidad.
- [ ] Prueba real de envío y certificación con `tools/browser/cert-form.mjs`.

## 2. Visibilidad

- [ ] Google Search Console: verificar el dominio y enviar `sitemap-index.xml`.
- [ ] Perfil de Google Business (con el logo en círculo `marpi-circulo-640.png`).
- [ ] WhatsApp Business de Oscar: foto de perfil con el logo en círculo y enlace al sitio.
- [ ] Imagen para compartir en redes (`og:image`, 1200 × 630).

## 3. Contenido

- [ ] **Fotos reales de Oscar** (almacén, mercancía, entregas). Reemplazarían a las de Commons.
- [ ] Créditos: Luis preferiría quitar `/creditos`. Solo si se cambian las 10 fotos CC BY / CC BY-SA
      por otras de dominio público (o por fotos propias). Ver `ASSETS.md` §2.
- [ ] Más marcas, si Oscar pasa la lista (solo se pusieron las que nombró Luis).
- [ ] Logos de Cabel y Maresa, si Oscar los tiene (hoy van en texto).

## 4. Mantenimiento

- [ ] Subir el TTL del A de 60 a 3600 en Hostinger.
- [ ] Astro: alisotec-web y stelliscorp-web migran a Astro 7 en enero de 2027; Marpi ya nació en 7.4.14.
- [ ] El certificado se renueva solo (vence 2027-03-04); revisar en febrero que haya renovado.

## Hecho el 2026-12-04

Página provisional con server block y certificado propios · logo redibujado y aprobado · decisiones
(sin precios, líneas, una franja de empresas y marcas) · datos confirmados (RIF, dirección, WhatsApp,
horario, entrega) · sitio Astro de 11 páginas **publicado a las 13:33**. Detalle en `SESSION_2026-12-04.md`.
