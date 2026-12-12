// Verifica Google Analytics SIN ensuciar la propiedad real: carga gtag.js, pero intercepta cada
// envío a google-analytics.com (/g/collect) y lo responde acá mismo, anotando el evento.
// El formulario se prueba con reCAPTCHA y /api/contact simulados: no se envía ningún correo.
//   node tools/check-analytics.mjs [url-base]
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const base = process.argv[2] || 'http://127.0.0.1:4324';
const b = await chromium.launch(); const ctx = await b.newContext();
const hits = [];
const grab = (url, body) => {
  for (const line of [new URL(url).search.slice(1), ...(body || '').split('\n')]) {
    const q = new URLSearchParams(line); const en = q.get('en');
    if (en) hits.push({ evento: en, tid: q.get('tid'), pagina: new URL(q.get('dl') || url).pathname, ubicacion: q.get('ep.ubicacion') || '', linea: q.get('ep.linea') || '' });
  }
};
await ctx.route(/google-analytics\.com\/(g|.*)\/collect/, (r) => { grab(r.request().url(), r.request().postData()); r.fulfill({ status: 204 }); });
await ctx.route('https://wa.me/**', (r) => r.fulfill({ status: 200, body: 'wa' }));
await ctx.route('https://www.google.com/recaptcha/api.js**', (r) => r.fulfill({ contentType: 'text/javascript',
  body: 'window.grecaptcha={ready:function(f){f()},execute:function(){return Promise.resolve("token-simulado")}};' }));
await ctx.route('**/api/contact', (r) => r.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true,"id":0}' }));
const p = await ctx.newPage();
await p.goto(`${base}/`, { waitUntil: 'networkidle' });
const [wa] = await Promise.all([ctx.waitForEvent('page'), p.click('a.fixed[href^="https://wa.me"]')]); await wa.close();
await p.goto(`${base}/contacto?linea=quote_panels`, { waitUntil: 'networkidle' });
await p.click('a[href^="tel:"]', { noWaitAfter: true }).catch(() => {});
await p.fill('input[name=name]', 'Prueba local'); await p.fill('input[name=email]', 'p@ejemplo.com');
await p.fill('textarea[name=message]', 'Mensaje simulado, no se envía nada.');
await p.click('button[type=submit]'); await p.waitForSelector('text=Solicitud enviada');
await p.waitForTimeout(1500); await p.goto(`${base}/nosotros`, { waitUntil: 'networkidle' }); // salir de la página fuerza el envío pendiente
await p.close(); await b.close();
console.table(hits);
