import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Valores literales de zonas/ciudad_lineal.html; conservar el guion bajo de la URL.
export const ciudadLineal = {
  title: 'Cerrajero Ciudad Lineal',
  description: 'Tu Cerrajero Local en Ciudad Lineal.',
  canonical: 'https://tucerrajerolocal.com/zonas/ciudad_lineal',
} as const;

// Los nueve barrios ya constaban en el legacy. «Concepción» y «La Concepción»
// tienen uso municipal; se mantiene aquí la forma histórica. Fuentes en docs.
export const ciudadLinealNeighborhoods = [
  'Ventas', 'Pueblo Nuevo', 'Quintana', 'Concepción', 'San Pascual',
  'San Juan Bautista', 'Colina', 'Atalaya', 'Costillares',
] as const;

export const ciudadLinealServices: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Asistencia cuando no puedes entrar en casa o acceder al local. La apertura se plantea según la puerta y la situación del cierre.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Atención a mecanismos atascados, llaves que giran con dificultad y cierres que funcionan de forma irregular, tanto en puertas particulares como comunitarias.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Sustitución por desgaste, pérdida de llaves o cambios de ocupantes. También puedes consultar una cerradura nueva para mejorar la seguridad del inmueble.',
    href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'key', title: 'Amaestramiento de bombillos',
    description: 'Organización de llaves para portales, garajes, trasteros o despachos. Cada llave reúne los accesos que le correspondan según el plan acordado.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Cerraduras inteligentes',
    description: 'Asesoramiento e instalación para viviendas y oficinas. La elección depende del cierre existente y de las formas de acceso que admita el dispositivo.',
    href: '/servicios/cerraduras_inteligentes',
  },
];

export const ciudadLinealNearby: CoverageGroup = {
  id: 'distritos-cercanos',
  title: 'Servicio en los distritos vecinos',
  description: 'Ciudad Lineal limita con estos cinco distritos, donde también prestamos servicio.',
  featured: [
    { label: 'Salamanca', href: '/zonas/salamanca' },
    { label: 'Chamartín', href: '/zonas/chamartin' },
    { label: 'Hortaleza', href: '/zonas/hortaleza' },
    { label: 'San Blas-Canillejas', href: '/zonas/san_blas' },
    { label: 'Moratalaz', href: '/zonas/moratalaz' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// No existían FAQ en el legacy. Cobertura contrastada y permisos de oficina
// respaldados por el servicio de amaestramiento, sin condiciones nuevas.
export const ciudadLinealFaqs: readonly Faq[] = [
  {
    question: '¿También atendéis en Pinar de Chamartín?',
    answerHtml: '<p>Sí. Pinar de Chamartín es el nombre habitual de Costillares, uno de los nueve barrios de Ciudad Lineal. Allí atendemos aperturas, averías de cerraduras e instalaciones para viviendas, comunidades y negocios.</p>',
  },
  {
    question: '¿Puedo organizar las llaves de una oficina sin dar acceso a todos los despachos?',
    answerHtml: '<p>Sí, ese es uno de los usos del <a href="/servicios/amaestramiento_de_bombillos">amaestramiento de bombillos</a>. Se pueden asignar puertas distintas a cada llave o grupo de llaves y prever una llave general para quien deba acceder al conjunto. La configuración requiere comprobar los bombillos y definir los permisos; una misma llave no tiene por qué abrir todas las puertas.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${ciudadLineal.canonical}#distrito`,
  name: 'Distrito de Ciudad Lineal, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: ciudadLinealNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

// El proveedor compartido reproduce íntegros los datos originales del legacy.
// Su dirección corresponde al negocio, no a una nueva sede en Ciudad Lineal.
export const ciudadLinealSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${ciudadLineal.canonical}#servicio`,
      name: 'Cerrajería en Ciudad Lineal',
      serviceType: 'Apertura de puertas, reparación, cambio e instalación de cerraduras',
      description: 'Servicios de cerrajería para hogares, comunidades y negocios en los nueve barrios de Ciudad Lineal, Madrid. Aperturas, reparación y cambio de cerraduras, amaestramiento y cerraduras inteligentes.',
      url: ciudadLineal.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${ciudadLineal.canonical}#pagina`,
      name: ciudadLineal.title, description: ciudadLineal.description,
      url: ciudadLineal.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${ciudadLineal.canonical}#servicio` },
      breadcrumb: { '@id': `${ciudadLineal.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${ciudadLineal.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Ciudad Lineal', item: ciudadLineal.canonical },
      ],
    },
  ],
};
