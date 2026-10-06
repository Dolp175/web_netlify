import { business } from './business';
import { businessProvider, serviceHours } from './businessSchema';
import type { Faq } from './faqs';
import type { Service } from './services';

export const managementPage = {
  path: '/servicios/cerrajero_administradores_de_fincas',
  title: 'Cerrajero para administradores de fincas en Madrid',
  h1: 'Cerrajeros para administradores de fincas y comunidades en Madrid',
  description: 'Cerrajería para administradores de fincas y comunidades en Madrid. Coordinamos la incidencia con la comunidad y nos adaptamos a tu forma de gestionar los avisos.',
  canonical: 'https://tucerrajerolocal.com/servicios/cerrajero_administradores_de_fincas',
  email: business.email,
};

export const managementSteps = [
  { title: 'Aviso', content: 'Nos pasas la incidencia, la dirección de la comunidad y, si es posible, una persona de contacto.' },
  { title: 'Contacto', content: 'Con ese contacto, podemos coordinarnos directamente con el presidente, conserje, vecino o persona indicada.' },
  { title: 'Intervención', content: 'Organizamos la intervención y gestionamos el trabajo para que no tengas que intermediar en cada llamada.' },
  { title: 'Resolución', content: 'Nos ocupamos de la incidencia hasta su resolución, coordinando los pasos que pueda necesitar.' },
];

export const managementChannels = [
  { icon: 'mail', title: 'Email', description: 'Envíanos el aviso por correo.', link: { label: managementPage.email, href: `mailto:${managementPage.email}` } },
  { icon: 'phone', title: 'Teléfono', description: 'Cuéntanos la incidencia directamente.', link: { label: business.phone, href: business.phoneHref } },
  { icon: 'whatsapp', title: 'WhatsApp', description: 'Comparte el aviso, el contacto o una foto.', link: { label: 'Escribir por WhatsApp', href: business.whatsappHref } },
  { icon: 'monitor', title: 'Tu aplicación de gestión', description: 'Valoramos cómo encajar los avisos en la aplicación que ya utilizáis.' },
  { icon: 'tools', title: 'Otros sistemas', description: 'Cuéntanos vuestro proceso y acordamos cómo adaptarnos.' },
] as const;

export const ongoingBenefits = [
  { title: 'Una forma de trabajar acordada', description: 'Definimos contigo cómo recibir los avisos y coordinarnos con las comunidades que gestionas.' },
  { title: 'El contacto adecuado en cada finca', description: 'Podemos hablar con la persona que nos indiques para organizar cada intervención.' },
  { title: 'Seguimiento según tus necesidades', description: 'Si necesitas identificar y consultar expedientes, podemos plantear un sistema adaptado a tu administración.' },
];

export const communityServices: readonly Service[] = [
  { title: 'Apertura de puertas', description: 'Recuperar el acceso cuando una puerta no se puede abrir, valorando el tipo de cierre y la situación.', href: '/servicios/apertura_de_puerta', icon: 'door' },
  { title: 'Reparación de cerraduras', description: 'Revisión de mecanismos que se atascan, giran con dificultad o no cierran correctamente.', href: '/servicios/reparacion_de_cerraduras', icon: 'tools' },
  { title: 'Cambio de cerraduras', description: 'Valorar la sustitución de bombillos o cerraduras según el desgaste, los daños o las necesidades de acceso.', href: '/servicios/cambio_de_cerradura', icon: 'lock' },
  { title: 'Amaestramiento de bombillos', description: 'Organizar llaves y permisos para varios accesos de la comunidad, según la configuración necesaria.', href: '/servicios/amaestramiento_de_bombillos', icon: 'key' },
  { title: 'Cerraduras inteligentes', description: 'Asesoramiento e instalación de sistemas de acceso, previa valoración de compatibilidad y uso.', href: '/servicios/cerraduras_inteligentes', icon: 'smart-lock' },
];

export const managementFaqs: readonly Faq[] = [
  { question: '¿Tengo que coordinar cada llamada con la comunidad?', answerHtml: '<p>Si nos facilitas un contacto de la comunidad, podemos coordinarnos directamente con el presidente, conserje, vecino o persona indicada. Organizamos la intervención y gestionamos el trabajo hasta su resolución para reducir las gestiones del administrador.</p>' },
  { question: '¿Cómo puedo enviar un aviso de cerrajería?', answerHtml: '<p>Puedes escribir a <a href="mailto:info@tucerrajerolocal.com">info@tucerrajerolocal.com</a>, llamar al <a href="tel:+34611754389">611 754 389</a> o utilizar <a href="https://wa.me/34611754389">WhatsApp</a>. Indica la comunidad, qué ocurre y un contacto si quieres que nos coordinemos directamente. Atendemos todos los días de 7:00 a 24:00.</p>' },
  { question: '¿Podéis trabajar con nuestra aplicación de gestión?', answerHtml: '<p>Estamos abiertos a adaptarnos a vuestra forma de trabajar. Contamos con un ingeniero informático y podemos valorar la adaptación de procesos o el desarrollo de sistemas específicos. Primero necesitamos conocer la aplicación y el procedimiento que utilizáis para acordar una solución.</p>' },
  { question: '¿Podemos tener un expediente identificable y consultable por cada aviso?', answerHtml: '<p>Sí, podemos implementar un sistema con ese objetivo. Definimos contigo cómo identificar cada aviso y cómo consultar su seguimiento, según el proceso acordado con tu administración. Es una solución que podemos desarrollar a medida.</p>' },
  { question: '¿Los avisos de comunidades se resuelven siempre en el día?', answerHtml: '<p>Los avisos procedentes de administradores de fincas tienen prioridad. Según nuestra experiencia habitual, aproximadamente el 99 % de los avisos de comunidades se resuelven el mismo día. No es una garantía: excepcionalmente pueden necesitarse materiales, piezas específicas o una segunda intervención.</p>' },
  { question: '¿Podemos contar con vosotros para varias comunidades?', answerHtml: '<p>Sí. Podemos acordar una forma de recibir los avisos y coordinarnos con los contactos de las distintas comunidades que gestiona tu administración en Madrid. Nos adaptamos al proceso que acordemos contigo.</p>' },
];

const providerId = business.id;
const serviceId = `${managementPage.canonical}#servicio`;

export const managementSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    businessProvider,
    {
      '@type': 'Service', hoursAvailable: serviceHours, '@id': serviceId, name: managementPage.h1,
      serviceType: 'Cerrajería para administradores de fincas y comunidades de propietarios',
      description: managementPage.description, url: managementPage.canonical,
      provider: { '@id': providerId }, areaServed: { '@type': 'City', name: 'Madrid' },
      audience: { '@type': 'Audience', audienceType: 'Administradores de fincas y comunidades de propietarios' },
    },
    {
      '@type': 'WebPage', '@id': `${managementPage.canonical}#pagina`,
      url: managementPage.canonical, name: managementPage.title, description: managementPage.description,
      inLanguage: 'es-ES', mainEntity: { '@id': serviceId }, breadcrumb: { '@id': `${managementPage.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${managementPage.canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://tucerrajerolocal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Servicios', item: 'https://tucerrajerolocal.com/#servicios' },
        { '@type': 'ListItem', position: 3, name: 'Administradores y comunidades', item: managementPage.canonical },
      ],
    },
  ],
};
