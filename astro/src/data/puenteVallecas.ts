import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Slug y metadatos conservados literalmente del legacy de Puente de Vallecas.
export const puenteVallecas = {
  title: 'Cerrajero Puente de Vallecas',
  description: 'Tu Cerrajero Local en Puente de Vallecas.',
  canonical: 'https://tucerrajerolocal.com/zonas/puente_vallecas',
} as const;

export const puenteNeighborhoods = [
  'Entrevías', 'San Diego', 'Palomeras Bajas',
  'Palomeras Sureste', 'Portazgo', 'Numancia',
] as const;

export const puenteOpening: Service = {
  icon: 'door', title: 'Si no puedes entrar, solicita una apertura',
  description: 'Una pérdida de llaves o una puerta que se ha quedado cerrada puede dejarte fuera de casa o del local. Puedes pedir una apertura y, si además hay una avería, la revisión de la cerradura para resolver el fallo.',
  href: '/servicios/apertura_de_puerta',
};

export const puenteInstallations: readonly Service[] = [
  {
    icon: 'lock', title: 'Cambiar cerraduras y bombillos',
    description: 'Para cambiar las llaves tras una pérdida, una mudanza o un cambio de inquilino, y para sustituir piezas desgastadas. Comprobamos si basta con cambiar el bombillo o si hay que revisar más elementos de la cerradura.',
    href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'key', title: 'Amaestrar varias cerraduras',
    description: 'Si necesitas abrir varias puertas con una llave, podemos estudiar un amaestramiento. En comunidades y oficinas permite asignar a cada persona los accesos que le corresponden. Hay que comprobar los bombillos antes de preparar el sistema.',
    href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Instalar una cerradura inteligente',
    description: 'Para quienes quieren abrir con el móvil o un código en su vivienda o negocio. Esas funciones dependen del modelo: te orientamos sobre qué opciones encajan con la puerta, la cerradura y las personas que la van a utilizar.',
    href: '/servicios/cerraduras_inteligentes',
  },
];

export const puenteNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'También atendemos en las zonas próximas',
  description: 'Consulta el servicio en los distritos que limitan con Puente de Vallecas.',
  featured: [
    { label: 'Retiro', href: '/zonas/retiro' },
    { label: 'Moratalaz', href: '/zonas/moratalaz' },
    { label: 'Villa de Vallecas', href: '/zonas/villa_vallecas' },
    { label: 'Arganzuela', href: '/zonas/arganzuela' },
    { label: 'Usera', href: '/zonas/usera' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Información de reparación y cobertura ya respaldada.
export const puenteFaqs: readonly Faq[] = [
  {
    question: '¿Y si la cerradura falla solo a veces?',
    answerHtml: '<p>También puedes solicitar una revisión. Que vuelva a funcionar después de varios intentos no permite saber si el problema está resuelto. Explica cuándo ocurre y qué notas al girar la llave o cerrar la puerta; esa información ayuda a localizar el fallo.</p><p>Tras revisarla, te explicamos si es posible la <a href="/servicios/reparacion_de_cerraduras">reparación</a> o si hay alguna pieza que cambiar.</p>',
  },
  {
    question: '¿Atendéis también en Villa de Vallecas?',
    answerHtml: '<p>Sí. <a href="/zonas/villa_vallecas">Villa de Vallecas</a> es un distrito distinto de Puente de Vallecas, y también prestamos servicio allí. Atendemos avisos de viviendas, comunidades y negocios.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${puenteVallecas.canonical}#distrito`,
  name: 'Distrito de Puente de Vallecas, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: puenteNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const puenteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Datos originales del negocio: no representan una oficina en Puente de Vallecas.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${puenteVallecas.canonical}#servicio`,
      name: 'Cerrajería en Puente de Vallecas',
      serviceType: 'Reparación de cerraduras, apertura de puertas y cambio de cerraduras',
      description: 'Reparación de cerraduras, aperturas y nuevas instalaciones para viviendas, comunidades y negocios en los seis barrios de Puente de Vallecas.',
      url: puenteVallecas.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${puenteVallecas.canonical}#pagina`,
      name: puenteVallecas.title, description: puenteVallecas.description,
      url: puenteVallecas.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${puenteVallecas.canonical}#servicio` },
      breadcrumb: { '@id': `${puenteVallecas.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${puenteVallecas.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Puente de Vallecas', item: puenteVallecas.canonical },
      ],
    },
  ],
};
