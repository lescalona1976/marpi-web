/**
 * Datos de la empresa y del catálogo. Una sola fuente para todo el sitio.
 *
 * Regla del proyecto: nada inventado. Lo que no está confirmado por Luis u Oscar
 * se marca con la clase `.pendiente` (ámbar) hasta confirmarlo.
 * Fuentes: docs/investigacion.md (presentación 2020 + Luis, 2026-12-04).
 */
import type { ImageMetadata } from 'astro';
import conductors from '../assets/photos/conductors.jpg';
import copperCables from '../assets/photos/copper-cables.jpg';
import transformer from '../assets/photos/transformer.jpg';
import breakerPanel from '../assets/photos/breaker-panel.jpg';
import ledFloodlights from '../assets/photos/led-floodlights.jpg';
import ledBulbs from '../assets/photos/led-bulbs.jpg';
import tools from '../assets/photos/tools.jpg';
import acCondenser from '../assets/photos/ac-condenser.jpg';
import safetyWorkers from '../assets/photos/safety-workers.jpg';
import cableDrum from '../assets/photos/cable-drum.jpg';

export const SITE = {
  name: 'Representaciones Marpi 2020, C.A.',
  shortName: 'Marpi',
  url: 'https://representacionesmarpi.com',
  rif: 'J-40875161-5',
  email: 'representacionesmarpi@gmail.com',
  whatsapp: {
    display: '+58 412 719 2580',
    number: '584127192580',
    greeting: 'Hola, quisiera solicitar una cotización.',
  },
  phones: [
    { display: '0412-719 25 80', tel: '+584127192580' },
    { display: '0414-719 25 80', tel: '+584147192580' },
  ],
  address: {
    // Luis, 2026-12-04: sin «casa n.º 49» ni «sector» en el sitio (se ve feo).
    street: 'Av. José Félix Rivas',
    locality: 'Caracas',
    region: 'Miranda',
    postalCode: '1073',
    country: 'Venezuela',
    countryCode: 'VE',
  },
  // Confirmado por Luis el 2026-12-04.
  hours: { days: 'Lunes a viernes', open: '8:00 a. m.', close: '6:00 p. m.', openingHours: 'Mo-Fr 08:00-18:00' },
  // Confirmado por Luis el 2026-12-04.
  delivery: 'Entrega en sitio o retiro en nuestro almacén',
  tagline: 'Excelencia en servicios',
} as const;

/**
 * Clientes y marcas. Luis, 2026-12-04: se pueden nombrar y mostrar con logo.
 * Logos: Siemens, Philips y Coca-Cola de Wikimedia Commons; Ekabel de ekabel.net.
 * Cabel y Maresa no tienen sitio ni logo público: van en texto.
 */
/** `square`: logo casi cuadrado con texto debajo; necesita más alto para leerse. */
export interface Mark { name: string; logo?: string; note?: string; square?: boolean }
/** Una sola franja, sin separar clientes de marcas o proveedores (Luis, 2026-12-04). */
export const PARTNERS: Mark[] = [
  { name: 'Coca-Cola', logo: '/logos/coca-cola.svg' },
  { name: 'Siemens', logo: '/logos/siemens.svg' },
  { name: 'Philips', logo: '/logos/philips.svg' },
  { name: 'Ekabel', logo: '/logos/ekabel.svg' },
  { name: 'Cabel', note: 'Interamericana de Cables Venezuela' },
  { name: 'Maresa' },
  // Luis, 2026-12-05. Logo sacado de una nota de entrega de C&V (docs/*.pdf, fuera del repo).
  { name: 'C&V Inversiones Múltiples 12-34', logo: '/logos/cv-inversiones-multiples.png', square: true },
];

export const waLink = (text: string = SITE.whatsapp.greeting) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject = 'Solicitud de cotización') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export interface ProductLine {
  slug: string;
  name: string;
  short: string;
  intro: string;
  items: string[];
  /** Qué debe incluir el cliente en su solicitud de cotización */
  quoteHints: string[];
  photo: ImageMetadata;
  photoAlt: string;
  photo2?: ImageMetadata;
  photo2Alt?: string;
}

/**
 * Líneas principales (decisión de Luis, 2026-12-04). Contenido tomado de la
 * presentación de 2020 y de lo que dijo Luis; nada de calibres, potencias ni
 * marcas hasta que Oscar los confirme.
 */
