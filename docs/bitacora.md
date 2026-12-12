# Bitácora — Marpi web

Lo más reciente va arriba. Horas en Costa Rica (UTC−6).

## 2026-12-12 (sábado, ~10:10): cierre

- Luis cierra el día. Resumen en `SESSION_2026-12-12.md`. Todo lo pendiente depende de Oscar: Google Business, foto de perfil de WhatsApp Business, fotos reales.

## 2026-12-12 (sábado, ~10:05): Google Business, pospuesto

- Se recomendó crearlo con la cuenta de Google de Marpi (`representacionesmarpi@gmail.com`) y no con la de Luis, para que la ficha sea del negocio; la verificación suele ser un video de Oscar en el almacén. Luis no tiene acceso a esa cuenta y no es momento de pedirle videos a Oscar: **queda en PENDIENTES** con los pasos y los datos de la ficha.

## 2026-12-12 (sábado, ~9:45–10:05): Google Search Console

- Paso a paso con Luis. Propiedad de prefijo de URL `https://representacionesmarpi.com/`. La verificación por Google Analytics **falló** («no se encontró código de seguimiento»: el verificador busca el fragmento literal de gtag y el nuestro usa `define:vars`); se verificó con la **etiqueta HTML** (meta en `Base.astro`, publicada y comprobada desde rdp.alicanto).
- `sitemap-index.xml` enviado: Correcto. Inspección de `/`: **ya estaba en Google**, HTTPS y todo en verde; indexación solicitada.
- Vinculada con Analytics; la colección «Search Console» ya estaba publicada en Informes.

## 2026-12-12 (sábado, 9:24–9:45): Google Analytics

- Luis pidió estadísticas de visitas y de contactos como evidencia. Se eligió **Google Analytics 4** (gratis). Luis creó la propiedad; primero pegó un fragmento de **Tag Manager** (`GTM-WQXRVTK3`, no se usa) y después dio el ID de medición **`G-03WV4NH8NJ`** (flujo `16535851351`). El flujo va sin `www`: todo redirige al apex.
- Integrado en `Base.astro`: `page_view` y clics en WhatsApp, teléfono y correo (`ubicacion`); en el formulario, `generate_lead` con el nombre de la línea. `/privacidad` actualizada (antes decía «sin analítica»).
- Probado con `tools/check-analytics.mjs`, que intercepta los envíos (nada llegó a la propiedad real, ningún correo). Capturas sin errores. Revisión: https://claude.ai/artifact/6c1eZAkhG1oWugsjgkH1r5
- **Luis aprobó. Publicado** (`releases/20261212_093624`); verificado desde rdp.alicanto y con la prueba interceptada sobre el sitio en vivo. Alisotec y Stellis igual.
- **Configuración en la consola, paso a paso con Luis:** Tiempo real OK (`contact_whatsapp` llegó desde su teléfono); 4 eventos clave; dimensiones «Línea» y «Ubicación». Oscar sin acceso por ahora (decisión de Luis). Siguiente sugerido: Search Console.

## 2026-12-06 (domingo, ~10:15): cierre

- Luis da por cerrado el día. Resumen en `SESSION_2026-12-06.md`. Pendiente: Oscar pone la foto de perfil de WhatsApp Business; fotos de Oscar cuando las mande.

## 2026-12-06 (domingo, 10:00): botones al formulario, WhatsApp en pestaña nueva, vista previa con el escudo

