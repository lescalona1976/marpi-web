# Assets — inventario y decisiones

Estado al 2026-12-04.

---

## 1. Logo

Decidido con una maqueta de usos (https://claude.ai/artifact/MuvkHAVG51CYdHM3YoNBkp) y aprobado por
Luis. **El escudo de 2020 es la marca; el círculo de la idea de Oscar es su versión para espacios
redondos.** Archivos y regeneración: `assets-source/logo/README.md`.

| Uso | Archivo |
|---|---|
| Cabecera, documentos, letreros | `marpi-horizontal.svg` / `-1200.png` |
| Pie y fondos oscuros | `marpi-horizontal-negativo.svg` / `-1200.png` |
| WhatsApp, Google, redes, bordado | `marpi-circulo.svg` / `marpi-circulo-640.png` |
| Pestaña y teléfono | `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` |

El escudo se redibujó sobre las coordenadas del PNG original y se comprobó por superposición. El texto
(Poppins) está convertido a trazos.

## 2. Fotos

**No hay fotos propias de Marpi.** Luis pidió fotos gratuitas de la web.

- **Unsplash no se pudo usar:** su API no oficial la frenó el clasificador de permisos y el sitio
  responde 403 a navegadores automáticos.
- **Se usó Wikimedia Commons** (API oficial). Solo CC0, dominio público, CC BY o CC BY-SA, ≥ 1600 px.
  Se eligieron con una hoja de contactos, mirándolas.

| Archivo (`src/assets/photos/`) | Dónde | Licencia |
|---|---|---|
| `hero-cable-reels.jpg` | Portada | CC BY-SA 2.0 |
| `conductors.jpg` | Cables y conductores | CC BY-SA 4.0 |
| `copper-cables.jpg` | Cables (2.ª), Nosotros | CC BY 2.0 |
| `transformer.jpg` | Transformadores | CC0 |
| `breaker-panel.jpg` | Tableros y protecciones | CC BY-SA 4.0 |
| `led-floodlights.jpg` | Iluminación | CC BY-SA 4.0 |
| `led-bulbs.jpg` | Iluminación (2.ª) | CC BY 3.0 |
| `cable-drum.jpg` | Materiales de construcción | CC BY 3.0 |
| `ac-condenser.jpg` | Repuestos de A/A | CC BY-SA 3.0 |
| `safety-workers.jpg` | Seguridad industrial | CC BY-SA 4.0 |
| `tools.jpg` | Herramientas | CC BY 2.0 |

Autor, enlace y licencia de cada una: `src/data/photo-credits.json` → página `/creditos`.

**Créditos:** Luis preferiría quitar la página. No se puede mientras queden fotos CC BY / CC BY-SA
(exigen nombrar al autor). Opción: reemplazar esas 10 por fotos CC0 o de dominio público y borrar la
página. Mejor aún: fotos reales de Oscar.

## 3. Logos de empresas y marcas (`public/logos/`)

Luis (2026-12-04): se pueden nombrar y mostrar. Una sola franja, «Empresas y marcas con las que
trabajamos», con el aviso «Las marcas y logotipos pertenecen a sus respectivos dueños».

| Empresa | Logo | Fuente |
|---|---|---|
| Coca-Cola | `coca-cola.svg` | Wikimedia Commons (dominio público, marca registrada) |
| Siemens | `siemens.svg` | Wikimedia Commons (ídem) |
| Philips | `philips.svg` | Wikimedia Commons (ídem) |
| Ekabel | `ekabel.svg` | ekabel.net (grupo Yottek) |
| Cabel | texto | Interamericana de Cables Venezuela (grupo Centelsa); sin sitio ni logo público |
| Maresa | texto | cliente y proveedor; sin sitio ni logo público |
| C&V Inversiones Múltiples 12-34 | `cv-inversiones-multiples.png` | imagen embebida de una nota de entrega que subió Luis (2026-12-05), sin sello ni firma. El PDF queda fuera del repo (`docs/*.pdf`) |

Los SVG se revisaron: sin scripts.

## 4. Lo que no se usa

- **La lámina «Clientes» de 2020** (editoriales de libros médicos, con RIF y nombres de personas): no
  encaja con el giro y Luis no la confirmó.
- **Los originales de 2020** (`assets-source/original/`, PDF y PPTX): fuera del repo.
