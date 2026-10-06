import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import type { Service } from './services';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Metadatos literales de zonas/chamberi.html. El proveedor comercial compartido
// conserva los mismos datos originales; no representa una sede en Chamberí.
export const chamberi = {
  title: 'Cerrajero Chamberí',
  description: 'Tu Cerrajero Local en Chamberí.',
  canonical: 'https://tucerrajerolocal.com/zonas/chamberi',
} as const;

// Los seis nombres aparecen en el legacy y en el mapa municipal del distrito.
// Evidencia geográfica y decisiones editoriales en docs/chamberi.md.
export const chamberiNeighborhoods = [
  'Gaztambide', 'Arapiles', 'Trafalgar', 'Almagro', 'Ríos Rosas', 'Vallehermoso',
] as const;

export const chamberiServices: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Recuperar el acceso a tu vivienda o negocio cuando la puerta se ha cerrado con las llaves dentro o no consigues abrirla. Se valora la situación antes de intervenir.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Revisar un cierre que se atasca, una llave que gira mal o una puerta que no queda cerrada. El estado de las piezas permite decidir si conviene reparar o sustituir.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Renovar las llaves tras una pérdida o un cambio de ocupantes, o sustituir un mecanismo deteriorado. Comprobamos qué elementos del cierre necesitan cambiarse.',
    href: '/servicios/cambio_de_cerradura',
  },
];

export const chamberiNearby: CoverageGroup = {
  id: 'distritos-cercanos',
  title: 'También cerca de Chamberí',
  description: 'Trabajamos asimismo en los cinco distritos colindantes.',
  featured: [
    { label: 'Moncloa-Aravaca', href: '/zonas/moncloa' },
    { label: 'Tetuán', href: '/zonas/tetuan' },
    { label: 'Chamartín', href: '/zonas/chamartin' },
    { label: 'Salamanca', href: '/zonas/salamanca' },
    { label: 'Centro', href: '/zonas/centro' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Se aclara una referencia local verificada y se
// desarrollan las mejoras de seguridad con información ya presente en el proyecto.
export const chamberiFaqs: readonly Faq[] = [
  {
    question: '¿Trabajáis en la zona de Olavide?',
    answerHtml: '<p>Sí, atendemos viviendas, comunidades y locales en el entorno de la plaza de Olavide y en el resto de Chamberí. Indícanos la dirección del inmueble y qué acceso necesita atención para organizar el aviso.</p>',
  },
  {
    question: '¿Puedo añadir un cerrojo si mi cerradura todavía funciona?',
    answerHtml: '<p>Puedes consultarlo. Un cerrojo adicional es una opción que se valora según la puerta, el cierre existente y la mejora que buscas. Revisamos si encaja antes de recomendar su instalación; no implica sustituir automáticamente toda la cerradura.</p>',
  },
  {
    question: '¿Se pueden conservar las llaves de los vecinos al cambiar el bombillo del portal?',
    answerHtml: '<p>Si existe un sistema de amaestramiento, puede ser posible mantener las llaves previstas al sustituir el bombillo de un acceso común. Antes hay que comprobar la configuración y la compatibilidad de la pieza; no sirve cualquier bombillo. Puedes consultar el <a href="/servicios/amaestramiento_de_bombillos">servicio de amaestramiento</a> para valorar el caso de tu comunidad.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${chamberi.canonical}#distrito`,
  name: 'Distrito de Chamberí, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: chamberiNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const chamberiSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${chamberi.canonical}#servicio`,
      name: 'Cerrajería en Chamberí',
      serviceType: 'Apertura, reparación, cambio de cerraduras y mejoras de seguridad',
      description: 'Cerrajería para viviendas, comunidades y negocios en los seis barrios de Chamberí, Madrid. Apertura de puertas, reparación y cambio de cerraduras, asesoramiento sobre cierres y organización de accesos.',
      url: chamberi.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${chamberi.canonical}#pagina`,
      name: chamberi.title, description: chamberi.description, url: chamberi.canonical,
      inLanguage: 'es-ES', mainEntity: { '@id': `${chamberi.canonical}#servicio` },
      breadcrumb: { '@id': `${chamberi.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${chamberi.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Chamberí', item: chamberi.canonical },
      ],
    },
  ],
};