- **Pedido de Luis:** los botones «Por correo» abrían un `mailto`. La franja de cotización (`QuoteBand`) ahora dice **«Por formulario»** y lleva a `/contacto#quote-form`; en cada línea, con la línea preseleccionada (`linea`). Las direcciones de correo escritas (pie, Contacto, Privacidad) siguen como `mailto`.
- **WhatsApp en pestaña nueva:** los 7 enlaces `wa.me` llevan `target="_blank" rel="noopener"`. Verificado con clic real (`tools/check-links.mjs`): pestaña nueva con el mensaje prellenado, el sitio queda abierto.
- **«Que WhatsApp abra con el logo»:** la foto del chat es la del perfil de WhatsApp Business de Oscar (la pone él; archivo `marpi-circulo-640.png`). Lo que controla el sitio es la **vista previa al compartir el enlace**: nueva `public/og-marpi.png` (1200 × 630, escudo centrado por el recorte cuadrado de WhatsApp), generada con `tools/og-image.mjs`, y metas `og:image` / `twitter:image`.
- Build + capturas sin errores. Revisión: https://claude.ai/artifact/UbMXLQtfkwcuSv4iL2DpVf.
- **Luis aprobó («Procede»). Publicado** (`releases/20261206_100613`). Verificado desde rdp.alicanto (páginas 200, `og-marpi.png` 200, `og:image` en el HTML, ningún `wa.me` sin pestaña nueva, Alisotec y Stellis igual) y con clic real en el sitio en vivo.

## 2026-12-05 (sábado, cierre): proyecto completo

- **Oscar confirmó que le llegó el correo de prueba.** Formulario certificado de punta a punta.
- Luis da el sitio por terminado por ahora. Lo próximo: cuando Oscar mande fotos (u otro material), se reemplazan las de Wikimedia Commons y, si quedan todas propias o de dominio público, se puede quitar `/creditos`.
- Pendientes que quedan (no técnicos): Search Console, Google Business, foto de perfil de WhatsApp Business, `og:image`, subir el TTL del DNS. Ver `PENDIENTES.md`.

## 2026-12-05 (sábado, 14:07–14:20): formulario en producción

- **14:07** Luis corrió `deploy/enable-contact.sh`: contact-api reiniciado con Marpi, Stellis y Alisotec igual, `/api/contact` de Marpi conectado. **14:09** sitio publicado con el formulario.
- **Primer intento de Luis: rechazado (`browser-error`).** La clave de Stellis `…QksCjo` no tenía los dominios de Marpi: Luis los había puesto en la de Alisotec `…hBhWa9`, que además no sirve en modo invisible.
- **Solución:** Luis creó una **clave propia para Marpi** (`…m6KsZ2`). Claude cambió la clave de sitio en `QuoteForm.astro` y republicó; Luis puso la secreta en el `.env` de contact-api y reinició (14:16). Verificado sin mostrarla: presente, distinta de la de Stellis, `.env` en 600.
- Intentos de Luis con la página vieja en caché (`invalid-input-response`) agotaron el límite de 5 cada 15 min; Luis reinició el servicio para liberarlo (los contadores viven en memoria).
- La prueba automática de Claude con la clave nueva: token válido pero **puntaje 0.1** (navegador automático), rechazada como corresponde. Solo una persona puede probar el formulario.
- Corregido: el `pattern` del campo teléfono no era válido para el navegador (modo `v` de las expresiones regulares); se quitó, la validación queda en el servidor.
- **14:19 envío real de Luis: mensaje #4, reCAPTCHA 0.9, `sent`.** Falta que Oscar confirme que llegó.
- En español todo el tiempo: Luis volvió a marcar respuestas en inglés (tres veces en el día).

## 2026-12-05 (sábado, ~14:05): formulario de cotización (preparado, sin publicar)

