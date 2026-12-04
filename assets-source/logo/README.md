# Logo de Marpi

Decidido por Luis el 2026-12-04, con la maqueta de usos: **el escudo de 2020 es la marca**; el aro verde de la idea de Oscar es su versión para espacios redondos.

| Archivo | Uso |
|---|---|
| `marpi-horizontal.svg` / `marpi-horizontal-1200.png` | Cabecera del sitio (computadora y celular), cotizaciones, correo, letreros anchos |
| `marpi-horizontal-negativo.svg` / `-1200.png` | Pie de página y fondos oscuros (piezas grises a blanco, verde igual) |
| `marpi-escudo.svg` / `marpi-escudo-negativo.svg` | El escudo solo |
| `marpi-circulo.svg` / `marpi-circulo-640.png` | Foto de perfil de WhatsApp Business, Google Business y redes; bordado, sellos, calcomanías |
| `favicon.ico` (16, 32, 48), `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180) | Pestaña del navegador y acceso directo en el teléfono |
| `logo-marpi-2020-original.png` | Original de la presentación de 2020 (354 × 144), referencia |

- **Escudo:** redibujado sobre las coordenadas del PNG original (caja 22,14 → 97 × 120) y comprobado por superposición. Simétrico; la curva inferior del verde es una curva, no una recta.
- **Texto:** «MARPI» en Poppins 800 y «REPRESENTACIONES · 2020, C.A.» en Poppins 600 (0,25 del tamaño, espaciado 0,1 em), **convertidos a trazos**: no dependen de la fuente. Poppins es OFL.
- **Colores:** verde #7AC143, gris carbón #3A3A3A, línea inferior #5A5F57 (en negativo #C9CCC5).
- **Pendiente con Oscar:** que vea la propuesta. Si prefiere «Representaciones Marpi» en grande, se cambia en `tools/generate-svg.mjs`.

## Regenerar

```bash
cd assets-source/logo/tools && npm install
node generate-svg.mjs ..          # SVG
node render-png.mjs ..            # PNG (usa Playwright de /home/lescalona/tools/browser; exportar antes LD_LIBRARY_PATH como dice su README)
```
`favicon.ico` se arma con los PNG de 16, 32 y 48 (ver la sesión del 2026-12-04 en `docs/bitacora.md`).
