// Captura un HTML local (vistas previas sueltas):  node tools/snap.mjs <archivo.html> <salida.png> [ancho] [alto]
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const [file, out, w = '900', h = '400'] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto('file://' + file, { waitUntil: 'networkidle' }); await p.screenshot({ path: out, fullPage: true }); await b.close();