export const MAIN_LINES: ProductLine[] = [
  {
    slug: 'cables-y-conductores',
    name: 'Cables y conductores',
    short: 'Control, fuerza e instrumentación; voz y datos; con armadura.',
    intro:
      'Nuestra línea principal. Suministramos cables y conductores eléctricos para instalaciones industriales, comerciales y obras, por bobina o por metro según el pedido.',
    items: [
      'Cables de control, fuerza e instrumentación',
      'Cables de voz y datos',
      'Cables con armadura',
      'Conductores y alambres',
      'Conectores para cables y accesorios eléctricos',
    ],
    quoteHints: ['Tipo de cable y calibre', 'Número de conductores y tensión', 'Metros o bobinas', 'Lugar de entrega'],
    photo: conductors,
    photoAlt: 'Corte de un cable eléctrico con tres conductores de cobre aislados',
    photo2: copperCables,
    photo2Alt: 'Cables de cobre de gran sección apilados',
  },
  {
    slug: 'transformadores',
    name: 'Transformadores',
    short: 'Para comercio, obras e industria.',
    intro:
      'Suministro de transformadores para empresas, obras e industria. Díganos qué necesita y le preparamos la cotización.',
    items: ['Transformadores para instalaciones comerciales e industriales'],
    quoteHints: ['Potencia (kVA)', 'Tensiones de entrada y salida', 'Monofásico o trifásico', 'Lugar de entrega'],
    photo: transformer,
    photoAlt: 'Transformador eléctrico instalado dentro de un cercado',
  },
  {
    slug: 'tableros-y-protecciones',
    name: 'Tableros y protecciones',
    short: 'Tableros, cajas de breakers, breakers e interruptores.',
    intro:
      'Tableros y protecciones eléctricas para armar o ampliar una instalación: desde la caja de breakers hasta los accesorios.',
    items: ['Tableros y cajas de breakers', 'Breakers e interruptores', 'Accesorios eléctricos diversos'],
    quoteHints: ['Tipo de tablero o breaker', 'Amperaje y número de polos', 'Cantidad', 'Lugar de entrega'],
    photo: breakerPanel,
    photoAlt: 'Tablero eléctrico abierto con sus breakers',
  },
  {
    slug: 'iluminacion',
    name: 'Iluminación',
    short: 'Luminarias de varios usos, reflectores y bombillos LED.',
    intro:
      'Luminarias para naves, oficinas, comercios y exteriores, con opciones LED para bajar el consumo.',
    items: ['Luminarias de varios usos', 'Reflectores LED', 'Bombillos LED'],
    quoteHints: ['Tipo de luminaria o bombillo', 'Potencia y color de luz', 'Cantidad', 'Lugar de entrega'],
    photo: ledFloodlights,
    photoAlt: 'Dos reflectores LED montados en un poste',
    photo2: ledBulbs,
    photo2Alt: 'Varios bombillos LED de distintos tipos',
  },
];

/** Líneas complementarias: una sola página, «Otros suministros». */
export const OTHER_LINES = [
  {
    name: 'Materiales de construcción',
    desc: 'Suministro complementario para obra y mantenimiento de instalaciones.',
    photo: cableDrum,
    photoAlt: 'Bobina de cable en una obra',
  },
  {
    name: 'Repuestos de aire acondicionado',
    desc: 'Repuestos e insumos para equipos de climatización. Vendemos repuestos; no hacemos instalación ni mantenimiento.',
    photo: acCondenser,
    photoAlt: 'Unidad condensadora de aire acondicionado',
  },
  {
    name: 'Seguridad industrial',
    desc: 'Materiales y equipos de seguridad y salud laboral.',
    photo: safetyWorkers,
    photoAlt: 'Trabajadores con casco y chaleco de seguridad',
  },
  {
    name: 'Herramientas',
    desc: 'Herramientas para la instalación y el mantenimiento.',
    photo: tools,
    photoAlt: 'Herramientas ordenadas en la pared de un taller',
  },
];

/**
 * Google Analytics 4 (Luis, 2026-12-12). Propiedad «Representaciones Marpi» en la cuenta de Luis,
 * flujo web 16535851351. El ID es público por diseño: viaja en el HTML.
 */
export const GA_ID = 'G-03WV4NH8NJ';

export const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/productos', label: 'Productos' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];
