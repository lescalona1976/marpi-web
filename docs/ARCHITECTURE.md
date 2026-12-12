# Arquitectura — marpi-web

Estado al 2026-12-04. Sitio en producción en https://representacionesmarpi.com.

---

## 1. Plataforma

| | |
|---|---|
| Generador | **Astro 7.4.14**, sitio estático (`build.format: 'directory'`, `trailingSlash: 'never'`) |
| Estilos | **Tailwind 4.3.5** por `@tailwindcss/vite`; tokens en `src/styles/global.css` (`@theme`) |
| Imágenes | `astro:assets` + sharp 0.35: WebP con `srcset`, `loading="lazy"` salvo la portada |
| Sitemap | `@astrojs/sitemap` → `sitemap-index.xml` |
| Node | el del sistema, v22.23.4 (Astro 7 pide ≥ 22.23.4) |
| Puerto local | **4324** (`npm run dev` / `npm run preview`) |
| JavaScript en el navegador | Google Analytics en todas las páginas (desde el 2026-12-12) y el formulario en /contacto. El menú del celular es `<details>`; WhatsApp son enlaces `wa.me` |

Mismo patrón que alisotec-web y stelliscorp-web (que migran a Astro 7 en enero de 2027).

## 2. Estructura

```
src/
  data/site.ts            ← ÚNICA fuente de datos: empresa, horario, líneas, clientes/marcas, enlaces
  data/photo-credits.json ← autor y licencia de cada foto (alimenta /creditos)
  layouts/Base.astro      ← <head>, JSON-LD, cabecera, pie, botón flotante de WhatsApp
  components/             ← Header, Footer, PageHero, QuoteBand, LogoStrip, WhatsAppFloat, Icon, QuoteForm
  pages/                  ← index, productos/{index,[slug],otros-suministros}, nosotros, contacto, privacidad, creditos, 404
  assets/brand/           ← logo en SVG (se importa como componente)
  assets/photos/          ← fotos originales (Astro las optimiza al construir)
  lib/schemas.ts          ← JSON-LD LocalBusiness (dirección, teléfonos, RIF, horario)
public/                   ← favicon, robots.txt, fonts/ (Poppins, Inter), logos/ (marcas)
maintenance/              ← página provisional «Sitio en construcción» (HTML suelto, para volver a usarla)
assets-source/logo/       ← logo final (SVG/PNG/favicon) + herramientas para regenerarlo
deploy/                   ← publicación, vuelta atrás, Nginx y certificado (ver DEPLOY.md)
```

Las 4 páginas de línea salen de `MAIN_LINES` en `site.ts` con `getStaticPaths`: para agregar o
cambiar una línea se toca solo ese archivo.

## 3. Decisiones de diseño

- **Colores del logo:** verde `#7AC143` (fondos y acentos; **nunca texto sobre blanco**, 2,2:1),
  `verde-texto` `#3D6E1C` para texto verde (6,1:1), carbón `#3A3A3A`. Texto carbón sobre verde: 5,2:1.
- **Tipografía:** Poppins 600/700/800 (titulares, la misma del logo) + Inter variable (texto).
  Alojadas en `public/fonts/`, nunca por CDN. SIL OFL.
- **Portada:** fondo carbón, franjas verdes en diagonal y foto recortada en diagonal: la idea de
  Oscar (`docs/referencias/idea-oscar-2026-12-04.jpeg`). En celular las franjas de las cabeceras
  interiores se ocultan porque tapaban el texto.
- **Sin precios** (decisión de Luis): todo lleva «Cotizar por WhatsApp» con un mensaje ya escrito
  por línea (producto, cantidad, lugar de entrega). Razón: los conductores siguen al cobre.
- **Estilos base dentro de `@layer base`/`components`:** fuera de capa le ganaban a las utilidades de
  Tailwind (pasó: títulos del pie invisibles).
- **Fotos verticales** en tarjetas horizontales: contenedor con alto fijo + `object-cover`, si no
  estiran la tarjeta.
- **Logos de marcas** en gris parejo (`grayscale`), con su color al pasar el cursor; los que no tienen
  logo público (Cabel, Maresa) van en texto con el mismo peso.

## 4. Formulario de cotización (desde el 2026-12-05)

- `src/components/QuoteForm.astro` en /contacto: nombre, empresa (opc.), correo, teléfono/WhatsApp (opc.),
  línea de interés (→ `subject`: `quote_cables`, `quote_transformers`, `quote_panels`, `quote_lighting`,
  `quote_other`), mensaje, honeypot `website`. Cada página de línea enlaza `/contacto?linea=<subject>`.
- POST JSON a `/api/contact` del propio dominio → Nginx (`include snippets/contact-api.conf;`) →
  **contact-api** (`/home/lescalona/contact-api`, 127.0.0.1:4330), compartido con Stellis y Alisotec.
