// Clic real: WhatsApp abre pestaña nueva (el sitio sigue abierto) y «Por formulario» llega al formulario.
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const base = process.argv[2] || 'http://127.0.0.1:4324';
const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
await ctx.route('https://wa.me/**', (r) => r.fulfill({ status: 200, body: 'wa' })); // no salir a WhatsApp de verdad
await p.goto(`${base}/productos/iluminacion`);
const [nueva] = await Promise.all([ctx.waitForEvent('page'), p.click('a.fixed[href^="https://wa.me"]')]);
await nueva.waitForLoadState(); console.log('WhatsApp flotante → pestaña nueva:', nueva.url(), '| el sitio sigue en:', new URL(p.url()).pathname);
await nueva.close();
await p.click('section.bg-verde a:has-text("Por formulario")');
await p.waitForURL('**/contacto**');
console.log('«Por formulario» →', new URL(p.url()).pathname + new URL(p.url()).search + new URL(p.url()).hash, '| línea elegida:', await p.$eval('select[name=subject]', (s) => s.value));
await b.close();
