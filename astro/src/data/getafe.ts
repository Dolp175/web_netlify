import type { Faq } from './faqs';
import type { Service } from './services';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Metadata útil y URL exacta de municipios/getafe.html. No se conservan sus
// promesas de 30 minutos, ausencia de daños, precio bajo ni compatibilidad universal.
export const getafe = {
  title: 'Cerrajero Getafe',
  description: 'Cerrajero en Getafe, ofrecemos servicios de cerrajería, incluyendo apertura de puertas y cambio de cerraduras',
  canonical: 'https://tucerrajerolocal.com/municipios/getafe',
} as const;

export const getafeOpening: Service & { situations: readonly string[] } = {
  title: 'Apertura de puertas en Getafe', icon: 'door',
  description: 'Si te has quedado fuera de casa o del negocio, podemos ayudarte con la apertura. Revisamos el estado de la puerta y de la cerradura para valorar la intervención.',
  situations: ['Llaves olvidadas dentro o extraviadas', 'Llave rota en la cerradura', 'Cerradura bloqueada que impide entrar'],
  href: '/servicios/apertura_de_puerta',
};

export const getafeMainServices: readonly Service[] = [
  {
    title: 'Cambio de cerraduras y bombillos', icon: 'lock',
    description: 'Tras una mudanza o una pérdida de llaves, puedes cambiar el bombillo para que las llaves anteriores dejen de abrir. También sustituimos cerraduras dañadas y te orientamos si quieres mejorar el cierre de la puerta.',
    href: '/servicios/cambio_de_cerradura',
  },
  {
    title: 'Reparación de cerraduras', icon: 'tools',
    description: 'Una llave que gira con dificultad o una puerta que no cierra bien son motivos para revisar la cerradura. Localizamos el problema y te explicamos si es posible repararlo o si conviene sustituir algún elemento.',
    href: '/servicios/reparacion_de_cerraduras',
  },
];

// Nombres verificados el 30/09/2026. El Ayuntamiento utiliza estos once barrios
// en sus asambleas; no se presentan como una clasificación administrativa rígida.
// https://getafe.es/las-asambleas-de-barrio-vuelven-a-getafe-entre-febrero-y-marzo/
// https://getafe.es/tres-nuevas-instalaciones-deportivas-para-los-barrios-de-los-molinos-buenavista-y-perales-del-rio/
export const getafeAreas = [
  'Centro', 'Juan de la Cierva', 'La Alhóndiga', 'San Isidro', 'Las Margaritas',
  'Getafe Norte', 'Sector III', 'El Bercial', 'Los Molinos', 'Buenavista', 'Perales del Río',
] as const;

// Municipios limítrofes con rutas legacy existentes. Referencia territorial:
// https://www.comunidad.madrid/transparencia/sites/default/files/regulation/documents/22-020_anexos_xiii_y_xiv_censurado_reducido.pdf
export const getafeNearby = [
  { label: 'Leganés', href: '/municipios/leganes' },
  { label: 'Fuenlabrada', href: '/municipios/fuenlabrada' },
  { label: 'Pinto', href: '/municipios/pinto' },
] as const;

export const getafeAccessOptions: readonly Service[] = [
  {
    title: 'Una llave para varios accesos', icon: 'key',
    description: 'El amaestramiento permite organizar qué puertas abre cada llave. Puede servir para una vivienda con varios accesos o para distribuir los permisos en una comunidad u oficina. La configuración depende de los bombillos y de las puertas que quieras incluir.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    title: 'Gestionar accesos sin repartir llaves físicas', icon: 'smart-lock',
    description: 'Si te interesa gestionar accesos desde el móvil o mediante códigos, podemos valorar una cerradura inteligente. Antes de instalarla hay que comprobar su compatibilidad con la puerta y las funciones del modelo elegido.',
    href: '/servicios/cerraduras_inteligentes',
  },
];

export const getafeSteps = [
  { title: 'Hablamos de lo que necesitas', content: 'Puedes consultarnos por una puerta que no abre, una avería o un trabajo que quieras programar. No necesitas conocer el modelo de la cerradura.' },
  { title: 'Revisamos y te damos una propuesta', content: 'Comprobamos la puerta y el mecanismo para concretar el trabajo. Te explicamos la solución y el presupuesto.' },
  { title: 'Si aceptas la propuesta, realizamos el trabajo', content: 'Llevamos a cabo la apertura, reparación o instalación acordada. Si tienes dudas sobre el uso del nuevo cierre, puedes preguntarnos.' },
] as const;

// No había FAQ en el legacy. Estas respuestas desarrollan sus aperturas y
// contacto fuera de horario, y las instalaciones ya documentadas en Astro.
export const getafeFaqs: readonly Faq[] = [
  {
    question: '¿Una apertura obliga a cambiar la cerradura?',
    answerHtml: '<p>No necesariamente. Depende de por qué no se podía abrir la puerta y del estado de la cerradura. Si hay una avería, puede hacer falta una reparación o un cambio. Si has perdido las llaves, conviene valorar la sustitución del bombillo para que las anteriores dejen de abrir.</p>',
  },
  {
    question: '¿Podéis revisar una puerta interior de un local?',
    answerHtml: '<p>Sí. Además de puertas de entrada, trabajamos con cerraduras de accesos interiores de locales y oficinas. Puedes consultarnos por una avería o un cambio de llaves si se han reorganizado las zonas de trabajo. Revisamos el mecanismo para comprobar si se puede <a href="/servicios/reparacion_de_cerraduras">reparar la cerradura</a>.</p>',
  },
  {
    question: '¿Cómo puedo dejar una consulta fuera del horario de atención?',
    answerHtml: '<p>Puedes escribirnos mediante el <a href="/presupuesto/contacto">formulario de contacto</a>. La atención telefónica es todos los días de 7:00 a 24:00. Si se trata de un cambio o una instalación que estás preparando, puedes explicar qué necesitas en el mensaje.</p>',
  },
];

// La cobertura pertenece al servicio; no hay un establecimiento en Getafe.
const municipality = {
  '@type': 'City', '@id': `${getafe.canonical}#municipio`, name: 'Getafe',
  containedInPlace: { '@type': 'AdministrativeArea', name: 'Comunidad de Madrid' },
  containsPlace: getafeAreas.map(name => ({ '@type': 'Place', name })),
};

export const getafeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    municipality,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${getafe.canonical}#servicio`,
      name: 'Cerrajería en Getafe',
      serviceType: 'Apertura de puertas, reparación, cambio de cerraduras e instalaciones',
      description: 'Cerrajería para viviendas, comunidades y negocios de Getafe. Atención directa, presupuesto previo y servicio todos los días de 7:00 a 24:00.',
      url: getafe.canonical, provider: { '@id': provider['@id'] }, areaServed: { '@id': municipality['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${getafe.canonical}#pagina`,
      name: getafe.title, description: getafe.description, url: getafe.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${getafe.canonical}#servicio` }, breadcrumb: { '@id': `${getafe.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${getafe.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Municipios', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Getafe', item: getafe.canonical },
      ],
    },
  ],
};
