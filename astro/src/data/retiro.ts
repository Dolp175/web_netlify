import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// URL y metadatos conservados literalmente del legacy de Retiro.
export const retiro = {
  title: 'Cerrajero Retiro',
  description: 'Tu Cerrajero Local en Retiro.',
  canonical: 'https://tucerrajerolocal.com/zonas/retiro',
} as const;

export const retiroNeighborhoods = [
  'Pacífico', 'Adelfas', 'Estrella', 'Ibiza', 'Los Jerónimos', 'Niño Jesús',
] as const;

export const retiroServices: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Si las llaves se han quedado dentro, las has perdido o la cerradura se ha bloqueado, puedes solicitar una apertura de la puerta de tu vivienda o local. Comprobamos cómo está cerrada y si hay algún fallo en el mecanismo.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Una llave que cuesta girar, un cierre con holgura o una puerta que no cierra bien son motivos para consultar. Revisamos el mecanismo y te explicamos qué podemos reparar y si hace falta sustituir alguna pieza.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Si no sabes quién conserva copias de tus llaves, puedes pedir un cambio de bombillo. También sustituimos cerraduras dañadas y valoramos opciones para mejorar el cierre de la puerta, revisando qué elementos pueden mantenerse y cuáles conviene sustituir.',
    href: '/servicios/cambio_de_cerradura',
  },
];

export const retiroSmartChecks = [
  {
    title: 'La puerta que ya tienes',
    description: 'Comprobamos el bombillo, la cerradura y las adaptaciones que pueda requerir el modelo elegido.',
  },
  {
    title: 'Cómo quieres abrir',
    description: 'Móvil, código u otras opciones: concretamos qué ofrece el sistema y qué necesitas para utilizarlo.',
  },
  {
    title: 'Quién necesita entrar',
    description: 'Ten en cuenta a las personas que van a usar la puerta y si necesitan entrar habitualmente o solo de forma puntual.',
  },
] as const;

export const retiroSharedAccess = [
  {
    icon: 'building', title: 'Comunidades de propietarios',
    description: 'Atendemos cerraduras y bombillos de portales, puertas comunitarias y accesos a garajes y trasteros. Si una administración de fincas nos pasa el aviso, puede indicar quién nos recibirá para que coordinemos el trabajo directamente con esa persona.',
    links: [{ label: 'Servicio para administradores', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales y oficinas',
    description: 'Trabajamos en las cerraduras de la entrada y en puertas interiores. Si cada persona necesita acceder a zonas diferentes, podemos estudiar un amaestramiento que determine qué puertas abre cada llave. Su instalación depende de los bombillos y de los accesos que se quieran combinar.',
    links: [{ label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' }],
  },
] as const;

export const retiroNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'Servicio en distritos próximos',
  description: 'Si la dirección está fuera de Retiro, consulta también las zonas colindantes.',
  featured: [
    { label: 'Salamanca', href: '/zonas/salamanca' },
    { label: 'Centro', href: '/zonas/centro' },
    { label: 'Arganzuela', href: '/zonas/arganzuela' },
    { label: 'Puente de Vallecas', href: '/zonas/puente_vallecas' },
    { label: 'Moratalaz', href: '/zonas/moratalaz' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// No existía FAQ en el legacy. Estas dudas desarrollan su servicio de cerraduras
// inteligentes con información ya documentada en smartLockGuide.ts.
export const retiroFaqs: readonly Faq[] = [
  {
    question: '¿Abrir con el móvil significa que puedo abrir a distancia?',
    answerHtml: '<p>No necesariamente. Algunas cerraduras permiten abrir con el móvil cuando estás cerca de la puerta. La apertura desde otro lugar depende del modelo, la conexión y la configuración. Antes de elegir una <a href="/servicios/cerraduras_inteligentes">cerradura inteligente</a>, conviene confirmar qué funciones ofrece y qué necesita para utilizarlas.</p>',
  },
  {
    question: '¿Qué debo tener en cuenta si funciona con pilas o batería?',
    answerHtml: '<p>Conviene saber cómo se alimenta la cerradura, qué mantenimiento necesita y si ofrece otra forma de apertura cuando se agota la batería. Estas opciones dependen del modelo y de la cerradura instalada; te las explicamos antes de instalarla.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${retiro.canonical}#distrito`,
  name: 'Distrito de Retiro, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: retiroNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const retiroSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Conserva los datos originales del negocio, sin atribuirle una sede en Retiro.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${retiro.canonical}#servicio`,
      name: 'Cerrajería en Retiro',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras e instalación de cerraduras inteligentes',
      description: 'Cerrajería para viviendas, comunidades, locales y oficinas en los seis barrios de Retiro. Aperturas, reparación, cambio de cerraduras e instalaciones planificadas.',
      url: retiro.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${retiro.canonical}#pagina`,
      name: retiro.title, description: retiro.description,
      url: retiro.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${retiro.canonical}#servicio` },
      breadcrumb: { '@id': `${retiro.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${retiro.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Retiro', item: retiro.canonical },
      ],
    },
  ],
};
