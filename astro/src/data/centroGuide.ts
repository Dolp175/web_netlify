import type { Faq } from './faqs';
import { centro } from './centro';
import { businessProvider, serviceHours } from './businessSchema';

export const centroSources = {
  neighborhoods: 'https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Carabanchel/Planes-Integrales-de-Barrio/?idCapitulo=11016479&vgnextchannel=a48aca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=1c510ca52df44810VgnVCM1000001d4a900aRCRD',
  adjacent: 'https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf',
};

export const centroNeighborhoods = ['Palacio', 'Embajadores', 'Cortes', 'Justicia', 'Universidad', 'Sol'] as const;
export const centroAliases = [
  { name: 'Lavapiés', neighborhood: 'Embajadores', source: 'https://diario.madrid.es/centro/2018/07/25/comienzan-las-obras-del-plan-de-renaturalizacion-en-el-entorno-de-lavapies/' },
  { name: 'Chueca', neighborhood: 'Justicia', source: 'https://diario.madrid.es/blog/notas-de-prensa/un-nuevo-chueca-para-vivir-mejor/' },
  { name: 'Malasaña', neighborhood: 'Universidad', source: 'https://www.madrid.es/UnidadesDescentralizadas/Sostenibilidad/Ruido/ZonProtec/ZPAE/ZPAECentro/ZPAECentro2012/MemoriaZPAECentrodefinit.pdf' },
] as const;

export const centroNeeds = [
  { icon: 'door', title: 'Te has quedado fuera', description: 'Puerta cerrada de golpe o un acceso que no puedes abrir. Indica si la llave se ha quedado dentro y si puedes entrar al edificio.', label: 'Apertura de puertas', href: '/servicios/apertura_de_puerta' },
  { icon: 'tools', title: 'La cerradura falla', description: 'La llave gira con dificultad, el cierre se atasca o no responde como antes. Se valora el mecanismo antes de decidir la solución.', label: 'Reparación de cerraduras', href: '/servicios/reparacion_de_cerraduras' },
  { icon: 'lock', title: 'Necesitas renovar la cerradura', description: 'Por pérdida de llaves, cambio de ocupantes o desgaste. Revisamos si conviene cambiar el bombillo o el conjunto.', label: 'Cambio de cerraduras', href: '/servicios/cambio_de_cerradura' },
  { icon: 'key', title: 'Quieres organizar varios accesos', description: 'Una comunidad o un inmueble con distintas puertas puede necesitar un plan de llaves y permisos.', label: 'Amaestramiento de bombillos', href: '/servicios/amaestramiento_de_bombillos' },
  { icon: 'smart-lock', title: 'Estás valorando un acceso inteligente', description: 'Asesoramiento e instalación según la puerta y el uso. Las funciones y la compatibilidad se revisan en cada caso.', label: 'Cerraduras inteligentes', href: '/servicios/cerraduras_inteligentes' },
] as const;

export const centroSteps = [
  { title: 'Ubicamos el aviso', content: 'Dinos la calle y el número en Centro. Añade portal, planta o local y un teléfono de contacto.' },
  { title: 'Entendemos qué ocurre', content: 'Explica qué puerta falla y si puedes acceder al inmueble. Una foto de la cerradura por WhatsApp puede ayudar.' },
  { title: 'Valoramos la intervención', content: 'Se revisa la situación y se explica la solución y el presupuesto antes de realizar el trabajo.' },
  { title: 'Realizamos el trabajo acordado', content: 'Si aceptas la propuesta, se realiza la apertura, reparación o instalación que corresponda.' },
];

export const centroProfiles = [
  { icon: 'door', title: 'Viviendas', description: 'Apertura de puertas de entrada, cambio de cerraduras y bombillos por pérdida de llaves, reparación de cierres atascados e instalación de cerrojos adicionales.' },
  { icon: 'building', title: 'Comunidades de propietarios', description: 'Reparación y cambio de cerraduras y bombillos en portales, puertas comunitarias y accesos a garajes y trasteros. Amaestramiento para organizar las llaves de los accesos comunes.', link: { label: 'Conoce nuestro servicio para administradores y comunidades', href: '/servicios/cerrajero_administradores_de_fincas' } },
  { icon: 'lock', title: 'Locales y negocios', description: 'Apertura, cambio y reparación de cerraduras en puertas de acceso a locales y oficinas. Amaestramiento de accesos interiores para organizar qué llaves abren cada despacho o zona de trabajo.' },
] as const;

