import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

export const usera = {
  title: 'Cerrajero Usera',
  description: 'Tu Cerrajero Local en Usera.',
  canonical: 'https://tucerrajerolocal.com/zonas/usera',
} as const;

export const useraNeighborhoods = [
  'Orcasitas', 'Orcasur', 'San Fermín', 'Almendrales',
  'Moscardó', 'Zofío', 'Pradolongo',
] as const;

// El legacy destacaba la reparación urgente, las instalaciones y el asesoramiento.
export const useraRepairs: readonly Service[] = [
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Revisamos cerraduras que se atascan, llaves que giran con dificultad y mecanismos que no cierran bien. Comprobamos el mecanismo para localizar el problema y explicarte si puede repararse o si conviene sustituir algún elemento.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Si las llaves se han quedado dentro, las has perdido o la cerradura se ha bloqueado, podemos ayudarte a recuperar el acceso. Comprobamos cómo ha quedado la puerta y el estado de la cerradura para valorar la apertura.',
    href: '/servicios/apertura_de_puerta',
  },
];

export const useraInstallations = [
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Cambiamos bombillos tras una pérdida de llaves y sustituimos cerraduras desgastadas o dañadas. También puedes consultarnos si quieres mejorar el cierre de la puerta o añadir un cerrojo. Te indicamos qué elementos pueden mantenerse y cuáles conviene sustituir.',
    label: 'Consultar el cambio de cerradura', href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'key', title: 'Amaestramiento de bombillos',
    description: 'Para abrir varias puertas con una llave o repartir accesos entre distintas personas. Antes de preparar el sistema, comprobamos los bombillos y qué puertas necesita abrir cada persona. Puede ser útil en una comunidad, un negocio o una vivienda con varios accesos.',
    label: 'Ver cómo se organizan las llaves', href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Cerraduras inteligentes',
    description: 'Si buscas otra forma de abrir, como el móvil o un código, te ayudamos a valorar una cerradura inteligente. Revisamos su compatibilidad con la puerta y te explicamos las funciones del modelo, su alimentación y la conexión que pueda necesitar.',
    label: 'Consultar una instalación inteligente', href: '/servicios/cerraduras_inteligentes',
  },
] as const;

export const useraProperties = [
  {
    icon: 'building', title: 'Portales y accesos comunes',
    description: 'Reparamos cerraduras de portales y cambiamos bombillos en puertas comunitarias, garajes y trasteros. El administrador de fincas puede pasarnos el aviso y el contacto de una persona de la comunidad. Nos coordinamos con ella para organizar el trabajo y atender la incidencia.',
    links: [{ label: 'Servicio para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales y oficinas',
    description: 'Trabajamos en las cerraduras de la entrada y de las puertas interiores del negocio. Puedes solicitar una reparación si el cierre falla o un cambio de llaves cuando lo necesites. Si varias personas usan distintos despachos, también podemos estudiar cómo organizar sus accesos.',
    links: [{ label: 'Consultar el trabajo para tu negocio', href: '/presupuesto/contacto' }],
  },
] as const;

export const useraNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'Distritos junto a Usera',
  description: 'También atendemos avisos en estas zonas colindantes.',
  featured: [
    { label: 'Arganzuela', href: '/zonas/arganzuela' },
    { label: 'Puente de Vallecas', href: '/zonas/puente_vallecas' },
    { label: 'Villaverde', href: '/zonas/villaverde' },
    { label: 'Carabanchel', href: '/zonas/carabanchel' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// No había FAQ en el legacy. Se desarrolla su enfoque de reparación y asesoramiento.
export const useraFaqs: readonly Faq[] = [
  {
    question: '¿Puedo consultar una avería que solo ocurre a veces?',
    answerHtml: '<p>Sí. Si la llave se atasca de vez en cuando o notas que la cerradura funciona de forma irregular, puedes pedir una revisión. Explica cuándo ocurre y si el fallo aparece al abrir, al cerrar o en ambos casos. Esa información ayuda a localizar el problema, aunque todavía puedas utilizar la puerta.</p>',
  },
  {
    question: '¿Podéis orientarme antes de elegir una cerradura nueva?',
    answerHtml: '<p>Sí. Revisamos el tipo de puerta, la cerradura que tiene y qué quieres cambiar: las llaves, el cierre o la forma de abrir. A partir de ahí te explicamos las opciones que encajan. No tienes que elegir un modelo de antemano; puedes <a href="/presupuesto/contacto">consultar la instalación y pedir presupuesto sin compromiso</a>.</p>',
  },
];

// Se mantienen los datos comerciales sin volver a publicar el domicilio exacto,
// siguiendo la indicación del propietario. No se crea una sede en Usera.
const district = {
  '@type': 'AdministrativeArea', '@id': `${usera.canonical}#distrito`,
  name: 'Distrito de Usera, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: useraNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const useraSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${usera.canonical}#servicio`,
      name: 'Cerrajería en Usera',
      serviceType: 'Reparación de cerraduras, apertura de puertas y cambio de cerraduras',
      description: 'Atención a averías e instalación de cerraduras en viviendas, comunidades y negocios de los siete barrios de Usera. Asesoramiento sobre cerraduras y organización de accesos.',
      url: usera.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${usera.canonical}#pagina`,
      name: usera.title, description: usera.description,
      url: usera.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${usera.canonical}#servicio` },
      breadcrumb: { '@id': `${usera.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${usera.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Usera', item: usera.canonical },
      ],
    },
  ],
};
