// Verifica que /contacto?linea=... preseleccione la línea en el formulario.
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const base = process.argv[2] || 'http://127.0.0.1:4324';
const b = await chromium.launch(); const p = await b.newPage();
for (const v of ['quote_cables', 'quote_transformers', 'quote_panels', 'quote_lighting', 'quote_other', 'no-existe']) {
  await p.goto(`${base}/contacto?linea=${v}`); const sel = await p.$eval('select[name=subject]', (s) => s.value);
  console.log(v.padEnd(20), '→', sel);
}
await p.goto(`${base}/productos/iluminacion`);
console.log('botón en /productos/iluminacion →', await p.$eval('a[href*="/contacto?linea"]', (a) => a.getAttribute('href')));
await b.close();
