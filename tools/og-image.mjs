// Genera public/og-marpi.png (1200 × 630): la imagen que muestran WhatsApp, Facebook, etc. al
// compartir un enlace del sitio. El escudo va centrado porque WhatsApp a veces la recorta en
// cuadrado desde el centro.
//   cd /home/lescalona/tools/browser && export LD_LIBRARY_PATH=$PWD/libroot/usr/lib/x86_64-linux-gnu PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
//   node /var/www/marpi-web/tools/og-image.mjs
import fs from 'fs';
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const R = '/var/www/marpi-web';
const b64 = (f) => fs.readFileSync(f).toString('base64');
const shield = `data:image/svg+xml;base64,${b64(`${R}/assets-source/logo/marpi-escudo-negativo.svg`)}`;
const font = (w) => `url(data:font/woff2;base64,${b64(`${R}/public/fonts/poppins/poppins-latin-${w}-normal.woff2`)})`;
const html = `<html><head><style>
@font-face { font-family: P; font-weight: 600; src: ${font(600)}; }
@font-face { font-family: P; font-weight: 800; src: ${font(800)}; }
body { margin: 0; }
.c { width: 1200px; height: 630px; background: #3A3A3A; position: relative; overflow: hidden; font-family: P; color: #fff; }
.s1 { position: absolute; top: 0; right: -120px; width: 300px; height: 100%; background: #7AC143; transform: skewX(-18deg); }
.s2 { position: absolute; top: 0; right: 230px; width: 26px; height: 100%; background: rgba(122,193,67,.5); transform: skewX(-18deg); }
.s3 { position: absolute; top: 0; left: -150px; width: 220px; height: 100%; background: rgba(122,193,67,.18); transform: skewX(-18deg); }
.m { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; }
.m img { height: 250px; }
.t { font-weight: 800; font-size: 76px; letter-spacing: 2px; line-height: 1; }
.u { font-weight: 600; font-size: 25px; letter-spacing: 5px; text-transform: uppercase; color: #C9CCC5; }
</style></head><body><div class="c"><div class="s3"></div><div class="s1"></div><div class="s2"></div>
<div class="m"><img src="${shield}"><div class="t">MARPI</div><div class="u">Suministro eléctrico industrial · Caracas</div></div></div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html); await p.waitForFunction(() => document.images[0].complete && document.fonts.status === 'loaded');
await p.screenshot({ path: `${R}/public/og-marpi.png` }); await b.close();
console.log('public/og-marpi.png listo');
