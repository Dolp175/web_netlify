import type { Faq } from './faqs';
import { businessProvider as provider, serviceHours } from './businessSchema';

export const tetuan = {
  title: 'Cerrajero Tetuán',
  description: 'Tu Cerrajero Local en Tetuán.',
  canonical: 'https://tucerrajerolocal.com/zonas/tetuan',
} as const;

export const tetuanNeighborhoods = [
  'Bellas Vistas', 'Cuatro Caminos', 'Castillejos',
  'Almenara', 'Valdeacederas', 'Berruguete',
] as const;

export const tetuanServices = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: '¿La puerta se ha cerrado con las llaves dentro o has perdido la llave? Puedes llamarnos para solicitar una apertura. Revisamos cómo ha quedado la puerta y el estado de la cerradura antes de intervenir, también si el problema es que el mecanismo se ha bloqueado.',
    label: 'Consultar la apertura', href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Sustituimos cerraduras dañadas o desgastadas y bombillos cuando necesitas cambiar las llaves. Si buscas una cerradura de mayor seguridad, revisamos qué opciones admite la puerta y qué elementos conviene conservar. Te explicamos la propuesta antes de realizar el cambio.',
    label: 'Ver opciones para cambiar la cerradura', href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Si cuesta girar la llave, notas holgura o la puerta no cierra correctamente, podemos revisar el mecanismo. El objetivo es localizar el fallo y recuperar su funcionamiento cuando sea posible. Una avería no implica necesariamente sustituir toda la cerradura.',
    label: 'Consultar una reparación', href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'key', title: 'Amaestramiento de bombillos',
    description: 'Una comunidad o una oficina puede necesitar que algunas llaves abran varias puertas y otras solo una. Organizamos las llaves tras comprobar los bombillos y acordar qué debe abrir cada una. También puede resultar útil en una vivienda con varios accesos.',
    label: 'Conocer el amaestramiento', href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Cerraduras inteligentes',
    description: 'Si quieres abrir con el móvil o con un código, te orientamos sobre los sistemas que ofrecen esas funciones. La elección depende de la puerta, la cerradura actual y el modelo. Antes de instalarlo, te explicamos cómo se utiliza, cómo se alimenta y qué conexión puede necesitar.',
    label: 'Valorar una cerradura inteligente', href: '/servicios/cerraduras_inteligentes',
  },
] as const;

export const tetuanProperties = [
  {
    icon: 'building', title: 'Portales y comunidades de propietarios',
    description: 'Una cerradura de portal que falla afecta a todos los vecinos. Atendemos estas averías, los cambios de bombillo y las cerraduras de accesos comunes, garajes y trasteros. Si lo gestiona una administración de fincas, podemos coordinarnos con el presidente, conserje o persona que nos indique para organizar el trabajo.',
    links: [{ label: 'Cerrajería para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales y oficinas',
    description: 'Reparamos y cambiamos cerraduras de puertas de entrada e interiores. En un cambio de personal o al reorganizar una oficina, también puedes necesitar nuevas llaves o limitar el acceso a determinados despachos. Podemos estudiar un amaestramiento según las puertas que deba abrir cada persona.',
    links: [{ label: 'Organizar las llaves del negocio', href: '/servicios/amaestramiento_de_bombillos' }],
  },
] as const;

export const tetuanNearby = [
  { label: 'Fuencarral-El Pardo', href: '/zonas/fuencarral' },
  { label: 'Chamartín', href: '/zonas/chamartin' },
  { label: 'Chamberí', href: '/zonas/chamberi' },
  { label: 'Moncloa-Aravaca', href: '/zonas/moncloa' },
] as const;

// El legacy no incluía FAQ. Respuestas basadas en trabajos ya documentados.
export const tetuanFaqs: readonly Faq[] = [
  {
    question: '¿Puedo consultar una mejora aunque la cerradura todavía funcione?',
    answerHtml: '<p>Sí. Puedes consultarnos si quieres cambiar las llaves, añadir un cerrojo o instalar una cerradura de mayor seguridad. Revisamos lo que tiene la puerta para explicarte qué cambios son posibles. No hace falta esperar a que aparezca una avería.</p>',
  },
  {
    question: '¿Podéis revisar el portal y la puerta de una vivienda?',
    answerHtml: '<p>Sí, atendemos tanto puertas comunitarias como particulares. Al solicitar el trabajo, indica qué puertas necesitan atención y quién será la persona de contacto en la finca. Si hay una administración de fincas, puede <a href="/servicios/cerrajero_administradores_de_fincas">pasarnos el aviso y el contacto de la comunidad</a> para coordinar la intervención.</p>',
  },
  {
    question: '¿Cómo consulto un trabajo que quiero hacer más adelante?',
    answerHtml: '<p>Puedes <a href="/presupuesto/contacto">pedir presupuesto sin compromiso</a> para un cambio de cerradura o una instalación. Explícanos qué puerta quieres mejorar y qué necesitas: nuevas llaves, otro tipo de cierre o una forma distinta de abrir. Con esa información podemos orientarte sobre el trabajo.</p>',
  },
];

// Se conserva el proveedor legacy, pero esta página no publica dirección exacta.
// La ubicación en el distrito está confirmada por el usuario; no implica tienda.
const district = {
  '@type': 'AdministrativeArea', '@id': `${tetuan.canonical}#distrito`,
  name: 'Distrito de Tetuán, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: tetuanNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const tetuanSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${tetuan.canonical}#servicio`,
      name: 'Cerrajería en Tetuán',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras',
      description: 'Cerrajero con base en Tetuán. Aperturas, reparación, cambio e instalación de cerraduras para viviendas, comunidades y negocios de los seis barrios del distrito.',
      url: tetuan.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${tetuan.canonical}#pagina`,
      name: tetuan.title, description: tetuan.description,
      url: tetuan.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${tetuan.canonical}#servicio` },
      breadcrumb: { '@id': `${tetuan.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${tetuan.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Tetuán', item: tetuan.canonical },
      ],
    },
  ],
};
