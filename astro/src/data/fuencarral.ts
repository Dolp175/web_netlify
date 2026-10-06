import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Valores históricos de zonas/fuencarral.html: conservar el slug corto.
export const fuencarral = {
  title: 'Cerrajero Fuencarral',
  description: 'Tu Cerrajero Local en Fuencarral.',
  canonical: 'https://tucerrajerolocal.com/zonas/fuencarral',
} as const;

// Los ocho barrios del legacy coinciden con la relación municipal actual.
// Las Tablas y Montecarmelo se mencionan aparte, como zonas, no barrios adicionales.
export const fuencarralNeighborhoods = [
  'El Pardo', 'Fuentelarreina', 'Peñagrande', 'Pilar',
  'La Paz', 'Valverde', 'Mirasierra', 'El Goloso',
] as const;

export const fuencarralAccessGroups = [
  {
    icon: 'door', title: 'Puertas de vivienda',
    description: 'Una puerta que ha quedado cerrada, un bombillo deteriorado o un mecanismo que se atasca. Atendemos la apertura de la entrada y los trabajos de reparación o cambio de cerraduras, bombillos y cerrojos.',
    links: [
      { label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta' },
      { label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras' },
      { label: 'Cambio de cerraduras y bombillos', href: '/servicios/cambio_de_cerradura' },
    ],
  },
  {
    icon: 'building', title: 'Portales, garajes y trasteros',
    description: 'Trabajamos en las cerraduras y bombillos de los accesos comunitarios. Si queréis simplificar las llaves, el amaestramiento permite combinar accesos comunes y permisos individuales, previa comprobación de los bombillos.',
    links: [
      { label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
    ],
  },
  {
    icon: 'lock', title: 'Locales y oficinas',
    description: 'Cierres de entrada y accesos a despachos. Además de las cerraduras mecánicas, puedes consultar una instalación inteligente para usar móvil o código, según las funciones del dispositivo y su compatibilidad con la puerta.',
    links: [
      { label: 'Cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes' },
    ],
  },
] as const;

export const fuencarralNearby: CoverageGroup = {
  id: 'distritos-cercanos',
  title: 'Cerrajería en distritos cercanos',
  description: 'Si el inmueble está al otro lado del límite del distrito, consulta también estas zonas donde trabajamos.',
  featured: [
    { label: 'Moncloa-Aravaca', href: '/zonas/moncloa' },
    { label: 'Tetuán', href: '/zonas/tetuan' },
    { label: 'Chamartín', href: '/zonas/chamartin' },
    { label: 'Hortaleza', href: '/zonas/hortaleza' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no contenía FAQ. Las respuestas se apoyan en su cobertura
// y en el servicio ya aprobado para administradores, sin condiciones nuevas.
export const fuencarralFaqs: readonly Faq[] = [
  {
    question: '¿Atendéis también en El Pardo?',
    answerHtml: '<p>Sí. El Pardo está incluido en nuestra cobertura, junto con los demás barrios de Fuencarral-El Pardo. Puedes solicitar una apertura, una reparación o una instalación de cerradura para tu vivienda, comunidad o negocio.</p>',
  },
  {
    question: '¿Podemos contar con vosotros para fincas en distintos barrios del distrito?',
    answerHtml: '<p>Sí. Podemos acordar con la administración cómo recibir los avisos y coordinarnos con el contacto de cada finca. Esto permite gestionar incidencias en distintas comunidades sin que el administrador tenga que organizar cada llamada. Consulta el <a href="/servicios/cerrajero_administradores_de_fincas">servicio para administradores de fincas y comunidades</a>.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${fuencarral.canonical}#distrito`,
  name: 'Distrito de Fuencarral-El Pardo, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: fuencarralNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

// El proveedor compartido conserva los datos del negocio del legacy.
// Su dirección no se presenta como una sede en Fuencarral-El Pardo.
export const fuencarralSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${fuencarral.canonical}#servicio`,
      name: 'Cerrajería en Fuencarral-El Pardo',
      serviceType: 'Apertura de puertas, reparación, cambio e instalación de cerraduras',
      description: 'Cerrajería para viviendas, comunidades y negocios en los ocho barrios de Fuencarral-El Pardo. Aperturas, reparación y cambio de cerraduras, amaestramiento y cerraduras inteligentes.',
      url: fuencarral.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${fuencarral.canonical}#pagina`,
      name: fuencarral.title, description: fuencarral.description,
      url: fuencarral.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${fuencarral.canonical}#servicio` },
      breadcrumb: { '@id': `${fuencarral.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${fuencarral.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Fuencarral-El Pardo', item: fuencarral.canonical },
      ],
    },
  ],
};