export const nearbyDistricts = [
  { label: 'Chamberí', href: '/zonas/chamberi' },
  { label: 'Salamanca', href: '/zonas/salamanca' },
  { label: 'Retiro', href: '/zonas/retiro' },
  { label: 'Arganzuela', href: '/zonas/arganzuela' },
  { label: 'Latina', href: '/zonas/latina' },
  { label: 'Moncloa-Aravaca', href: '/zonas/moncloa' },
] as const;

// FAQs nuevas basadas en la cobertura existente, geografía municipal verificada y servicio ya descrito.
export const centroFaqs: readonly Faq[] = [
  { question: '¿En qué barrios del distrito Centro trabajáis?', answerHtml: '<p>Trabajamos en Palacio, Embajadores, Cortes, Justicia, Universidad y Sol, atendiendo avisos de viviendas, comunidades y negocios.</p>' },
  { question: '¿También atendéis en Lavapiés, Chueca o Malasaña?', answerHtml: '<p>Sí. Atendemos avisos en Lavapiés, Chueca, Malasaña y el resto de zonas del distrito Centro. Indícanos la dirección y qué problema tienes para organizar la intervención.</p>' },
  { question: '¿Puedo solicitar un cerrajero urgente en Madrid Centro?', answerHtml: '<p>Sí. Atendemos todos los días de 7:00 a 24:00. Si te has quedado fuera o no puedes cerrar la puerta, llama al <a href="tel:+34611754389">611 754 389</a> y cuéntanos qué ocurre para organizar el servicio.</p>' },
  { question: '¿Qué necesitáis saber cuando os llame?', answerHtml: '<p>Dinos la dirección, qué problema tienes y si puedes entrar al inmueble. Si otra persona va a atender al cerrajero, facilítanos su contacto. También puedes enviarnos una foto de la cerradura por <a href="https://wa.me/34611754389">WhatsApp</a>, sin desmontar nada.</p>' },
  { question: '¿Trabajáis para comunidades y administradores de fincas en Centro?', answerHtml: '<p>Sí. Atendemos incidencias en cerraduras y accesos comunitarios. Si nos facilitas un contacto de la comunidad, podemos coordinarnos directamente con esa persona y ocuparnos del trabajo. Así funciona nuestro <a href="/servicios/cerrajero_administradores_de_fincas">servicio para administradores de fincas y comunidades</a>.</p>' },
  { question: '¿Puedo pedir presupuesto antes de cambiar la cerradura?', answerHtml: '<p>Sí. Te explicamos la solución y el presupuesto antes de empezar, para que decidas si quieres realizar el trabajo. Puedes <a href="/presupuesto/contacto">consultarnos sin compromiso</a>.</p>' },
];

const area = { '@type': 'AdministrativeArea', '@id': `${centro.canonical}#distrito`, name: 'Distrito Centro, Madrid', containedInPlace: { '@type': 'City', name: 'Madrid' }, containsPlace: centroNeighborhoods.map(name => ({ '@type': 'AdministrativeArea', name })) };
export const centroSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    businessProvider,
    area,
    { '@type': 'Service', hoursAvailable: serviceHours, '@id': `${centro.canonical}#servicio`, name: 'Cerrajería en Madrid Centro', serviceType: 'Apertura de puertas, cambio y reparación de cerraduras', description: centro.description, url: centro.canonical, provider: { '@id': businessProvider['@id'] }, areaServed: { '@id': area['@id'] } },
    { '@type': 'WebPage', '@id': `${centro.canonical}#pagina`, name: centro.title, description: centro.description, url: centro.canonical, inLanguage: 'es-ES', mainEntity: { '@id': `${centro.canonical}#servicio` }, breadcrumb: { '@id': `${centro.canonical}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${centro.canonical}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
      { '@type': 'ListItem', position: 2, name: 'Madrid', item: 'https://tucerrajerolocal.com/#zonas-de-trabajo' },
      { '@type': 'ListItem', position: 3, name: 'Centro', item: centro.canonical },
    ] },
  ],
};
