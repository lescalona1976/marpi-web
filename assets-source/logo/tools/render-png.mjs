import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
import fs from 'fs';
const OUT = process.argv[2];
const uri = (f) => 'data:image/svg+xml;base64,' + fs.readFileSync(`${OUT}/${f}`).toString('base64');
// [salida, svg, ancho, alto, fondo, relleno interior en px]
const jobs = [
  ['marpi-circulo-640.png', 'marpi-circulo.svg', 640, 640, '#FFFFFF', 0],
  ['marpi-horizontal-1200.png', 'marpi-horizontal.svg', 1200, 358, null, 0],
  ['marpi-horizontal-negativo-1200.png', 'marpi-horizontal-negativo.svg', 1200, 358, null, 0],
  ['apple-touch-icon.png', 'marpi-escudo.svg', 180, 180, '#FFFFFF', 26],
  ['favicon-48.png', 'favicon.svg', 48, 48, null, 0],
  ['favicon-32.png', 'favicon.svg', 32, 32, null, 0],
  ['favicon-16.png', 'favicon.svg', 16, 16, null, 0],
];
const b = await chromium.launch();
for (const [out, svg, w, h, bg, pad] of jobs) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await p.setContent(`<html><body style="margin:0;background:${bg || 'transparent'}"><div style="width:${w}px;height:${h}px;box-sizing:border-box;padding:${pad}px;display:grid;place-items:center"><img src="${uri(svg)}" style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain"></div></body></html>`);
  await p.waitForFunction(() => document.images[0].complete);
  await p.screenshot({ path: `${OUT}/${out}`, omitBackground: !bg });
  await p.close();
}
await b.close();
