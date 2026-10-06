import type { Faq } from './faqs';

export const changeCases = [
  { icon: 'key', title: 'Pérdida o robo de llaves', description: 'Si no sabes quién puede tener tus llaves, conviene revisar el acceso. Según el mecanismo instalado, puede bastar con sustituir el bombillo.' },
  { icon: 'door', title: 'Nueva vivienda o cambio de inquilinos', description: 'Al comprar una propiedad o cambiar sus habitantes, valorar el cambio permite decidir qué llaves seguirán dando acceso.' },
  { icon: 'lock', title: 'Desgaste o avería', description: 'Una llave que gira con dificultad o un mecanismo que se atasca merece una revisión. El estado de las piezas ayuda a decidir entre reparar y sustituir.' },
  { icon: 'lock', title: 'Daños o mejora de seguridad', description: 'Si la cerradura ha sido manipulada en un intento de robo, revísala cuanto antes. También puedes consultar opciones para mejorar la seguridad del conjunto.' },
] as const;

export const changeSteps = [
  { title: 'Contacta y explica el motivo', content: 'Indica si has perdido las llaves, has cambiado de vivienda o la cerradura funciona mal. Una fotografía de la puerta y del mecanismo puede ayudar a orientarte.' },
  { title: 'Valora la puerta y la cerradura', content: 'El tipo de puerta, las piezas instaladas y su estado sirven para definir qué conviene sustituir y qué puede conservarse.' },
  { title: 'Consulta el presupuesto previo', content: 'Antes de aceptar, aclara qué incluye la sustitución y qué solución se propone. Puedes solicitar presupuesto sin compromiso.' },
  { title: 'Sustitución si aceptas', content: 'Una vez aceptada la propuesta, se realiza el cambio acordado. Al terminar, comprueba el cierre y el funcionamiento de las llaves.' },
];

export const assessment = [
  { title: 'Tipo de puerta', description: 'La solución debe ser compatible con la puerta y su sistema de cierre.' },
  { title: 'Bombillo y cerradura actuales', description: 'Identificar las piezas permite valorar si basta con cambiar el cilindro o si hay que intervenir en el mecanismo completo.' },
  { title: 'Estado del mecanismo', description: 'El desgaste, los atascos o las señales de manipulación ayudan a determinar el alcance de la intervención.' },
  { title: 'Necesidades de seguridad', description: 'No es lo mismo renovar las llaves que mejorar la protección del conjunto. Explica qué necesitas antes de elegir.' },
];

// El legacy no tenía acordeón. Preguntas organizadas a partir de su contenido y del proyecto existente.
export const changeFaqs: readonly Faq[] = [
  { question: '¿Cada cuánto conviene revisar o cambiar una cerradura?', answerHtml: '<p>Depende del uso, la calidad y las condiciones ambientales. Como orientación general, se recomienda revisar la cerradura cada dos años y valorar su cambio a los 5–7 años. No es un plazo fijo: el estado del mecanismo, una pérdida de llaves o los daños pueden hacer necesaria una revisión antes.</p>' },
  { question: '¿Conviene cambiarla al comprar una vivienda o cambiar de inquilino?', answerHtml: '<p>La adquisición de una vivienda y los cambios de inquilinos o habitantes son motivos para valorar la sustitución. Revisar el sistema permite decidir cómo renovar el acceso y si basta con cambiar el bombillo.</p>' },
  { question: '¿Qué hago si han intentado forzar la cerradura?', answerHtml: '<p>Si ha sido manipulada o dañada durante un intento de robo, conviene revisarla cuanto antes y valorar su sustitución. Evita dar por hecho que sigue en buen estado solo porque todavía permite abrir o cerrar.</p>' },
  { question: '¿Cómo contacto con Tu Cerrajero Local?', answerHtml: '<p>Puedes llamar al <a href="tel:+34611754389">611 754 389</a> todos los días de 7:00 a 24:00. Fuera de ese horario, escribe por <a href="https://wa.me/34611754389">WhatsApp</a> o a <a href="mailto:info@tucerrajerolocal.com">info@tucerrajerolocal.com</a> y te responderemos lo antes posible.</p>' },
];
