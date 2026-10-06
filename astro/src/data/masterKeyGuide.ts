import type { Faq } from './faqs';

export const masterKeyCases = [
  { icon: 'door', title: 'Comunidades de propietarios', description: 'Organizar el acceso a portal, garaje o trasteros, manteniendo los accesos privados de cada vecino según el plan acordado.' },
  { icon: 'lock', title: 'Oficinas y locales', description: 'Dar acceso a las zonas necesarias para cada persona y prever una llave general para quien deba acceder al conjunto.' },
  { icon: 'key', title: 'Viviendas con varios accesos', description: 'Valorar una sola llave para puerta principal, acceso trasero, garaje o cobertizo. Si todos los permisos son iguales, puede encajar un igualamiento.' },
] as const;

export const masterKeySteps = [
  { title: 'Identificar los accesos', content: 'Haz una lista de puertas y de los bombillos instalados. Conviene distinguir las zonas comunes de las privadas.' },
  { title: 'Definir los permisos', content: 'Indica qué puertas necesita abrir cada persona o grupo y quién debe disponer de una llave general.' },
  { title: 'Valorar la configuración', content: 'Se revisa la viabilidad del sistema y qué elementos pueden aprovecharse o sustituirse antes de concretar el presupuesto.' },
  { title: 'Instalación y entrega', content: 'Con la propuesta aceptada, se prepara la configuración acordada. La entrega debe dejar claro qué accesos corresponde abrir a cada llave.' },
];

export const masterKeyBenefits = [
  { title: 'Menos llaves que llevar', description: 'Una misma llave puede reunir los accesos que necesitas, según la configuración.' },
  { title: 'Permisos organizados', description: 'Cada llave abre las puertas asignadas; compartir un sistema no significa compartir todos los accesos.' },
  { title: 'Comodidad en el uso diario', description: 'Un plan claro facilita identificar qué llave corresponde a cada persona y a cada zona.' },
];

// El legacy no contenía FAQ. Estas preguntas ordenan su explicación y sus casos de uso.
export const masterKeyFaqs: readonly Faq[] = [
  { question: '¿Todos los usuarios pueden abrir todas las puertas?', answerHtml: '<p>No. En un amaestramiento se define qué puertas abre cada llave. Una llave general puede acceder al conjunto previsto, mientras que las llaves de grupo o individuales tienen accesos más limitados.</p>' },
  { question: '¿Una llave puede abrir mi vivienda y las zonas comunes?', answerHtml: '<p>Es uno de los casos planteados para comunidades: combinar los accesos privados de cada vecino con los comunes, como portal, garaje o trasteros. Hay que valorar los bombillos y diseñar los permisos; no implica que esa llave abra las viviendas de los demás.</p>' },
  { question: '¿Se pueden conservar las llaves al cambiar una puerta común?', answerHtml: '<p>Un sistema planificado puede permitir sustituir el bombillo de una puerta común manteniendo las llaves previstas. Hay que comprobar que la nueva pieza encaja en la configuración; no debe darse por hecho que cualquier bombillo sirve.</p>' },
  { question: '¿Cómo solicito asesoramiento sobre el amaestramiento?', answerHtml: '<p>Puedes llamar al <a href="tel:+34611754389">611 754 389</a> todos los días de 7:00 a 24:00 y explicar qué accesos necesitas organizar. Fuera de ese horario puedes escribir por <a href="https://wa.me/34611754389">WhatsApp</a> o a <a href="mailto:info@tucerrajerolocal.com">info@tucerrajerolocal.com</a>; te responderemos lo antes posible.</p>' },
];
