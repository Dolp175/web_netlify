import { businessProvider, serviceHours } from './businessSchema';
import type { Faq } from './faqs';

// Metadatos conservados del legacy; H1 ajustado a la intención local de búsqueda.
export const arganzuela = {
  title: 'Cerrajero Arganzuela',
  description: 'Tu Cerrajero Local en Arganzuela.',
  canonical: 'https://tucerrajerolocal.com/zonas/arganzuela',
  h1: 'Cerrajero en Arganzuela',
} as const;

export const arganzuelaSources = {
  neighborhoods: 'https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Areas-de-informacion-estadistica/Territorio-y-medio-ambiente/Territorio/Mapas-de-Distritos-y-Barrios/?vgnextchannel=e59b40ebd232a210VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD',
  palos: 'https://sede.madrid.es/portal/site/tramites/menuitem.b4c91589e7f6a5d829da39e5a8a409a0/?vgnextchannel=741d814231ede410VgnVCM1000000b205a0aRCRD&vgnextoid=f5377fbaac7a3810VgnVCM2000001f4a900aRCRD',
  adjacent: 'https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf',
} as const;

// Palos de Moguer, presente en el legacy, se conserva en el texto visible como nombre anterior.
export const arganzuelaNeighborhoods = ['Imperial', 'Acacias', 'Chopera', 'Legazpi', 'Delicias', 'Palos de la Frontera', 'Atocha'] as const;

export const arganzuelaServices = [
  { icon: 'door', title: 'Apertura de puertas', description: 'Si no puedes entrar a casa o al local, explica cómo se ha cerrado la puerta y dónde han quedado las llaves. Valoramos la apertura según la puerta y la cerradura.', label: 'Consultar la apertura', href: '/servicios/apertura_de_puerta' },
  { icon: 'lock', title: 'Cambio de cerraduras y bombillos', description: 'Pérdida de llaves, cambio de ocupantes o una cerradura deteriorada. Te orientamos sobre qué elementos conviene sustituir antes de realizar el trabajo.', label: 'Opciones de sustitución', href: '/servicios/cambio_de_cerradura' },
  { icon: 'tools', title: 'Reparación de cerraduras', description: 'Una llave que cuesta girar o un cerrojo que no se mueve requieren revisar el mecanismo. Se valora si puede repararse o si su estado aconseja cambiarlo.', label: 'Revisar una avería', href: '/servicios/reparacion_de_cerraduras' },
  { icon: 'smart-lock', title: 'Instalación de cerraduras inteligentes', description: 'Para quien quiere cambiar la forma de gestionar el acceso a su vivienda u oficina. Antes de elegir un sistema se comprueban la puerta, la cerradura y las funciones que necesitas.', label: 'Valorar una instalación', href: '/servicios/cerraduras_inteligentes' },
  { icon: 'key', title: 'Amaestramiento de accesos', description: 'Organiza qué llaves abren el portal, el garaje, los trasteros o distintas zonas de una oficina. El plan depende de los permisos y de los bombillos instalados.', label: 'Organizar las llaves', href: '/servicios/amaestramiento_de_bombillos' },
] as const;

export const arganzuelaProfiles = [
  { icon: 'door', title: 'Puertas de viviendas', description: 'Cerraduras y bombillos de la puerta de entrada, cierres atascados y cerrojos adicionales. Revisamos el mecanismo existente para valorar la intervención.' },
  { icon: 'building', title: 'Portales y accesos comunitarios', description: 'Cerraduras de puertas comunes y llaves de portal, garaje y trasteros. Podemos coordinarnos con la persona que indique la administración.', link: { label: 'Servicio para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' } },
  { icon: 'key', title: 'Locales y oficinas', description: 'Puertas de entrada al negocio y accesos a despachos. Con un amaestramiento se puede definir qué zonas de trabajo corresponde abrir a cada llave.' },
] as const;

export const arganzuelaAdjacent = {
  id: 'distritos-colindantes',
  title: 'También trabajamos junto a Arganzuela',
  description: 'Si necesitas el servicio en un distrito colindante, consulta su página.',
  featured: [
    { label: 'Centro', href: '/zonas/centro' },
    { label: 'Retiro', href: '/zonas/retiro' },
    { label: 'Puente de Vallecas', href: '/zonas/puente_vallecas' },
    { label: 'Usera', href: '/zonas/usera' },
    { label: 'Carabanchel', href: '/zonas/carabanchel' },
    { label: 'Latina', href: '/zonas/latina' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no tenía FAQ. Respuestas basadas en su cobertura, horario y servicios documentados.
export const arganzuelaFaqs: readonly Faq[] = [
  { question: '¿Atendéis también en Palos de Moguer y Atocha?', answerHtml: '<p>Sí. Atendemos en ambas zonas y en el resto de Arganzuela. Dinos la dirección y qué necesitas resolver para organizar el servicio.</p>' },
  { question: '¿Tenéis cerrajero urgente en Arganzuela los fines de semana?', answerHtml: '<p>Atendemos todos los días de 7:00 a 24:00, incluidos fines de semana y festivos. Si la puerta no abre o no puedes dejarla cerrada, llama al <a href="tel:+34611754389">611 754 389</a> y explica qué ocurre para organizar la intervención.</p>' },
];

// El mismo proveedor global atiende el distrito; no es una sucursal.
const provider = businessProvider;
const area = {
  '@type': 'AdministrativeArea', '@id': `${arganzuela.canonical}#distrito`, name: 'Arganzuela, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: arganzuelaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name, ...(name === 'Palos de la Frontera' ? { alternateName: 'Palos de Moguer' } : {}) })),
};
export const arganzuelaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider, area,
    { '@type': 'Service', hoursAvailable: serviceHours, '@id': `${arganzuela.canonical}#servicio`, name: 'Cerrajería en Arganzuela', serviceType: 'Apertura de puertas, cambio y reparación de cerraduras, cerraduras inteligentes y amaestramiento de bombillos', description: arganzuela.description, url: arganzuela.canonical, provider: { '@id': provider['@id'] }, areaServed: { '@id': area['@id'] } },
    { '@type': 'WebPage', '@id': `${arganzuela.canonical}#pagina`, name: arganzuela.title, description: arganzuela.description, url: arganzuela.canonical, inLanguage: 'es-ES', mainEntity: { '@id': `${arganzuela.canonical}#servicio` }, breadcrumb: { '@id': `${arganzuela.canonical}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${arganzuela.canonical}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
      { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
      { '@type': 'ListItem', position: 3, name: 'Arganzuela', item: arganzuela.canonical },
    ] },
  ],
};
