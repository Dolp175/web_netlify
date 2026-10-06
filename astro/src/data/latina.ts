import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Se conservan literalmente los metadatos históricos, que emplean «La Latina».
// El contenido distingue el distrito de Latina de la zona homónima de Centro.
export const latina = {
  title: 'Cerrajero La Latina',
  description: 'Tu Cerrajero Local en La Latina.',
  canonical: 'https://tucerrajerolocal.com/zonas/latina',
} as const;

export const latinaNeighborhoods = [
  'Los Cármenes', 'Puerta del Ángel', 'Lucero', 'Aluche',
  'Campamento', 'Cuatro Vientos', 'Las Águilas',
] as const;

// Ámbitos contrastados con estudios municipales; no son barrios adicionales.
export const latinaAreas = [
  { name: 'Batán', neighborhood: 'Lucero' },
  { name: 'Caño Roto', neighborhood: 'Los Cármenes y Lucero' },
] as const;

export const latinaServices: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Cuando las llaves se han quedado dentro o la cerradura impide entrar. Atendemos puertas de viviendas y locales, escogiendo la intervención según el cierre instalado.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Renovación del cierre por desgaste, pérdida de llaves o una mejora de seguridad. Revisamos qué pieza necesita tu puerta para concretar la sustitución.',
    href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Cerraduras que rozan, se atascan o no cierran correctamente. Revisamos el mecanismo para concretar la reparación según su estado.',
    href: '/servicios/reparacion_de_cerraduras',
  },
];

export const latinaNearby: CoverageGroup = {
  id: 'distritos-cercanos', title: 'Servicio en los distritos colindantes',
  description: 'También atendemos inmuebles en estas zonas junto a Latina.',
  featured: [
    { label: 'Moncloa-Aravaca', href: '/zonas/moncloa' },
    { label: 'Centro', href: '/zonas/centro' },
    { label: 'Arganzuela', href: '/zonas/arganzuela' },
    { label: 'Carabanchel', href: '/zonas/carabanchel' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Se aclara su ambigüedad geográfica y se desarrolla
// la revisión de cierres con la oferta existente de reparación y atención comunitaria.
export const latinaFaqs: readonly Faq[] = [
  {
    question: '¿También atendéis en La Latina, en el centro de Madrid?',
    answerHtml: '<p>Sí. La zona conocida como La Latina está en Centro, mientras que esta página corresponde al distrito de Latina. Para avisos en esa zona, consulta nuestro <a href="/zonas/centro">servicio de cerrajería en Madrid Centro</a>.</p>',
  },
  {
    question: '¿Podéis revisar una cerradura de uso diario en el portal?',
    answerHtml: '<p>Podemos revisar las cerraduras y bombillos de puertas comunitarias que empiezan a fallar. El trabajo se concreta al comprobar el mecanismo, sin dar por hecho que hay que renovar todo el cierre.</p><p>La administración puede encargar la revisión a través del <a href="/servicios/cerrajero_administradores_de_fincas">servicio para administradores de fincas y comunidades</a>, o puedes <a href="/presupuesto/contacto">consultar una intervención</a>.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${latina.canonical}#distrito`,
  name: 'Distrito de Latina, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: latinaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

// Datos completos del negocio legacy; la dirección no representa una sede en Latina.
export const latinaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${latina.canonical}#servicio`,
      name: 'Cerrajería en Latina',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras',
      description: 'Servicios de cerrajería para viviendas, comunidades y negocios en los siete barrios de Latina. Aperturas, cambios y reparación de cerraduras.',
      url: latina.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${latina.canonical}#pagina`,
      name: latina.title, description: latina.description,
      url: latina.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${latina.canonical}#servicio` },
      breadcrumb: { '@id': `${latina.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${latina.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Latina', item: latina.canonical },
      ],
    },
  ],
};
