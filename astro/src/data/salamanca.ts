import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Slug y metadatos históricos del distrito de Salamanca, Madrid.
export const salamanca = {
  title: 'Cerrajero Barrio de Salamanca',
  description: 'Tu Cerrajero Local en Barrio de Salamanca.',
  canonical: 'https://tucerrajerolocal.com/zonas/salamanca',
} as const;

export const salamancaNeighborhoods = [
  'Recoletos', 'Goya', 'Fuente del Berro', 'Guindalera', 'Lista', 'Castellana',
] as const;

export const salamancaRepairs: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Si has perdido las llaves, se han quedado dentro o la puerta no abre, puedes pedir una apertura. Atendemos puertas de viviendas y negocios. Comprobamos el estado de la cerradura y cómo ha quedado la puerta para valorar la intervención.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Revisamos llaves que giran con dificultad, mecanismos que se atascan y puertas que no cierran bien. También puedes consultarnos por una cerradura antigua: lo que determina si puede repararse es su estado y el fallo que presenta, no solo los años que tenga.',
    href: '/servicios/reparacion_de_cerraduras',
  },
];

export const salamancaInstallations = [
  {
    icon: 'lock', title: 'Cambiar el bombillo o la cerradura',
    description: 'Tras una pérdida de llaves o al mudarte, puede interesarte que las copias anteriores dejen de abrir. Si la cerradura admite un cambio de bombillo y el resto funciona bien, puede bastar con sustituirlo. Si hay daños o quieres mejorar el cierre, revisamos también los demás elementos.',
    label: 'Cambio de cerraduras y bombillos', href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'smart-lock', title: 'Instalar una cerradura inteligente',
    description: 'Para quien quiere abrir con el móvil o con un código, estudiamos qué sistema puede instalarse en la puerta. Las funciones, la conexión y la alimentación cambian según el modelo; te explicamos las opciones antes de elegir.',
    label: 'Cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes',
  },
  {
    icon: 'key', title: 'Organizar las llaves de varias puertas',
    description: 'Un amaestramiento permite asignar a cada llave las puertas que debe abrir. Puede servir para combinar accesos comunes y privados de una finca, o para dar acceso a distintos despachos. Hay que comprobar los bombillos y definir los permisos antes de preparar el sistema.',
    label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos',
  },
] as const;

export const salamancaProperties = [
  {
    icon: 'building', title: 'Portales y puertas comunitarias',
    description: 'Atendemos averías de cerraduras y bombillos en puertas de la comunidad, incluidos accesos a garajes y trasteros. El administrador puede enviarnos el aviso y facilitarnos un contacto en la finca; a partir de ahí, podemos coordinarnos con esa persona para organizar el trabajo.',
    links: [{ label: 'Cerrajería para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales, oficinas y despachos',
    description: 'Trabajamos en las cerraduras de la entrada y de las puertas interiores del negocio. Puedes consultarnos por una avería que impide abrir o cerrar correctamente, o por un cambio de llaves cuando hay cambios de personal o se reorganizan las zonas de trabajo.',
    links: [{ label: 'Consultar el trabajo y pedir presupuesto', href: '/presupuesto/contacto' }],
  },
] as const;

export const salamancaNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'También en los distritos colindantes',
  description: 'Consulta también la cobertura en los distritos colindantes con Salamanca.',
  featured: [
    { label: 'Chamartín', href: '/zonas/chamartin' },
    { label: 'Chamberí', href: '/zonas/chamberi' },
    { label: 'Centro', href: '/zonas/centro' },
    { label: 'Retiro', href: '/zonas/retiro' },
    { label: 'Ciudad Lineal', href: '/zonas/ciudad_lineal' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no contenía FAQ. Se desarrollan dudas sobre las instalaciones y
// el amaestramiento ya documentados en las páginas de servicio del proyecto.
export const salamancaFaqs: readonly Faq[] = [
  {
    question: '¿Tengo que elegir una cerradura antes de pediros la instalación?',
    answerHtml: '<p>Puedes consultarnos sin haber elegido un modelo. Primero revisamos qué tienes instalado y qué quieres cambiar, para proponerte opciones que encajen con la puerta. Si ya tienes una cerradura en mente, conviene comprobar su compatibilidad antes de comprarla.</p>',
  },
  {
    question: '¿Puedo tener una llave para varias puertas sin que todos accedan a lo mismo?',
    answerHtml: '<p>Sí, esa es una de las posibilidades del <a href="/servicios/amaestramiento_de_bombillos">amaestramiento de bombillos</a>. Se puede plantear una llave general y otras con acceso solo a determinadas puertas. Antes de instalarlo, acordamos qué debe abrir cada llave. La compatibilidad depende de los bombillos instalados y de la configuración que se quiera realizar.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${salamanca.canonical}#distrito`,
  name: 'Distrito de Salamanca, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: salamancaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const salamancaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Datos del negocio legacy, sin atribuirle una sede en el distrito.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${salamanca.canonical}#servicio`,
      name: 'Cerrajería en el distrito de Salamanca de Madrid',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras e instalación de cerraduras inteligentes',
      description: 'Cerrajería para viviendas, comunidades, locales y oficinas en los seis barrios del distrito de Salamanca de Madrid. Atención a averías, cambios de cerraduras y nuevas instalaciones.',
      url: salamanca.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${salamanca.canonical}#pagina`,
      name: salamanca.title, description: salamanca.description,
      url: salamanca.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${salamanca.canonical}#servicio` },
      breadcrumb: { '@id': `${salamanca.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${salamanca.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Salamanca', item: salamanca.canonical },
      ],
    },
  ],
};
