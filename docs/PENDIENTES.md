# Pendientes — marpi-web

Fuente de verdad sobre lo que falta. **Empezar cada sesión por acá.**
Estado al 2026-12-05, cierre (hora de Costa Rica). **Sitio completo en producción, con formulario certificado.**
Lo que sigue depende de material de Oscar (fotos) o de tareas de visibilidad; no hay trabajo técnico abierto.

---

## 1. Formulario de cotización — hecho el 2026-12-05

- [x] Marpi en contact-api (commit `c3e1245`), `.env`, reCAPTCHA con **clave propia** `…m6KsZ2`.
- [x] `enable-contact.sh` corrido por Luis (14:07); formulario y `/privacidad` publicados (14:09).
- [x] **Envío real de Luis a las 14:19:** mensaje #4, reCAPTCHA 0.9, `sent`.
- [x] **Oscar confirmó que le llegó** (2026-12-05). Formulario certificado de punta a punta.

## 2. Visibilidad

- [x] **Google Analytics 4** publicado el 2026-12-12 (`ARCHITECTURE.md` §6).
- [x] Luis comprobó en Tiempo real (`contact_whatsapp` llegó), marcó los 4 eventos clave y creó las
      dimensiones «Línea» (`linea`) y «Ubicación» (`ubicacion`) — 2026-12-12.
- [ ] (Opcional, por ahora no) Oscar como «Lector» de la propiedad: Administrar → Gestión del acceso.
- [x] **Google Search Console** (2026-12-12): propiedad de prefijo `https://representacionesmarpi.com/`, verificada con
      etiqueta HTML (`Base.astro`); `sitemap-index.xml` enviado (Correcto); inicio ya indexado e indexación solicitada;
      vinculada con Analytics (colección «Search Console» publicada en Informes).

- [ ] **Perfil de Google Business — pospuesto (Luis, 2026-12-12).** Se crea con la cuenta de Google **de Marpi**
      (`representacionesmarpi@gmail.com`, la maneja Oscar; Luis no tiene acceso), no con la de Luis: así la ficha
      queda a nombre del negocio. Oscar lo crea (o le da acceso a Luis) y agrega a Luis como administrador.
      **Verificación:** en Venezuela suele ser un **video corto grabado en el almacén** (letrero o fachada, mercancía,
      un documento como el RIF); a veces SMS o correo. Lo hace Oscar desde su teléfono.
      Datos para la ficha (todos confirmados): nombre «Representaciones Marpi 2020, C.A.», categoría tipo
      «Tienda de suministros eléctricos», teléfono/WhatsApp +58 412 719 2580, sitio https://representacionesmarpi.com,
      horario lunes a viernes 8:00–18:00, dirección Av. José Félix Rivas, Caracas, Miranda 1073 (decidir con Oscar si
      se muestra o se usa «zona de servicio»), logo `marpi-circulo-640.png`.
- [ ] WhatsApp Business de Oscar: foto de perfil con el logo en círculo (archivo y pasos en
      https://claude.ai/artifact/UbMXLQtfkwcuSv4iL2DpVf) y enlace al sitio. **Lo hace Oscar.**
- [x] Imagen para compartir en redes (`og-marpi.png`, 2026-12-06).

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
