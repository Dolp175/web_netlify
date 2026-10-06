import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Metadatos literales de zonas/hortaleza.html.
export const hortaleza = {
  title: 'Cerrajero Hortaleza',
  description: 'Tu Cerrajero Local en Hortaleza.',
  canonical: 'https://tucerrajerolocal.com/zonas/hortaleza',
} as const;

// Se conservan los seis barrios del legacy, contrastados con el Ayuntamiento.
export const hortalezaNeighborhoods = [
  'Palomas', 'Piovera', 'Canillas', 'Pinar del Rey', 'Apóstol Santiago', 'Valdefuentes',
] as const;

export const hortalezaMainServices = [
  {
    icon: 'door', title: 'Recuperar el acceso a casa o al local',
    description: 'Si la puerta se ha cerrado y las llaves han quedado dentro, o no puedes entrar por un fallo de la cerradura, puedes solicitar la apertura. El tipo de puerta y la situación del cierre determinan la intervención.',
    label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'lock', title: 'Renovar la cerradura o el bombillo',
    description: 'Para dejar de utilizar unas llaves perdidas, sustituir un cierre desgastado o mejorar la seguridad de la entrada. La elección del recambio depende de la puerta y del mecanismo instalado.',
    label: 'Cambio de cerraduras', href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'tools', title: 'Resolver un fallo al abrir o cerrar',
    description: 'Atascos, giros duros de la llave o cierres que no funcionan con normalidad. Revisamos cerraduras de viviendas, portales y negocios para localizar el problema y plantear la reparación.',
    label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras',
  },
] as const;

export const hortalezaAccessOptions: readonly Service[] = [
  {
    icon: 'key', title: 'Llaves para varios accesos',
    description: 'Portal, garaje, trastero o despachos: un amaestramiento permite planificar qué puertas abre cada persona. La configuración se estudia con los bombillos y los permisos necesarios.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Acceso con una cerradura inteligente',
    description: 'Si buscas otra forma de entrar en tu vivienda u oficina, te orientamos sobre sistemas con móvil o código. Las funciones disponibles y la instalación dependen del modelo y de la puerta.',
    href: '/servicios/cerraduras_inteligentes',
  },
];

export const hortalezaNearby: CoverageGroup = {
  id: 'distritos-vecinos',
  title: 'También al otro lado del distrito',
  description: 'Prestamos servicio en los distritos colindantes con Hortaleza.',
  featured: [
    { label: 'Barajas', href: '/zonas/barajas' },
    { label: 'San Blas-Canillejas', href: '/zonas/san_blas' },
    { label: 'Ciudad Lineal', href: '/zonas/ciudad_lineal' },
    { label: 'Fuencarral-El Pardo', href: '/zonas/fuencarral' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// No había FAQ en el legacy. Cobertura verificada y compatibilidad de llaves
// fundamentada en el servicio de amaestramiento ya existente.
export const hortalezaFaqs: readonly Faq[] = [
  {
    question: '¿También atendéis en Sanchinarro y Valdebebas?',
    answerHtml: '<p>Sí. Atendemos Sanchinarro y la zona residencial de Valdebebas, dentro de la cobertura de Hortaleza. Puedes consultarnos tanto por una puerta que no abre como por una cerradura que falla o una instalación para tu inmueble.</p>',
  },
  {
    question: '¿Puedo cambiar la cerradura de casa si la llave también abre el portal?',
    answerHtml: '<p>Hay que comprobar cómo está organizado ese sistema antes de elegir el bombillo nuevo. Si una misma llave abre tu vivienda y puertas comunes, coméntalo al solicitar el cambio: mantener esos accesos dependerá de la compatibilidad y la configuración existente. Puedes consultar el servicio de <a href="/servicios/amaestramiento_de_bombillos">amaestramiento de bombillos</a>.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${hortaleza.canonical}#distrito`,
  name: 'Distrito de Hortaleza, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: hortalezaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

// Se conserva el proveedor legacy completo; no representa una oficina en Hortaleza.
export const hortalezaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${hortaleza.canonical}#servicio`,
      name: 'Cerrajería en Hortaleza',
      serviceType: 'Apertura de puertas, cambio y reparación de cerraduras',
      description: 'Atención a urgencias de cerrajería y mejoras de seguridad para viviendas, comunidades y negocios en los seis barrios de Hortaleza. Aperturas, cambios de cerradura, reparaciones y soluciones para organizar los accesos.',
      url: hortaleza.canonical,
      provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${hortaleza.canonical}#pagina`,
      name: hortaleza.title, description: hortaleza.description,
      url: hortaleza.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${hortaleza.canonical}#servicio` },
      breadcrumb: { '@id': `${hortaleza.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${hortaleza.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Hortaleza', item: hortaleza.canonical },
      ],
    },
  ],
};
