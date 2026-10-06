import type { Faq } from './faqs';
import type { CoverageGroup } from './coverage';
import { businessProvider as provider, serviceHours } from './businessSchema';

// Se conserva la ruta /zonas/san_blas y la metadata original del distrito.
export const sanBlas = {
  title: 'Cerrajero San Blas-Canillejas',
  description: 'Tu Cerrajero Local en San Blas-Canillejas.',
  canonical: 'https://tucerrajerolocal.com/zonas/san_blas',
} as const;

// Nombres del plano municipal: «El Salvador» precisa el «Salvador» del legacy.
export const sanBlasNeighborhoods = [
  'Simancas', 'Hellín', 'Amposta', 'Arcos', 'Rosas', 'Rejas', 'Canillejas', 'El Salvador',
] as const;

export const sanBlasServices = [
  {
    icon: 'door', title: 'Apertura de puertas',
    description: 'Puedes solicitar una apertura si has perdido las llaves, se han quedado dentro o la cerradura no te deja entrar. Comprobamos el cierre de la puerta para valorar cómo abrirla. Atendemos puertas de viviendas, comunidades y negocios.',
    label: 'Solicitar una apertura', href: '/servicios/apertura_de_puerta',
  },
  {
    icon: 'tools', title: 'Reparación de cerraduras',
    description: 'Una llave que se atasca, un mecanismo con holgura o una puerta que no cierra bien necesitan una revisión. Buscamos la causa del fallo y te explicamos qué se puede reparar y si hay alguna pieza que convenga sustituir.',
    label: 'Revisión y reparación', href: '/servicios/reparacion_de_cerraduras',
  },
  {
    icon: 'lock', title: 'Cambio de cerraduras y bombillos',
    description: 'Cambiamos cerraduras por desgaste, daños o para mejorar el cierre. Si has perdido las llaves y quieres que las copias anteriores dejen de abrir, comprobamos si basta con sustituir el bombillo. La propuesta depende de lo que ya esté instalado en la puerta.',
    label: 'Opciones de cambio', href: '/servicios/cambio_de_cerradura',
  },
  {
    icon: 'key', title: 'Amaestramiento de bombillos',
    description: 'Para una finca, una oficina o una vivienda con varios accesos, podemos organizar qué puertas abre cada llave. Revisamos los bombillos para saber si se pueden aprovechar o hace falta cambiarlos.',
    label: 'Organizar las llaves', href: '/servicios/amaestramiento_de_bombillos',
  },
  {
    icon: 'smart-lock', title: 'Cerraduras inteligentes',
    description: 'Instalamos cerraduras inteligentes con funciones de apertura por móvil o código, según el modelo. Te ayudamos a elegir una opción compatible con tu puerta y te explicamos cómo se alimenta y si necesita conexión.',
    label: 'Consultar la instalación', href: '/servicios/cerraduras_inteligentes',
  },
] as const;

export const sanBlasProperties = [
  {
    icon: 'building', title: 'Comunidades y administradores de fincas',
    description: 'Reparamos y cambiamos cerraduras de portales y puertas comunitarias, incluidos los accesos a garajes y trasteros. Si el aviso lo gestiona un administrador, puede facilitarnos el contacto de quien nos vaya a atender en la finca. Podemos organizar la intervención directamente con esa persona.',
    links: [{ label: 'Servicio para administradores de fincas', href: '/servicios/cerrajero_administradores_de_fincas' }],
  },
  {
    icon: 'lock', title: 'Locales, oficinas y empresas',
    description: 'Trabajamos en cerraduras de entradas y puertas interiores. Además de resolver averías, puedes consultarnos si necesitas cambiar las llaves o limitar quién entra en cada zona de trabajo. Te ayudamos a valorar qué cambios convienen en los accesos que utilizáis.',
    links: [{ label: 'Consultar un trabajo y pedir presupuesto', href: '/presupuesto/contacto' }],
  },
] as const;

export const sanBlasNearby: CoverageGroup = {
  id: 'distritos-colindantes', title: 'Distritos colindantes',
  description: '',
  featured: [
    { label: 'Hortaleza', href: '/zonas/hortaleza' },
    { label: 'Barajas', href: '/zonas/barajas' },
    { label: 'Ciudad Lineal', href: '/zonas/ciudad_lineal' },
    { label: 'Vicálvaro', href: '/zonas/vicalvaro' },
  ],
  remaining: [], expandLabel: '', collapseLabel: '',
};

// No había FAQ en el legacy. Estas respuestas desarrollan su propuesta de
// mejorar cerraduras con servicios ya documentados en el proyecto.
export const sanBlasFaqs: readonly Faq[] = [
  {
    question: '¿Puedo mejorar el cierre sin cambiar la puerta?',
    answerHtml: '<p>Podemos revisar la cerradura, el bombillo y los cerrojos que tenga la puerta para ver qué mejoras admite. Según su estado, puede plantearse sustituir alguno de esos elementos o añadir un cerrojo. Hay que comprobar que la solución encaje con la puerta; no es necesario decidir de antemano qué pieza cambiar.</p>',
  },
  {
    question: '¿Un amaestramiento y una cerradura inteligente sirven para lo mismo?',
    answerHtml: '<p>Son opciones diferentes. El <a href="/servicios/amaestramiento_de_bombillos">amaestramiento</a> organiza qué puertas abre cada llave física. Una <a href="/servicios/cerraduras_inteligentes">cerradura inteligente</a> puede ofrecer otras formas de apertura y gestión del acceso, según el modelo. La elección depende de las puertas que tengas y de cómo quieras utilizarlas.</p>',
  },
];

const district = {
  '@type': 'AdministrativeArea', '@id': `${sanBlas.canonical}#distrito`,
  name: 'Distrito de San Blas-Canillejas, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: sanBlasNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};

export const sanBlasSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Datos comerciales legacy compartidos; no representan una sede local.
    provider,
    district,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': `${sanBlas.canonical}#servicio`,
      name: 'Cerrajería en San Blas-Canillejas',
      serviceType: 'Apertura de puertas, reparación y cambio de cerraduras',
      description: 'Cerrajería para viviendas, comunidades y negocios en los ocho barrios de San Blas-Canillejas, Madrid. Atención a averías e instalación y mejora de cerraduras.',
      url: sanBlas.canonical, provider: { '@id': provider['@id'] },
      areaServed: { '@id': district['@id'] },
    },
    {
      '@type': 'WebPage', '@id': `${sanBlas.canonical}#pagina`,
      name: sanBlas.title, description: sanBlas.description,
      url: sanBlas.canonical, inLanguage: 'es-ES',
      mainEntity: { '@id': `${sanBlas.canonical}#servicio` },
      breadcrumb: { '@id': `${sanBlas.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${sanBlas.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
        { '@type': 'ListItem', position: 3, name: 'San Blas-Canillejas', item: sanBlas.canonical },
      ],
    },
  ],
};
