import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// URL y metadatos conservados literalmente de zonas/vicalvaro.html.
export const vicalvaro = {
  title: 'Cerrajero Vicálvaro',
  description: 'Tu Cerrajero Local en Vicálvaro.',
  canonical: 'https://tucerrajerolocal.com/zonas/vicalvaro',
} as const;

// Barrios 191–194 verificados el 30/09/2026 en el plano municipal de octubre de 2024:
// https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/19%20-%20Vic%C3%A1lvaro/Distrito19Vicalvaro.pdf
export const vicalvaroNeighborhoods = [
  'Casco Histórico de Vicálvaro', 'Valdebernardo', 'Valderrivas', 'El Cañaveral',
] as const;

// Se desarrolla el enfoque legacy de urgencias, instalación y revisión de cerraduras.
// La revisión preventiva se integra en reparación, sin ofrecer un servicio independiente.
export const vicalvaroServices = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Una puerta cerrada con las llaves dentro, una pérdida de llaves o una cerradura bloqueada pueden dejarte sin acceso. Revisamos cómo ha quedado la puerta y el estado del cierre para valorar la apertura. Puedes solicitar ayuda tanto para una vivienda como para la entrada de un negocio.',
    label: 'Consultar la apertura de una puerta', href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Si cuesta girar la llave o la puerta no cierra bien, comprobamos el mecanismo para localizar el fallo y plantear la reparación. También puedes pedir una revisión cuando el cierre empieza a funcionar de forma irregular, aunque aún permita abrir y cerrar.',
    label: 'Solicitar la revisión de una cerradura', href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Sustituimos el bombillo cuando quieres que las llaves anteriores dejen de abrir y cambiamos cerraduras desgastadas o dañadas. Si quieres mejorar el cierre de la puerta o añadir un cerrojo, revisamos lo que ya tienes instalado para proponerte una opción compatible.',
    label: 'Ver opciones de cambio de cerradura', href: '/servicios/cambio_de_cerradura',
  },
] as const;

export const vicalvaroProperties = [
  {
    icon: 'door', title: 'Puertas de vivienda',
    description: 'Reparamos y cambiamos cerraduras, bombillos y cerrojos de puertas de entrada. Si lo que buscas es abrir desde el móvil o con un código, podemos valorar una cerradura inteligente. Las formas de apertura disponibles dependen del modelo y de su compatibilidad con tu puerta.',
    links: [{ label: 'Cerraduras inteligentes para tu puerta', href: '/servicios/cerraduras_inteligentes' }],
  },
  {
    icon: 'building', title: 'Comunidades de propietarios',
    description: 'Revisamos cerraduras de portales, puertas comunitarias y accesos a garajes o trasteros. Para organizar las llaves de varias puertas, podemos estudiar un amaestramiento. Si el aviso lo gestiona un administrador, puede facilitarnos los datos de la persona de contacto de la finca para coordinar con ella el trabajo.',
    links: [
      { label: 'Amaestramiento de accesos comunes', href: '/servicios/amaestramiento_de_bombillos' },
      { label: 'Atención a administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' },
    ],
  },
  {
    icon: 'lock', title: 'Locales y oficinas',
    description: 'Reparamos cerraduras tanto en la entrada del local como en puertas interiores. También puedes consultarnos sobre un cambio de llaves por cambios de personal o sobre cómo repartir el acceso a despachos y otras zonas del negocio.',
    links: [{ label: 'Consultar una reparación o un cambio', href: '/presupuesto/contacto' }],
  },
] as const;

// Colindantes verificados en la tabla municipal, página 4, el 30/09/2026:
// https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf
export const vicalvaroNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'Servicio en los distritos colindantes',
  description: 'Si necesitas cerrajería fuera de Vicálvaro, consulta también estas zonas próximas.',
  featured: [
    { label: 'Moratalaz', href: '/zonas/moratalaz' },
    { label: 'San Blas-Canillejas', href: '/zonas/san_blas' },
    { label: 'Villa de Vallecas', href: '/zonas/villa_vallecas' },
    { label: 'Puente de Vallecas', href: '/zonas/puente_vallecas' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no incluye FAQs. Estas respuestas desarrollan servicios documentados en el proyecto.
export const vicalvaroFaqs: readonly Faq[] = [
  {
    question: '¿Abrir una puerta implica cambiar después la cerradura?',
    answerHtml: '<p>No necesariamente. Depende de por qué no se podía abrir y del estado del mecanismo. Si la cerradura está dañada o has perdido las llaves, puede ser necesario valorar una reparación o un cambio de bombillo. Te explicamos qué intervención recomendamos antes de empezar.</p>',
  },
  {
    question: '¿Se pueden aprovechar los bombillos de una comunidad para un amaestramiento?',
    answerHtml: '<p>Depende de los bombillos instalados y de cómo quieras repartir los accesos. Primero comprobamos cuáles son compatibles con la configuración prevista y si es necesario sustituir alguno. El objetivo es definir qué puertas abre cada llave, sin que todas las llaves abran las mismas puertas.</p><p>Puedes <a href="/servicios/amaestramiento_de_bombillos">consultar cómo funciona el amaestramiento</a> antes de plantear el cambio en la comunidad.</p>',
  },
] as const;

// Mantiene los datos comerciales legacy sin volver a publicar el domicilio privado,
// conforme a la indicación del propietario. No representa una sede en Vicálvaro.
const district = {
  '@type': 'AdministrativeArea', '@id': `${vicalvaro.canonical}#distrito`,
  name: 'Distrito de Vicálvaro, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: vicalvaroNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const vicalvaroSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${vicalvaro.canonical}#servicio`,
      name: 'Cerrajería en Vicálvaro',
      serviceType: 'Apertura de puertas, reparación y cambio de cerraduras',
      description: 'Apertura, reparación e instalación de cerraduras para viviendas, comunidades y negocios en los cuatro barrios de Vicálvaro.',
      url: vicalvaro.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${vicalvaro.canonical}#pagina`,
      name: vicalvaro.title, description: vicalvaro.description,
      url: vicalvaro.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${vicalvaro.canonical}#servicio` },
      breadcrumb: { '@id': `${vicalvaro.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${vicalvaro.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Vicálvaro', item: vicalvaro.canonical },
      ],
    },
  ],
};