- **Confirmado con el código:** el formulario llega a `representacionesmarpi@gmail.com`, enviado por SMTP de Google desde `luis.escalona@stelliscorp.com` (la cuenta que ya usan Stellis y Alisotec), con «Responder a» = el cliente. Luis dio el visto bueno para tocar contact-api.
- **contact-api** (commit `c3e1245`, rama `contact-api` del repo de Stellis): sitio `marpi` en español (asuntos de cotización por línea, correo con colores de Marpi y hora de Venezuela), campo **teléfono** opcional con migración de SQLite (probada sobre una copia de la base real: 3 filas intactas, idempotente), cada sitio acepta solo sus asuntos. Stellis y Alisotec sin cambios. **37 pruebas OK.** `.env`: `CONTACT_TO_MARPI` y `RECAPTCHA_SECRET_MARPI` (= la de Stellis, copiada sin mostrarla); respaldo `.env.bak-20261205` (600, fuera de git). El servicio en producción **no se reinició**.
- **Sitio:** `QuoteForm.astro` en /contacto (nombre, empresa, correo, teléfono/WhatsApp, línea, mensaje, honeypot, reCAPTCHA v3 al tocar el formulario), botón «Cotizar por formulario» en cada línea con la línea preseleccionada (`?linea=`), página `/privacidad`, enlace en el pie. El pie del celular desbordaba 9 px con el enlace nuevo: corregido (`flex-wrap`).
- **Nginx:** `include snippets/contact-api.conf;` en `marpi-prod.conf`. Probado de punta a punta con una Nginx aislada + una copia de contact-api en el puerto 4331: 400 sin datos, 400 con asunto de otro sitio, 403 con token falso (Google rechazó; ningún correo).
- **Script para Luis:** `deploy/enable-contact.sh` (sudo): pruebas, reinicio de contact-api verificando Stellis y Alisotec (vuelta atrás automática al commit `be15b3f` si fallan), reinstala el bloque de Marpi y verifica su `/api/contact`.
- **Falta (Luis):** agregar los dominios de Marpi a la clave de reCAPTCHA `…QksCjo` y correr el script. Después: publicar y prueba real. Revisión: https://claude.ai/artifact/WwFwbsEWeRmMU6A46NCCx9
- Luis volvió a señalar respuestas en inglés: regla n.º 1 reforzada en `CLAUDE.md` y en la memoria.

## 2026-12-05 (sábado, 13:50): logo de C&V Inversiones Múltiples

- Luis subió `docs/OC-605-WV Construcciones- Compras Faltantes.pdf` y pidió el logo de «CIB» para la franja de empresas. **Antes de nada:** `docs/*.pdf` al `.gitignore` (trae precios, RIF, direcciones, teléfonos, cédula y firma de terceros).
- El PDF es una **nota de entrega de C&V Inversiones Múltiples 12-34, C.A. a WV Construcciones IX, C.A.**; el único logo es el de C&V («CIB» = C&V por voz). Se extrajo la imagen embebida (231 × 187, con su máscara de transparencia) sin el sello ni la firma → `public/logos/cv-inversiones-multiples.png`.
- Agregado a `PARTNERS` (`square: true`: logo casi cuadrado, más alto en la franja; la franja pasa a 7 columnas). Build + capturas sin errores. Se le preguntó a Luis si es C&V (y no WV Construcciones) antes de publicar. Revisión: https://claude.ai/artifact/6ntCer6AUQrNpfZ27oHXMp
- **Luis confirmó («Procede»). Publicado a las 13:53** (`releases/20261205_135338`). Verificado desde rdp.alicanto: páginas 200, logo 200, 404 correcto; alisotec.com y stelliscorp.com igual. Capturas en vivo sin errores.
- El scratchpad se había limpiado y se perdieron los scripts de captura: ahora viven en el repo, `tools/screenshots.mjs` y `tools/snap.mjs`.

## 2026-12-04 (viernes, ~13:45): cierre de la sesión

- Documentación al estilo de alisotec-web y stelliscorp-web: `PENDIENTES.md`, `ARCHITECTURE.md`, `DEPLOY.md`, `DNS.md`, `ASSETS.md`, `CHANGELOG.md` y `SESSION_2026-12-04.md`. `CLAUDE.md` apunta a `PENDIENTES.md` como primera lectura.
- **Corrección:** se le dijo a Luis que 8 fotos exigían crédito; son 10 de 11 (solo el transformador es CC0). Corregido en los docs.
- `deploy/publish.sh` quedó ejecutable.

## 2026-12-04 (viernes, tarde): ajustes de Luis y salida al aire

- **Sitio Astro en el aire a las 13:33** con el visto bueno de Luis: `deploy/publish.sh` → `releases/20261204_133346`, reemplaza a la página provisional (queda en `releases/` para volver atrás). Verificado desde rdp.alicanto: las 10 páginas 200, 404 correcto, sitemap y robots, HTTP y www redirigen; alisotec.com y stelliscorp.com sin cambios. Capturas en vivo sin errores.
- Corregido después de publicar: en celular, las franjas verdes de las cabeceras interiores tapaban el texto; ahora se ocultan en pantallas chicas (republicado).

