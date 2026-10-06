import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Metadatos y URL conservados literalmente del legacy de Moratalaz.
export const moratalaz = {
  title: 'Cerrajero Moratalaz',
  description: 'Tu Cerrajero Local en Moratalaz.',
  canonical: 'https://tucerrajerolocal.com/zonas/moratalaz',
} as const;

export const moratalazNeighborhoods = [
  'Pavones', 'Horcajo', 'Marroquina', 'Media Legua', 'Fontarrón', 'Vinateros',
] as const;

export const moratalazNeeds = [
  {
    icon: 'door', title: 'Una puerta cerrada y las llaves dentro',
    description: 'Si no puedes entrar en casa o en el local, puedes solicitar una apertura. El estado de la puerta y la cerradura nos ayuda a valorar la intervención: si se cerró de golpe, tiene vueltas de llave o se ha bloqueado.',
    label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'El cierre se atasca o no responde bien',
    description: 'Una llave que cuesta girar o una puerta que no termina de cerrar necesita una revisión. Localizamos el fallo antes de proponer la reparación; que la cerradura se atasque no significa por sí solo que haya que cambiarla entera.',
    label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Has perdido las llaves o quieres cambiarlas',
    description: 'Puedes consultar el cambio de bombillo o cerradura tras perder las llaves, al mudarte o por desgaste. Revisamos las piezas que ya tiene la puerta para explicar qué conviene sustituir y qué se puede conservar.',
    label: 'Cambio de cerraduras y bombillos', href: '/servicios/cambio_de_cerradura',
  },
] as const;

export const moratalazProperties = [
  {
    icon: 'door', title: 'La cerradura de tu vivienda',
    description: 'Atendemos puertas de entrada, bombillos, cerraduras y cerrojos. Si lo que buscas es mejorar el cierre, podemos orientarte sobre las opciones que encajen con la puerta. Puedes consultarnos aunque todavía no sepas qué cerradura elegir.',
  },
  {
    icon: 'lock', title: 'La entrada y las puertas de tu negocio',
    description: 'Trabajamos en cerraduras de locales y oficinas, tanto en la entrada como en puertas interiores. Si hay cambios de personal o necesitas reorganizar los accesos, te orientamos sobre qué cerraduras o bombillos conviene cambiar y cuáles se pueden conservar.',
  },
] as const;

export const moratalazNearby: CoverageGroup = {
  id: 'distritos-cercanos', title: 'Servicio en los distritos vecinos',
  description: 'También atendemos en los cuatro distritos que limitan con Moratalaz.',
  featured: [
    { label: 'Ciudad Lineal', href: '/zonas/ciudad_lineal' },
    { label: 'Vicálvaro', href: '/zonas/vicalvaro' },
    { label: 'Puente de Vallecas', href: '/zonas/puente_vallecas' },
    { label: 'Retiro', href: '/zonas/retiro' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Se desarrolla información de apertura, cambio y
// amaestramiento ya documentada en las páginas de servicio del proyecto.
export const moratalazFaqs: readonly Faq[] = [
  {
    question: '¿Podéis abrir si me he dejado una llave puesta por dentro?',
    answerHtml: '<p>Podemos valorar la apertura. Al llamar, explica que hay una llave por dentro y si la puerta se ha cerrado de golpe o tiene vueltas echadas. La solución depende del bombillo y del estado de la puerta; no todas las cerraduras se abren de la misma manera.</p><p>Consulta nuestro servicio de <a href="/servicios/apertura_de_puerta">apertura de puertas</a> para conocer qué se tiene en cuenta.</p>',
  },
  {
    question: '¿Se pueden conservar las llaves de los vecinos al reparar el portal?',
    answerHtml: '<p>Depende de qué elemento se repare o sustituya. Una reparación no siempre requiere cambiar el bombillo. Si hay que sustituirlo, es necesario comprobar si las llaves actuales pueden seguir utilizándose, especialmente cuando forma parte de un amaestramiento.</p>',
  },
  {
    question: '¿Puedo mejorar la cerradura aunque todavía funcione?',
    answerHtml: '<p>Sí. Puedes consultar un cambio de bombillo, una cerradura nueva o un cerrojo adicional aunque no haya una avería. Te orientamos según la puerta y lo que quieras mejorar, y te explicamos el presupuesto antes de realizar el trabajo.</p><p>Puedes <a href="/presupuesto/contacto">consultar las opciones para tu puerta</a> sin compromiso.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${moratalaz.canonical}#distrito`,
  name: 'Distrito de Moratalaz, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: moratalazNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const moratalazSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // La dirección original del negocio no representa una oficina en Moratalaz.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${moratalaz.canonical}#servicio`,
      name: 'Cerrajería en Moratalaz',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras',
      description: 'Aperturas urgentes, reparación y cambio de cerraduras para viviendas, comunidades y negocios en los seis barrios de Moratalaz. Asesoramiento sobre llaves y nuevas instalaciones.',
      url: moratalaz.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${moratalaz.canonical}#pagina`,
      name: moratalaz.title, description: moratalaz.description,
      url: moratalaz.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${moratalaz.canonical}#servicio` },
      breadcrumb: { '@id': `${moratalaz.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${moratalaz.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Moratalaz', item: moratalaz.canonical },
      ],
    },
  ],
};
