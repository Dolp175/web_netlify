import type { Faq } from './faqs';
import type { Service } from './services';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Ruta y metadatos conservados literalmente de zonas/villa_vallecas.html.
export const villaVallecas = {
  title: 'Cerrajero Villa de Vallecas',
  description: 'Tu Cerrajero Local en Villa de Vallecas.',
  canonical: 'https://tucerrajerolocal.com/zonas/villa_vallecas',
} as const;

// Barrios 181–183 verificados el 30/09/2026 en el plano municipal de octubre de 2024:
// https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/18%20-%20Villa%20de%20Vallecas/Distrito18VillaVallecas.pdf
export const villaNeighborhoods = [
  'Casco Histórico de Vallecas', 'Santa Eugenia', 'Ensanche de Vallecas',
] as const;

// Puente de Vallecas se enlaza en la aclaración de cobertura de la página.
// Los otros dos colindantes constan en la tabla municipal, página 4:
// https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf
export const villaNearby = [
  { label: 'Vicálvaro', href: '/zonas/vicalvaro' },
  { label: 'Villaverde', href: '/zonas/villaverde' },
] as const;

// El legacy ofrece urgencias, instalación y mantenimiento. La revisión de fallos
// se integra en reparación, sin crear un servicio independiente de mantenimiento.
export const villaServices: readonly Service[] = [
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Una llave que gira mal o una puerta que cuesta cerrar son motivos para revisar la cerradura. Buscamos la causa del fallo y te explicamos si puede repararse o si hay algún elemento que conviene sustituir. Puedes consultarnos aunque el problema todavía no impida usar la puerta.',
    href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Si quieres que las llaves antiguas dejen de abrir, puede bastar con cambiar el bombillo. También sustituimos cerraduras deterioradas y estudiamos mejoras como añadir un cerrojo. Comprobamos el mecanismo y las opciones compatibles con tu puerta.',
    href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Si has perdido las llaves, se han quedado dentro o la cerradura se ha bloqueado, llámanos para solicitar una apertura. Atendemos puertas de viviendas y accesos a locales. Antes de abrir, comprobamos el tipo de puerta y el estado de la cerradura.',
    href: '/servicios/apertura_de_puerta',
  },
];

export const villaSharedAccess = [
  {
    icon: 'building', title: 'Portales y puertas de la comunidad',
    description: 'Trabajamos en cerraduras de portales y puertas de acceso a garajes o trasteros. Si la comunidad necesita organizar el acceso a varias puertas, podemos estudiar un amaestramiento para que cada llave abra las puertas que correspondan. El administrador puede trasladarnos el aviso y facilitarnos el contacto de la persona con la que coordinar la intervención.',
    links: [
      { label: 'Cerrajería para administradores de fincas', href: '/servicios/cerrajero_administradores_de_fincas' },
      { label: 'Opciones de amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
    ],
  },
  {
    icon: 'lock', title: 'Entradas de locales y puertas de oficinas',
    description: 'Reparamos y cambiamos las cerraduras de la entrada del negocio y de sus puertas interiores. Si necesitas gestionar los accesos sin entregar una llave física a cada persona, puedes consultarnos sobre una cerradura inteligente. Las opciones de apertura desde el móvil o con un código dependen del modelo, de la puerta y de su configuración.',
    links: [{ label: 'Valorar una cerradura inteligente', href: '/servicios/cerraduras_inteligentes' }],
  },
] as const;

// No había FAQs en el legacy. Se desarrolla su invitación a consultar el trabajo
// y pedir presupuesto, con información de los servicios ya documentados.
export const villaFaqs: readonly Faq[] = [
  {
    question: '¿Qué necesitáis saber para orientarme sobre una cerradura?',
    answerHtml: '<p>Cuéntanos si necesitas resolver una avería, cambiar las llaves o mejorar el cierre, y si se trata de una vivienda, un portal o un negocio. No hace falta que conozcas el nombre técnico de la cerradura. Te orientamos sobre las opciones y concretamos el trabajo y el presupuesto antes de empezar.</p>',
  },
  {
    question: '¿Se puede añadir un cerrojo y conservar la cerradura actual?',
    answerHtml: '<p>Puede ser una opción, pero antes revisamos el cierre existente y comprobamos si la puerta admite un cerrojo compatible. Añadirlo no corrige una avería de la cerradura: si esta falla, también conviene revisar el mecanismo.</p><p>Puedes <a href="/presupuesto/contacto">consultar las opciones y pedir presupuesto sin compromiso</a> antes de decidir qué cambiar.</p>',
  },
] as const;

// Se conservan los datos comerciales legacy sin volver a publicar el domicilio
// privado del propietario. No se crea una sede en Villa de Vallecas.
const district = {
  '@type': 'AdministrativeArea', '@id': `${villaVallecas.canonical}#distrito`,
  name: 'Distrito de Villa de Vallecas, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: villaNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const villaSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${villaVallecas.canonical}#servicio`,
      name: 'Cerrajería en Villa de Vallecas',
      serviceType: 'Reparación de cerraduras, cambio de cerraduras y apertura de puertas',
      description: 'Reparación, cambio de cerraduras y aperturas en Casco Histórico de Vallecas, Santa Eugenia y Ensanche de Vallecas. Atención a viviendas, comunidades y negocios.',
      url: villaVallecas.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${villaVallecas.canonical}#pagina`,
      name: villaVallecas.title, description: villaVallecas.description,
      url: villaVallecas.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${villaVallecas.canonical}#servicio` },
      breadcrumb: { '@id': `${villaVallecas.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${villaVallecas.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'Villa de Vallecas', item: villaVallecas.canonical },
      ],
    },
  ],
};