- **reCAPTCHA v3 con clave propia de Marpi** (`…m6KsZ2`, creada por Luis el 2026-12-05). La clave de sitio
  está en `QuoteForm.astro`; la secreta, en `/home/lescalona/contact-api/.env` como `RECAPTCHA_SECRET_MARPI`
  (la puso Luis; nunca en el chat ni en el repo). El script de Google se carga recién al tocar el formulario.
  contact-api exige que el token venga de un host de Marpi. (La `…hBhWa9` de Alisotec no sirve en modo
  invisible: no usarla.)
- **Probar:** solo una persona en un navegador real. Un navegador automático (Playwright) recibe puntaje
  0.1 y contact-api lo rechaza, como debe ser. `tools/real-quote-test.mjs` sirve para ver el flujo y los
  errores, no para que el envío pase.
- Correo: a `representacionesmarpi@gmail.com`, desde `luis.escalona@stelliscorp.com` (SMTP de Google),
  «Responder a» = el cliente; en español, colores de Marpi, hora de Venezuela.
- Límite del servicio: 5 envíos cada 15 min por IP (las pruebas desde el droplet lo agotan rápido).
- Aviso de privacidad en `/privacidad`.

## 5. Enlaces y vista previa

- **WhatsApp** (`wa.me`): siempre `target="_blank" rel="noopener"` (Luis, 2026-12-06: no cerrar el sitio).
- **Franja de cotización** (`QuoteBand`): WhatsApp + «Por formulario» (`/contacto?linea=…#quote-form`); nunca `mailto` en botones.
- **Vista previa al compartir:** `public/og-marpi.png` (1200 × 630, escudo centrado), metas `og:image` y `twitter:image` en `Base.astro`. Regenerar con `tools/og-image.mjs`.
- **Comprobar enlaces:** `tools/check-links.mjs [url]` (clic real en WhatsApp y en «Por formulario»).

## 6. Google Analytics 4 (desde el 2026-12-12)

- Propiedad «Representaciones Marpi» en la cuenta de Google de Luis; flujo web `16535851351`; **ID de medición
  `G-03WV4NH8NJ`** (`GA_ID` en `src/data/site.ts`; público por diseño). Zona horaria de la propiedad: Venezuela.
- `gtag.js` en `Base.astro` (todas las páginas). Eventos propios:

  | Evento | Cuándo | Parámetro |
  |---|---|---|
  | `generate_lead` | solicitud enviada por el formulario (`QuoteForm.astro`, al recibir 201) | `linea`: nombre de la línea |
  | `contact_whatsapp` | clic en un enlace `wa.me` | `ubicacion`: «ruta · zona» (cabecera, pie, boton_flotante, contenido) |
  | `contact_phone` | clic en `tel:` | `ubicacion` |
  | `contact_email` | clic en `mailto:` | `ubicacion` |

  Google agrega solos `page_view`, `click` (salidas), `form_start`, `scroll`, `user_engagement`.
- En la consola (hecho por Luis el 2026-12-12): los cuatro eventos como **eventos clave**, y dimensiones
  personalizadas de evento «Línea» (`linea`) y «Ubicación» (`ubicacion`). Oscar sin acceso por ahora.
- **Dónde ver cada cifra:** visitas en Informes → Resumen; origen en Adquisición → Adquisición de tráfico;
  páginas en Interacción → Páginas y pantallas; contactos en Interacción → Eventos (columna «Eventos clave»);
  línea pedida: clic en `generate_lead` → tarjeta «Línea»; botón de WhatsApp: clic en `contact_whatsapp` →
  tarjeta «Ubicación». PDF mensual: compartir → Descargar archivo.
- **Probar sin ensuciar la propiedad:** `tools/check-analytics.mjs [url]` intercepta cada envío a
  google-analytics.com y simula reCAPTCHA y `/api/contact` (ningún dato ni correo real).
- Quien usa bloqueadores no aparece: las visitas quedan algo por debajo. Las solicitudes exactas están en
  contact-api (`data/contact.sqlite`, `site = 'marpi'`).
- `/privacidad` explica el uso de Analytics y cómo desactivarlo.

## 7. Google Search Console (desde el 2026-12-12)

- Propiedad de **prefijo de URL** `https://representacionesmarpi.com/` en la cuenta de Luis (la misma de Analytics).
- **Verificación por etiqueta HTML:** `<meta name="google-site-verification" …>` en `Base.astro`. **No borrarla**:
  sin ella la propiedad deja de estar verificada. (La verificación por Analytics falló: el verificador busca el
  fragmento de gtag escrito literalmente y el nuestro usa `define:vars`.)
- Sitemap enviado: `sitemap-index.xml` (estado Correcto). Vinculada con Analytics: Informes → Search Console
  (Consultas, Tráfico de búsqueda orgánica), con 2–3 días de atraso.
