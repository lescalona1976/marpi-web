// Prueba REAL del formulario de cotización: llena y envía /contacto en el sitio en vivo.
// Ojo: un navegador automático saca puntaje 0.1 en reCAPTCHA y se rechaza (403). Sirve para ver el
// flujo y los errores de la página; el envío exitoso solo lo logra una persona.
// Envía un correo de verdad a representacionesmarpi@gmail.com. Usar solo con permiso de Luis.
//   node tools/real-quote-test.mjs <carpeta-capturas>
import { chromium } from '/home/lescalona/tools/browser/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const log = [];
p.on('console', (m) => m.type() === 'error' && log.push('consola: ' + m.text()));
p.on('response', async (r) => { if (r.url().endsWith('/api/contact')) log.push(`API ${r.status()} ${await r.text().catch(() => '')}`); });
await p.goto('https://representacionesmarpi.com/contacto?linea=quote_cables', { waitUntil: 'networkidle' });
await p.fill('input[name=name]', 'PRUEBA del sitio (Claude)');
await p.fill('input[name=organization]', 'Prueba — ignorar');
await p.fill('input[name=email]', 'luis.escalona@stelliscorp.com');
await p.fill('input[name=phone]', '+58 412 719 2580');
await p.fill('textarea[name=message]', 'Mensaje de PRUEBA del formulario de cotización de representacionesmarpi.com, enviado por Claude con permiso de Luis. Si le llega a Oscar, el formulario funciona. Se puede borrar.');
await p.waitForTimeout(2500); // reCAPTCHA se carga al tocar el formulario
await p.click('button[type=submit]');
await p.waitForSelector('text=Solicitud enviada', { timeout: 20000 }).then(() => log.push('UI: «Solicitud enviada» visible'), () => log.push('UI: NO apareció el mensaje de éxito'));
log.push('estado: ' + (await p.$eval('.form-status', (e) => e.textContent).catch(() => '(formulario reemplazado por el mensaje de éxito)')));
await p.screenshot({ path: `${out}/prueba-real-1280.png`, fullPage: false, clip: { x: 0, y: 380, width: 1280, height: 520 } });
console.log(log.join('\n'));
await b.close();
