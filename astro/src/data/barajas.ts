import { businessProvider, serviceHours } from './businessSchema';
import type { Faq } from './faqs';

// Los tres metadatos y la URL se conservan literalmente de zonas/barajas.html.
export const barajas = {
  title: 'Cerrajero Barajas',
  description: 'Tu Cerrajero Local en Barajas.',
  canonical: 'https://tucerrajerolocal.com/zonas/barajas',
} as const;

export const barajasSources = {
  neighborhoods: 'https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Barajas/Barajas/?vgnextchannel=4952ca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=4ada8361bc3c4810VgnVCM2000001f4a900aRCRD',
  adjacent: 'https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf',
} as const;

// Alameda de Osuna completa los cuatro barrios que ya enumeraba el legacy.
export const barajasNeighborhoods = ['Alameda de Osuna', 'Aeropuerto', 'Casco Histórico de Barajas', 'Timón', 'Corralejos'] as const;

export const barajasNeeds = [
  { icon: 'door', title: 'Abrir una puerta cuando no puedes entrar', description: 'Apertura de puertas de viviendas, locales y accesos comunitarios. Si la puerta se ha cerrado con las llaves dentro o no consigues abrir, cuéntanos cómo ha ocurrido.', label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta' },
  { icon: 'tools', title: 'Revisar un cierre que empieza a fallar', description: 'Reparación de cerraduras y bombillos de viviendas, portales y accesos a garajes o trasteros. Si la llave cuesta girar o el cerrojo se atasca, se comprueba si conviene reparar o sustituir el mecanismo.', label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras' },
  { icon: 'lock', title: 'Instalar una cerradura o renovar la existente', description: 'Cambio de cerraduras y bombillos por desgaste, pérdida de llaves o mudanza. También puedes consultar un cerrojo adicional para la puerta de entrada, según la instalación actual.', label: 'Cambio de cerraduras', href: '/servicios/cambio_de_cerradura' },
  { icon: 'key', title: 'Simplificar las llaves de varios accesos', description: 'En portales, garajes, trasteros u oficinas, el amaestramiento permite organizar qué puertas abre cada llave. La configuración depende de los accesos y los permisos necesarios.', label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
  { icon: 'smart-lock', title: 'Instalar una cerradura inteligente', description: 'Para tu casa u oficina, revisamos la puerta, la instalación actual y las funciones que necesitas antes de proponer una opción.', label: 'Cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes' },
] as const;

export const barajasSteps = [
  { title: 'Describe el aviso', content: 'Dinos la dirección y si puedes abrir y cerrar. Una foto de la cerradura por WhatsApp puede ayudar a orientar la consulta.' },
  { title: 'Valoramos la solución', content: 'Revisamos el cierre para decidir si conviene reparar, cambiar el bombillo o plantear una instalación nueva.' },
  { title: 'Aceptas antes de empezar', content: 'Te explicamos el trabajo propuesto y el coste. La intervención se realiza cuando aceptas el presupuesto.' },
] as const;

export const barajasNearby = {
  id: 'distritos-colindantes',
  title: 'También atendemos junto a Barajas',
  description: 'Consulta el servicio en Hortaleza y San Blas-Canillejas, los dos distritos colindantes.',
  featured: [
    { label: 'Hortaleza', href: '/zonas/hortaleza' },
    { label: 'San Blas-Canillejas', href: '/zonas/san_blas' },
  ],
  remaining: [],
  expandLabel: '',
  collapseLabel: '',
};

// El legacy no tenía FAQ. Se responden con cobertura verificada y servicios documentados.
export const barajasFaqs: readonly Faq[] = [
  { question: '¿Trabajáis también en Alameda de Osuna?', answerHtml: '<p>Sí. Atendemos viviendas, comunidades y negocios en Alameda de Osuna, además del resto de Barajas. Indícanos la dirección y qué necesitas al contactar.</p>' },
  { question: '¿Puedo consultar una cerradura que todavía abre, pero funciona mal?', answerHtml: '<p>Sí. No hace falta esperar a que deje de abrir. Si la llave se atasca, cuesta girar o el cierre funciona de forma irregular, podemos valorar su estado. Evita forzarla mientras tanto; la revisión permite decidir si conviene reparar o sustituir alguna pieza.</p>' },
  { question: '¿Puedo pedir orientación antes de instalar una cerradura nueva?', answerHtml: '<p>Sí. Cuéntanos si quieres renovar unas llaves, añadir un cerrojo o instalar una cerradura inteligente. Revisamos qué opción encaja con la puerta y el uso que necesitas. Puedes <a href="/presupuesto/contacto">consultarnos sin compromiso</a> antes de decidir.</p>' },
];

// Proveedor global, sin establecimiento físico en Barajas.
const provider = businessProvider;
const district = {
  '@type': 'AdministrativeArea', '@id': `${barajas.canonical}#distrito`, name: 'Distrito de Barajas, Madrid',
  containedInPlace: { '@type': 'City', name: 'Madrid' },
  containsPlace: barajasNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })),
};
export const barajasSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    provider,
    district,
    { '@type': 'Service', hoursAvailable: serviceHours, '@id': `${barajas.canonical}#servicio`, name: 'Cerrajería en Barajas', serviceType: 'Apertura, instalación y reparación de cerraduras', description: 'Servicio de cerrajería para viviendas, comunidades y negocios en los cinco barrios del distrito de Barajas, Madrid.', url: barajas.canonical, provider: { '@id': provider['@id'] }, areaServed: { '@id': district['@id'] } },
    { '@type': 'WebPage', '@id': `${barajas.canonical}#pagina`, name: barajas.title, description: barajas.description, url: barajas.canonical, inLanguage: 'es-ES', mainEntity: { '@id': `${barajas.canonical}#servicio` }, breadcrumb: { '@id': `${barajas.canonical}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${barajas.canonical}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
      { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
      { '@type': 'ListItem', position: 3, name: 'Barajas', item: barajas.canonical },
    ] },
  ],
};
