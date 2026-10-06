import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Slug y metadatos históricos: el distrito conserva la ruta /zonas/moncloa.
export const moncloa = {
  title: 'Cerrajero Moncloa y Aravaca',
  description: 'Tu Cerrajero Local en Moncloa y Aravaca.',
  canonical: 'https://tucerrajerolocal.com/zonas/moncloa',
} as const;

export const moncloaNeighborhoods = [
  'Casa de Campo', 'Argüelles', 'Ciudad Universitaria', 'Valdezarza',
  'Valdemarín', 'El Plantío', 'Aravaca',
] as const;

export const moncloaRepairs: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Si la puerta se ha cerrado y las llaves están dentro, o no puedes abrir porque la cerradura se ha bloqueado, podemos ayudarte. La forma de abrirla depende de la puerta, la cerradura y de cómo haya quedado el cierre.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Para una llave que gira con dificultad, una cerradura que se atasca o una puerta que no termina de cerrar. Comprobamos el estado de la cerradura y de sus piezas para localizar el fallo y ver cómo repararlo.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Puedes necesitar un cambio tras perder las llaves, al mudarte a una vivienda o por desgaste de la cerradura. Comprobamos si basta con sustituir el bombillo o si también hay que cambiar otras piezas del mecanismo.',
    href: '/servicios/cambio_de_cerradura',
  },
];

export const moncloaProperties = [
  {
    icon: 'door', title: 'La puerta de tu vivienda',
    description: 'Trabajamos con puertas de entrada, cerraduras, bombillos y cerrojos. Para mejorar el cierre, revisamos lo que ya está instalado: cambiar las llaves y añadir un cerrojo son trabajos distintos. Cuéntanos si buscas resolver una avería o mejorar el cierre para poder orientarte.',
    links: [{ label: 'Opciones para cambiar el cierre', href: '/servicios/cambio_de_cerradura' }],
  },
  {
    icon: 'building', title: 'Portales y accesos comunitarios',
    description: 'Atendemos cerraduras y bombillos de portales, puertas comunitarias y accesos a garajes o trasteros. Si lo gestiona una administración, puede facilitarnos el contacto del presidente, conserje o persona que nos vaya a atender. Así podemos coordinar con ella la intervención sin que el administrador tenga que estar presente.',
    links: [{ label: 'Administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales, oficinas y despachos',
    description: 'Apertura, reparación y sustitución de cerraduras en la entrada del negocio y en puertas interiores. Si varias personas utilizan distintos despachos o zonas de trabajo, también podemos estudiar un sistema en el que cada llave abra solo las puertas necesarias.',
    links: [{ label: 'Reparación del mecanismo', href: '/servicios/reparacion_de_cerraduras' }, { label: 'Organización de llaves', href: '/servicios/amaestramiento_de_bombillos' }],
  },
] as const;

export const moncloaAccessOptions: readonly Service[] = [
  {
    icon: 'key', title: 'Un plan de llaves para varias puertas',
    description: 'El amaestramiento permite definir qué puertas abre cada llave: accesos comunes, zonas privadas o grupos de despachos. Antes de preparar el sistema hay que comprobar los bombillos y quién necesita abrir cada puerta. Así, cada persona tiene acceso a las zonas que le corresponden.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Valorar una cerradura inteligente',
    description: 'Puede ser una opción si quieres cambiar la forma de entrar en una vivienda u oficina. Para elegirla, comprobamos la puerta y la cerradura que ya tienes, y quién necesita entrar. Las formas de apertura y las opciones para gestionar el acceso dependen del modelo y de su compatibilidad.',
    href: '/servicios/cerraduras_inteligentes',
  },
];

export const moncloaNearby: CoverageGroup = {
  id: 'distritos-cercanos', title: 'Otros distritos donde trabajamos',
  description: 'También prestamos servicio en los distritos colindantes con Moncloa-Aravaca.',
  featured: [
    { label: 'Fuencarral-El Pardo', href: '/zonas/fuencarral' },
    { label: 'Tetuán', href: '/zonas/tetuan' },
    { label: 'Chamberí', href: '/zonas/chamberi' },
    { label: 'Centro', href: '/zonas/centro' },
    { label: 'Latina', href: '/zonas/latina' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Respuestas basadas en su cobertura y los servicios del proyecto.
export const moncloaFaqs: readonly Faq[] = [
  {
    question: '¿Os desplazáis también a Aravaca y El Plantío?',
    answerHtml: '<p>Sí, atendemos avisos en ambos barrios. Puedes llamarnos por una puerta bloqueada o para cambiar una cerradura, y también consultarnos si quieres instalar un nuevo sistema de acceso.</p><p>Si estás preparando un trabajo, puedes <a href="/presupuesto/contacto">consultar la instalación y pedir presupuesto</a> antes de contratarla.</p>',
  },
  {
    question: '¿Cambiar las llaves implica sustituir toda la cerradura?',
    answerHtml: '<p>No necesariamente. Si el mecanismo funciona y permite sustituir el bombillo, esa puede ser una opción para renovar las llaves. Cuando hay daños, desgaste u otras necesidades de seguridad, conviene revisar más elementos. La <a href="/servicios/cambio_de_cerradura">propuesta de cambio</a> se ajusta a la puerta y al cierre que ya tienes.</p>',
  },
  {
    question: '¿Puedo instalar una cerradura inteligente en la puerta que ya tengo?',
    answerHtml: '<p>Hay que comprobar el tipo de puerta, la cerradura existente y el sistema que se quiere instalar. No todos los modelos sirven para todas las puertas. Podemos valorar qué piezas se pueden conservar y qué habría que adaptar.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${moncloa.canonical}#distrito`,
  name: 'Distrito de Moncloa-Aravaca, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: moncloaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const moncloaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Conserva los datos completos del negocio legacy, sin crear una sede en el distrito.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${moncloa.canonical}#servicio`,
      name: 'Cerrajería en Moncloa y Aravaca',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras',
      description: 'Cerrajería para viviendas, comunidades y negocios en los siete barrios de Moncloa-Aravaca. Aperturas, reparación, cambio de cerraduras y soluciones para organizar los accesos.',
      url: moncloa.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${moncloa.canonical}#pagina`,
      name: moncloa.title, description: moncloa.description,
      url: moncloa.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${moncloa.canonical}#servicio` },
      breadcrumb: { '@id': `${moncloa.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${moncloa.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Moncloa-Aravaca', item: moncloa.canonical },
      ],
    },
  ],
};
