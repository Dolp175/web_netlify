import type { Faq } from './faqs';
import type { Service } from './services';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Ruta, title y description históricos de zonas/villaverde.html.
export const villaverde = {
  title: 'Cerrajero Villaverde',
  description: 'Tu Cerrajero Local en Villaverde.',
  canonical: 'https://tucerrajerolocal.com/zonas/villaverde',
} as const;

// Cobertura verificada el 30/09/2026 en el plano municipal de octubre de 2024:
// https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/17%20-%20Villaverde/Distrito17Villaverde.pdf
// Se conservan los nombres habituales del legacy. Las denominaciones oficiales
// de 171 y 175 son «Villaverde Alto - Casco Histórico de Villaverde» y «Ángeles».
export const villaverdeNeighborhoods = [
  'Villaverde Alto', 'San Cristóbal', 'Butarque', 'Los Rosales', 'Los Ángeles',
] as const;

// El legacy diferencia una emergencia de la mejora de la cerradura de casa o del negocio.
export const villaverdeRepairs: readonly Service[] = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Una puerta que se cierra con las llaves dentro o una cerradura bloqueada pueden dejarte fuera de casa o del negocio. Revisamos la puerta y la cerradura para valorar la apertura. Si has perdido las llaves, también podemos valorar contigo si conviene cambiar el bombillo.',
    href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Si la llave ofrece resistencia, el cierre se atasca o la puerta no queda bien cerrada, revisamos el mecanismo para localizar el problema. Una reparación puede ser suficiente, aunque a veces conviene sustituir algún elemento. No hace falta esperar a que el mecanismo se bloquee por completo para pedir ayuda.',
    href: '/servicios/reparacion_de_cerraduras',
  },
];

export const villaverdeImprovements = [
  {
    icon: 'door', title: 'Cambiar las llaves de tu vivienda',
    description: 'Al mudarte o si no sabes quién conserva una copia, puedes cambiar el bombillo para que las llaves anteriores dejen de abrir. Si buscas mejorar el cierre, revisamos también la cerradura y los cerrojos. Te explicamos qué cambios admite la puerta y cuáles tienen sentido para lo que necesitas.',
    links: [{ label: 'Cambio de cerraduras y bombillos', href: '/servicios/cambio_de_cerradura' }],
  },
  {
    icon: 'building', title: 'Cerraduras y llaves de la comunidad',
    description: 'Atendemos averías de portales y otras puertas comunitarias. Para organizar las llaves de varios accesos, podemos estudiar un amaestramiento: el sistema se configura para que cada llave abra solo los accesos acordados, siempre que los bombillos sean compatibles. Si lo gestiona un administrador, nos coordinamos con la persona de contacto de la finca para realizar el trabajo.',
    links: [
      { label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
      { label: 'Servicio para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' },
    ],
  },
  {
    icon: 'lock', title: 'Accesos de locales y oficinas',
    description: 'Trabajamos en cerraduras de entrada y de puertas interiores. Cuando cambia el personal o se reorganizan las zonas de trabajo, te ayudamos a gestionar los accesos y las llaves. Si te interesa la apertura desde el móvil o con códigos, podemos valorar una cerradura inteligente compatible; las funciones dependen del modelo y de su instalación.',
    links: [{ label: 'Consultar cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes' }],
  },
] as const;

// Tabla municipal de distritos colindantes, página 4. No confundir municipios con distritos:
// https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf
export const villaverdeNearby: CoverageGroup = {
  id: 'distritos-proximos', title: 'También trabajamos en distritos próximos',
  description: 'Usera y Villa de Vallecas son los distritos colindantes donde también puedes solicitar nuestros servicios.',
  featured: [
    { label: 'Usera', href: '/zonas/usera' },
    { label: 'Villa de Vallecas', href: '/zonas/villa_vallecas' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// El legacy no contiene FAQ. La primera aclara cobertura local verificada en
// Estudio municipal PIBA 2019, apartado 1.3, página impresa 239 (Villaverde Bajo):
// https://www.madrid.es/UnidadesDescentralizadas/UDGParticipacionCiudadana/Publicaciones_Fondo_Documental/Estudio_Sociologico_Barrios_PIBA/Estudio_PIBA_2019_II-parte-segunda.pdf
// La segunda desarrolla la revisión de daños documentada en reparación y cambio de cerraduras.
export const villaverdeFaqs: readonly Faq[] = [
  {
    question: '¿También atendéis en Villaverde Bajo?',
    answerHtml: '<p>Sí, atendemos también en la zona conocida como Villaverde Bajo, en el entorno de Butarque y Los Rosales. Puedes solicitar una apertura, una reparación o un cambio de cerradura, igual que en el resto del distrito.</p>',
  },
  {
    question: '¿Conviene revisar la cerradura tras un intento de robo aunque aún abra?',
    answerHtml: '<p>Sí. Que la llave siga girando no permite descartar daños. Revisamos el estado de la cerradura y te explicamos si puede repararse o si aconsejamos sustituirla. Puedes consultar la <a href="/servicios/reparacion_de_cerraduras">reparación de cerraduras</a> y pedir una valoración sin dar por hecho que sea necesario cambiar todo el mecanismo.</p>',
  },
];

// Datos comerciales del JSON-LD legacy, sin publicar de nuevo el domicilio
// particular del propietario ni atribuirle un establecimiento en Villaverde.
const district = {
  '@type': 'AdministrativeArea', '@id': `${villaverde.canonical}#distrito`,
  name: 'Distrito de Villaverde, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: villaverdeNeighborhoods.map(name => ({
    '@type': 'AdministrativeArea',
    name: name === 'Villaverde Alto' ? 'Villaverde Alto - Casco Histórico de Villaverde' : name === 'Los Ángeles' ? 'Ángeles' : name,
  })),
};

export const villaverdeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${villaverde.canonical}#servicio`,
      name: 'Cerrajería en Villaverde',
      serviceType: 'Apertura de puertas, reparación y cambio de cerraduras',
      description: 'Cerrajería para viviendas, comunidades y negocios de los cinco barrios de Villaverde. Aperturas, reparación de averías y mejoras de cerraduras y accesos.',
      url: villaverde.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${villaverde.canonical}#pagina`,
      name: villaverde.title, description: villaverde.description,
      url: villaverde.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${villaverde.canonical}#servicio` },
      breadcrumb: { '@id': `${villaverde.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${villaverde.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Villaverde', item: villaverde.canonical },
      ],
    },
  ],
};
