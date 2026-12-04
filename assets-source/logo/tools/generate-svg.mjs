// Genera los SVG del logo de Marpi a partir del escudo redibujado y Poppins convertida a trazos.
import fs from 'fs';
import opentype from 'opentype.js';
const OUT = process.argv[2];
const F = (w) => opentype.loadSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff`);
const f800 = F(800), f600 = F(600);
const VERDE = '#7AC143', CARBON = '#3A3A3A', SUB = '#5A5F57';

// Escudo en coordenadas del PNG original (caja 22,14 → 97 × 120)
const shield = (top) => `<g transform="translate(-22 -14)"><path fill="${top}" d="M22 29.5 L41 26.5 L25.5 71 Z M44 25 L70.5 14 L97 25 L70.5 78 Z M100 26.5 L119 29.5 L115.5 71 Z"/><path fill="${VERDE}" d="M45 58.5 L70.5 109 L96 58.5 L109 90 Q101 115 70.5 133.5 Q40 115 32 90 Z"/></g>`;

// Texto a trazos, glifo por glifo, con espaciado extra opcional
function textPath(font, text, x, y, size, tracking = 0) {
  const glyphs = font.stringToGlyphs(text); const scale = size / font.unitsPerEm;
  let cx = x, d = '';
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(2);
    cx += g.advanceWidth * scale + (i < glyphs.length - 1 ? tracking : 0);
    if (i < glyphs.length - 1) cx += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  return { d, width: cx - x };
}
function inkBox(font, text, size, tracking) { // ancho real de tinta
  const p = textPath(font, text, 0, 0, size, tracking);
  const path = new opentype.Path(); // aproximación: usar bounding box de getPath sin tracking + tracking
  const bb = font.getPath(text, 0, 0, size).getBoundingBox();
  return { x1: bb.x1, w: (bb.x2 - bb.x1) + tracking * (text.length - 1) };
}

// Horizontal: escudo 97×120, «MARPI» y línea inferior del mismo ancho
const GAP = 20, TX = 97 + GAP;
const MAIN = 'MARPI', SUBT = 'REPRESENTACIONES · 2020, C.A.';
const mainSize = 62;
const mb = inkBox(f800, MAIN, mainSize, 0);
// Línea inferior: 0,25 del tamaño de «MARPI», espaciado 0,1 em (como en la maqueta aprobada)
const subSize = mainSize * 0.25, n = SUBT.length - 1;
const sb0 = inkBox(f600, SUBT, subSize, 0);
const tracking = subSize * 0.1;
const capMain = f800.tables.os2.sCapHeight / f800.unitsPerEm * mainSize;
const capSub = f600.tables.os2.sCapHeight / f600.unitsPerEm * subSize;
const between = 13, block = capMain + between + capSub, top = (120 - block) / 2;
const yMain = top + capMain, ySub = yMain + between + capSub;
const main = textPath(f800, MAIN, TX - mb.x1, yMain, mainSize);
const sub = textPath(f600, SUBT, TX - sb0.x1, ySub, subSize, tracking);
const W = Math.ceil(TX + Math.max(mb.w, sb0.w + tracking * n) + 2);
console.log({ subSize: subSize.toFixed(2), tracking: tracking.toFixed(2), W, capMain: capMain.toFixed(1) });

const svg = (vb, body, title = 'Representaciones Marpi 2020, C.A.') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
const horiz = (top, txt, subc) => svg(`0 0 ${W} 120`, `${shield(top)}<path fill="${txt}" d="${main.d}"/><path fill="${subc}" d="${sub.d}"/>`);
const circle = (ring = VERDE) => svg('0 0 240 240', `<circle cx="120" cy="120" r="112" fill="#FFFFFF" stroke="${ring}" stroke-width="10"/><g transform="translate(62 48) scale(1.2)">${shield(CARBON)}</g>`);

const files = {
  'marpi-escudo.svg': svg('0 0 97 120', shield(CARBON)),
  'marpi-escudo-negativo.svg': svg('0 0 97 120', shield('#FFFFFF')),
  'marpi-horizontal.svg': horiz(CARBON, CARBON, SUB),
  'marpi-horizontal-negativo.svg': horiz('#FFFFFF', '#FFFFFF', '#C9CCC5'),
  'marpi-circulo.svg': circle(),
  // Favicon: escudo centrado en un cuadrado, sin fondo
  'favicon.svg': svg('-12 0 121 120', shield(CARBON), 'Marpi'),
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(`${OUT}/${n}`, s);
console.log(Object.keys(files).join(' '));
