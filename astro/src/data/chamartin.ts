import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import type { Service } from './services';
// Este proveedor ya conserva los mismos datos comerciales que el legacy de Chamartín.
// La dirección es la del negocio original, no una sede en este distrito.
import { businessProvider as provider, serviceHours } from './businessSchema';

export const chamartin = {
  title: 'Cerrajero Chamartín',
  description: 'Tu Cerrajero Local en Chamartín.',
  canonical: 'https://tucerrajerolocal.com/zonas/chamartin',
} as const;

// Los seis barrios ya aparecían en zonas/chamartin.html. Fuentes en docs/chamartin.md.
export const chamartinNeighborhoods = [
  'El Viso', 'Prosperidad', 'Ciudad Jardín', 'Hispanoamérica', 'Nueva España', 'Castilla',
] as const;

export const chamartinRepairs = [
  {
    icon: 'door',
    title: 'Apertura de puertas',
    description: 'Si te has quedado fuera de casa o no puedes abrir tu local, valoramos la puerta y la cerradura para plantear la apertura. La intervención se adapta al cierre instalado.',
    label: 'Consultar el servicio de apertura',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools',
    title: 'Reparación de cerraduras',
    description: 'Un bombillo que gira con dificultad o un mecanismo que no cierra bien necesita una revisión. Comprobamos su estado antes de decidir si se puede reparar o conviene sustituir alguna pieza.',
    label: 'Revisar una avería',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock',
    title: 'Cambio de cerraduras y bombillos',
    description: 'Para renovar las llaves de una vivienda, sustituir un cierre deteriorado o mejorar la seguridad de un negocio. La propuesta tiene en cuenta la puerta, el bombillo y la cerradura que ya utilizas.',
    label: 'Valorar un cambio de cerradura',
    href: '/servicios/cambio_de_cerradura',
  },
] as const;

export const chamartinInstallations: readonly Service[] = [
  {
    icon: 'smart-lock',
    title: 'Cerraduras inteligentes para casa u oficina',
    description: 'Si quieres otra forma de entrar, te asesoramos antes de instalar. El acceso con móvil o código depende del modelo; primero se comprueba su compatibilidad con la puerta y el cierre existente.',
    href: '/servicios/cerraduras_inteligentes',
  },
  {
    icon: 'key',
    title: 'Amaestramiento para accesos compartidos',
    description: 'En comunidades y oficinas con varias puertas, permite organizar qué accesos abre cada llave. Se estudian los bombillos y los permisos necesarios para combinar accesos comunes y privados.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
];

export const chamartinNearby: CoverageGroup = {
  id: 'colindantes',
  title: 'También trabajamos en los distritos cercanos',
  description: 'Si el aviso está junto a Chamartín, consulta también la cobertura en estos distritos colindantes.',
  featured: [
    { label: 'Tetuán', href: '/zonas/tetuan' },
    { label: 'Fuencarral-El Pardo', href: '/zonas/fuencarral' },
    { label: 'Ciudad Lineal', href: '/zonas/ciudad_lineal' },
    { label: 'Salamanca', href: '/zonas/salamanca' },
    { label: 'Chamberí', href: '/zonas/chamberi' },
  ],
  remaining: [],
  expandLabel: '',
  collapseLabel: '',
};

// El legacy no tenía FAQ. Se aclaran su referencia a Plaza de Castilla y la
// instalación inteligente que ya ofrecía, con información del servicio existente.
export const chamartinFaqs: readonly Faq[] = [
  {
    question: '¿Atendéis viviendas y negocios cerca de Plaza de Castilla?',
    answerHtml: '<p>Sí, atendemos avisos en el entorno de Plaza de Castilla. Dinos la calle y el número para ubicar la puerta que necesita atención. También trabajamos en <a href="/zonas/tetuan">Tetuán</a>, por lo que no necesitas saber a qué distrito pertenece la dirección para consultarnos.</p>',
  },
  {
    question: '¿Para instalar una cerradura inteligente hay que cambiar toda la cerradura?',
    answerHtml: '<p>Depende de la puerta, la cerradura instalada y el dispositivo que se quiera utilizar. Primero se comprueba qué elementos pueden mantenerse y si hace falta cambiar el bombillo o adaptar el cierre. El <a href="/servicios/cerraduras_inteligentes">asesoramiento sobre cerraduras inteligentes</a> permite valorar esas opciones antes de decidir la instalación.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea',
  '@id': `${chamartin.canonical}#distrito`,
  name: 'Distrito de Chamartín, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: chamartinNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const chamartinSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${chamartin.canonical}#servicio`,
      name: 'Cerrajería en Chamartín',
      serviceType: 'Apertura de puertas, cambio, reparación e instalación de cerraduras',
      description: 'Servicios de cerrajería para viviendas, comunidades y negocios en los seis barrios de Chamartín, Madrid. Aperturas, reparación y cambio de cerraduras, cerraduras inteligentes y amaestramiento de bombillos.',
      url: chamartin.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${chamartin.canonical}#pagina`,
      name: chamartin.title, description: chamartin.description,
      url: chamartin.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${chamartin.canonical}#servicio` },
      breadcrumb: { '@id': `${chamartin.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${chamartin.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Chamartín', item: chamartin.canonical },
      ],
    },
  ],
};
