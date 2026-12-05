// Capturas de páginas con Chromium headless (Playwright de /home/lescalona/tools/browser).
//   cd /home/lescalona/tools/browser && export LD_LIBRARY_PATH=$PWD/libroot/usr/lib/x86_64-linux-gnu PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
//   node /var/www/marpi-web/tools/screenshots.mjs <base-url> <carpeta-salida> / /productos ...
// Por cada ruta: captura a 1280 y 390 px, ancho del documento (desbordes), errores de consola,
// respuestas >= 400 e imágenes visibles que no cargaron. Recorre la página antes de capturar
// porque las imágenes son loading="lazy".
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const [base, out, ...paths] = process.argv.slice(2);
const b = await chromium.launch();
for (const path of paths) for (const [w, h] of [[1280, 800], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 200));
  });
  await p.waitForLoadState('networkidle');
  const broken = await p.$$eval('img', (imgs) => imgs.filter((i) => i.offsetParent !== null && (!i.complete || i.naturalWidth === 0)).map((i) => i.getAttribute('src')));
  if (broken.length) errs.push('imágenes sin cargar: ' + broken.join(', '));
  const name = path === '/' ? 'inicio' : path.slice(1).replace(/\//g, '_');
  await p.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: true });
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  console.log(name, w, 'ancho', sw, errs.length ? errs : 'sin errores');
  await p.close();
}
await b.close();