- **Una sola franja** «Empresas y marcas con las que trabajamos» (Coca-Cola, Siemens, Philips, Ekabel, Cabel, Maresa). Luis no quería separar clientes de marcas; el título neutro evita dar a entender que Siemens o Philips son clientes.
- **Dirección en el sitio:** «Av. José Félix Rivas, Caracas, Miranda, zona postal 1073» (sin casa ni sector, pedido de Luis).
- **Fotos verticales** (transformador, tablero) estiraban las tarjetas de /productos: alto fijo. Las capturas ahora recorren la página para cargar las imágenes diferidas y revisan que todas carguen.
- **Créditos de imágenes:** Luis preguntó si quitarlos. Se mantienen: 10 de las 11 fotos son CC BY o CC BY-SA (solo el transformador es CC0) y exigen nombrar al autor. Alternativa ofrecida: cambiarlas por fotos de dominio público y luego quitar la página.

## 2026-12-04 (viernes, tarde): clientes, marcas, horario y entrega

- **Luis confirma:** lunes a viernes, 8:00 a 18:00; entrega en sitio o retiro en el almacén; «Ekabel» con K (ekabel.net); Maresa es cliente y proveedor; marcas Siemens, Philips, Cabel y Ekabel.
- **Logos** en `public/logos/`: Siemens, Philips y Coca-Cola de Wikimedia Commons (dominio público, marcas registradas); Ekabel del SVG de ekabel.net. Cabel y Maresa no tienen sitio ni logo público: van en texto. Revisados: sin scripts dentro de los SVG.
- **Sitio:** franjas de clientes y de «Marcas y proveedores» en gris parejo (color al pasar el cursor), con aviso de que las marcas pertenecen a sus dueños. Horario en el JSON-LD (`Mo-Fr 08:00-18:00`). Ya no queda ninguna marca ámbar.
- La lista de editoriales médicas de 2020 no se usa.

## 2026-12-04 (viernes, tarde): proyecto Astro, primera versión (sin publicar)

- **Datos de Luis:** horario 8:00 a 18:00 (días por confirmar); almacén en la misma dirección; clientes y marcas se pueden mostrar. Dudas abiertas: grafía de «Ekabel», si la lista de editoriales médicas de 2020 son clientes reales, y la lista de marcas (no está en ningún documento).
- **Proyecto Astro 7.4.14** + Tailwind 4.3.5 en la raíz, puerto 4324. Páginas: inicio, productos, una por línea principal (4), otros suministros, nosotros, contacto, créditos de imágenes, 404. Datos en `src/data/site.ts`; lo no confirmado sale en ámbar (`PENDING`).
- **Diseño:** colores y logo de Marpi, Poppins + Inter alojadas en el servidor, portada carbón con franjas verdes y foto en diagonal (idea de Oscar). Sin precios: «Cotizar por WhatsApp» con mensaje prellenado por línea. Botón flotante de WhatsApp. Sin JavaScript.
- **Fotos:** Unsplash bloquea navegadores automáticos (403) y su API no oficial la frenó el clasificador; se usó **Wikimedia Commons** (API oficial). 11 fotos CC0, dominio público, CC BY o CC BY-SA, con autor y licencia en `src/data/photo-credits.json` y la página `/creditos`.
- **Certificación:** `npm run build` (11 páginas) + preview; capturas de todas las páginas a 1280 y 390 px sin errores ni desbordes. Corregido: los estilos base iban fuera de `@layer` y pisaban las utilidades (títulos del pie invisibles). Revisión: https://claude.ai/artifact/6qzTTwYehEEKnZUBSHznFN
- `deploy/publish.sh` adaptado de alisotec-web (no se ha corrido). El formulario y contact-api quedan para después.

## 2026-12-04 (viernes, tarde): logo aprobado y sin precios

