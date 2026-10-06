import { businessProvider, serviceHours } from './businessSchema';
import type { Faq } from './faqs';

// Metadatos conservados literalmente de zonas/carabanchel.html.
export const carabanchel = {
  title: 'Cerrajero Carabanchel',
  description: 'Tu Cerrajero Local en Carabanchel.',
  canonical: 'https://tucerrajerolocal.com/zonas/carabanchel',
} as const;

export const carabanchelSources = {
  neighborhoods: 'https://www.madrid.es/portales/munimadrid/es/Planes-Integrales-de-Barrio/?idCapitulo=11017584&vgnextchannel=ce069e242ab26010VgnVCM100000dc0ca8c0RCRD&vgnextoid=1c510ca52df44810VgnVCM1000001d4a900aRCRD',
  pau: 'https://servpub.madrid.es/CSEBD_WBINTER/seleccionSerie.html?numSerie=0504030000153',
  adjacent: 'https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf',
} as const;

export const carabanchelNeighborhoods = ['Comillas', 'Opañel', 'San Isidro', 'Vista Alegre', 'Puerta Bonita', 'Buenavista', 'Abrantes'] as const;

export const carabanchelNeeds = [
  { icon: 'tools', title: 'Una cerradura rota o que empieza a fallar', description: 'Si la llave gira mal, el cerrojo se atasca o la puerta ya no cierra como antes, valoramos el mecanismo. Reparar o sustituir depende de su estado.', label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras' },
  { icon: 'door', title: 'Llaves perdidas y puerta cerrada', description: 'Cuando no puedes entrar, explica cómo ha quedado la puerta y si tienes una copia disponible. La apertura se plantea según el cierre instalado.', label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta' },
  { icon: 'lock', title: 'Cambiar quién tiene acceso', description: 'Tras una pérdida de llaves o un cambio de ocupantes, puede convenir renovar el bombillo o la cerradura. Revisamos qué necesita tu puerta.', label: 'Cambio de cerraduras', href: '/servicios/cambio_de_cerradura' },
  { icon: 'key', title: 'Coordinar las llaves de varias puertas', description: 'Portal, garaje, trastero o despacho: el amaestramiento permite planificar qué accesos debe abrir cada llave, según los bombillos y los permisos necesarios.', label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
  { icon: 'smart-lock', title: 'Cambiar a una cerradura inteligente', description: 'Comprobamos el tipo de puerta y el uso previsto antes de proponer una instalación compatible.', label: 'Cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes' },
] as const;

export const carabanchelProfiles = [
  { icon: 'door', title: 'En casa', items: ['Apertura de puertas de entrada.', 'Cambio de cerraduras y bombillos.', 'Reparación de mecanismos e instalación de cerrojos.'] },
  { icon: 'building', title: 'En la comunidad', items: ['Cerraduras de portales y puertas comunitarias.', 'Bombillos de accesos a garajes y trasteros.', 'Amaestramiento de accesos comunes.'] },
  { icon: 'lock', title: 'En tu negocio', items: ['Puertas de entrada a locales y oficinas.', 'Apertura, cambio y reparación de cerraduras.', 'Llaves para despachos y zonas de trabajo.'] },
] as const;

export const carabanchelSteps = [
  { title: 'Explica qué ha pasado', content: 'Dinos si has perdido las llaves, no puedes abrir o el cierre falla. Si conservas otra llave o puedes entrar por otro acceso, indícalo también.' },
  { title: 'Concretamos dónde intervenir', content: 'Facilita la calle, el número y el acceso afectado. En una comunidad, añade quién puede atender al cerrajero.' },
  { title: 'Decides con presupuesto previo', content: 'Tras valorar el trabajo, te explicamos la solución y el coste. La intervención se realiza si aceptas la propuesta.' },
] as const;

export const carabanchelNearby = [
  { label: 'Latina', href: '/zonas/latina' },
  { label: 'Arganzuela', href: '/zonas/arganzuela' },
  { label: 'Usera', href: '/zonas/usera' },
] as const;

// El legacy no tenía FAQ. Se responden con la cobertura comprobada y los servicios existentes.
export const carabanchelFaqs: readonly Faq[] = [
  { question: '¿Trabajáis también en Buenavista y el PAU de Carabanchel?', answerHtml: '<p>Sí. Atendemos el PAU de Carabanchel, dentro de Buenavista, y los demás barrios del distrito. Dinos la dirección completa y si la incidencia está en una vivienda, un portal o un local.</p>' },
  { question: 'He perdido las llaves: ¿necesito una apertura o un cambio de cerradura?', answerHtml: '<p>Si no puedes entrar, primero hay que valorar la apertura. Si te preocupa quién puede tener las llaves perdidas, también conviene revisar el cambio de bombillo o cerradura. Son trabajos distintos que se valoran según tu situación; no siempre hace falta sustituir todo el mecanismo.</p>' },
  { question: '¿La comunidad puede organizar las llaves del portal, garaje y trasteros?', answerHtml: '<p>Podemos valorar un <a href="/servicios/amaestramiento_de_bombillos">amaestramiento de bombillos</a> para los accesos que necesite la comunidad. Primero se revisan las puertas y los bombillos, y se define qué debe abrir cada llave. La compatibilidad se comprueba en cada instalación.</p>' },
  { question: '¿Cómo pido ayuda si no puedo cerrar la puerta?', answerHtml: '<p>Llama al <a href="tel:+34611754389">611 754 389</a> e indica si el fallo afecta a la entrada de casa, al portal o al cierre de tu negocio. Explica si la puerta queda abierta o si el mecanismo no permite cerrarla con llave para que podamos valorar la incidencia.</p>' },
];

// Proveedor global, sin establecimiento físico en Carabanchel.
const provider = businessProvider;
const area = {
  '@type': 'AdministrativeArea', '@id': `${carabanchel.canonical}#distrito`, name: 'Carabanchel, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: carabanchelNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};
export const carabanchelSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    area,
    { '@type': 'Service', hoursAvailable: serviceHours, '@id': `${carabanchel.canonical}#servicio`, name: 'Cerrajería en Carabanchel', serviceType: 'Apertura, reparación y cambio de cerraduras, amaestramiento de bombillos y cerraduras inteligentes', description: carabanchel.description, url: carabanchel.canonical, provider: { '@id': provider['@id'] }, areaServed: { '@id': area['@id'] } },
    { '@type': 'WebPage', '@id': `${carabanchel.canonical}#pagina`, name: carabanchel.title, description: carabanchel.description, url: carabanchel.canonical, inLanguage: 'es-ES', mainEntity: { '@id': `${carabanchel.canonical}#servicio` }, breadcrumb: { '@id': `${carabanchel.canonical}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${carabanchel.canonical}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
      { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
      { '@type': 'ListItem', position: 3, name: 'Carabanchel', item: carabanchel.canonical },
    ] },
  ],
};