- **Logo aprobado** por Luis (dice que a Oscar le va a gustar).
- **Precios: no se muestran.** Todo se pide por cotización. Razón de Luis: los conductores eléctricos dependen del precio del cobre, un commodity que cambia todo el tiempo.
- **Líneas de productos** (aprobado por Luis): principales cables y conductores, transformadores, tableros y protecciones, iluminación; complementarias en «Otros suministros» materiales de construcción, repuestos de A/A, seguridad industrial, herramientas; fuera papelería y oficina.
- Creado `deploy/rollback-release.sh` (copia del de alisotec-web), que faltaba.

## 2026-12-04 (viernes, tarde): logo decidido y archivos finales

- **Maqueta de usos** (https://claude.ai/artifact/MuvkHAVG51CYdHM3YoNBkp): escudo 2020, círculo de Oscar y una mezcla, en siete lugares. El círculo de Oscar resultó ser el mismo escudo dentro de un aro verde.
- **Decisión de Luis:** las recomendaciones de la maqueta. Escudo + «MARPI» para el sitio y los documentos (en negativo sobre oscuro), escudo solo para el favicon, círculo para WhatsApp, Google, redes, bordado y sellos.
- **Archivos finales** en `assets-source/logo/` (ver su README): escudo redibujado sobre las coordenadas del PNG (comprobado por superposición), texto en Poppins convertido a trazos con opentype.js, PNG con Playwright y `favicon.ico` con PNG embebidos. Revisión: https://claude.ai/artifact/TBM6hkk5Qpf3uLEehFTpgG
- **Página provisional:** lleva el logo horizontal nuevo y el favicon (`marpi-horizontal.svg`, nombre nuevo, por la caché de un año del PNG viejo). **Publicada a las 12:57 con el visto bueno de Luis** (`releases/20261204_125716_mantenimiento`); verificada desde rdp.alicanto y con capturas del sitio en vivo. alisotec.com y stelliscorp.com sin cambios.

## 2026-12-04 (viernes, tarde): página provisional publicada con su certificado

- **Datos confirmados por Luis:** WhatsApp de Oscar **+58 412 719 2580**; RIF J-40875161-5 y dirección sin cambios.
- **Página provisional** en `maintenance/` (HTML estático, sin JavaScript ni terceros, `noindex`): logo PNG de 2020, «Sitio en construcción», línea de suministro eléctrico industrial, WhatsApp (`wa.me/584127192580` con saludo), los dos teléfonos, correo, ciudad, razón social y RIF. Colores del logo; el verde nunca como texto sobre blanco.
- **Publicación:** `deploy/publish-maintenance.sh` copia a `releases/<fecha>_mantenimiento` y mueve `current` (sin sudo). Agrega `404.html` (la misma página) y `robots.txt`.
- **Nginx y certificado:** `deploy/install-nginx.sh`, revisado y **corrido por Luis con sudo** a las 12:21:
  - bloque temporal solo HTTP (`deploy/nginx/marpi-bootstrap.conf`) → `certbot certonly --nginx --account 0a452f76…` (linaje `representacionesmarpi.com`, apex + www, vence 2027-03-04) → bloque definitivo `deploy/nginx/marpi-prod.conf` (copia del patrón de alisotec-prod, sin contact-api);
  - renovación simulada con éxito (autenticador `nginx`, como los demás);
  - respaldo en `/root/nginx-backup-marpi-20261204_122152`. Para deshacer: `deploy/uninstall-nginx.sh`.
- **Antes de correrlo:** las dos configuraciones se probaron en una Nginx aislada sin root (certificado autofirmado, otros puertos): redirecciones, 404, cabeceras y caché.
- **Verificado desde afuera** (rdp.alicanto): HTTP → 301 a HTTPS conservando ruta; `www` → apex; 404 correcto; certificado Let's Encrypt válido para los dos nombres; HSTS, nosniff y referrer-policy; alisotec.com y stelliscorp.com sin cambios (200, sus redirecciones y sus certificados). Capturas del sitio en vivo a 1280 y 390 px sin errores de consola.
- **Regla nueva de Luis:** las capturas se le pasan con una URL que abra en el navegador (página de revisión publicada), no como rutas de `/tmp`.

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
