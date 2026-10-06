import type { Faq } from './faqs';

// Ampliación editorial explicativa. No añade compromisos comerciales.
export const openingCases = [
  { icon: 'door', title: 'La puerta se ha cerrado de golpe', description: 'Si las llaves se han quedado dentro, indica si la puerta solo está cerrada de resbalón o si tiene vueltas de llave. Esa diferencia ayuda a valorar la apertura.' },
  { icon: 'key', title: 'Has perdido las llaves', description: 'Además de recuperar el acceso, conviene valorar quién podría tener las llaves perdidas y si necesitas cambiar el bombillo para controlar de nuevo el acceso.' },
  { icon: 'lock', title: 'La llave no gira o se ha roto', description: 'Una llave atascada o una cerradura bloqueada necesita una valoración. Evita seguir forzando el mecanismo y explica qué ocurre al intentar abrir.' },
] as const;

export const requestSteps = [
  { title: 'Cuéntanos qué ocurre', content: 'Indica dónde está la puerta y si se ha cerrado de golpe, has perdido las llaves o la cerradura no responde. Puedes enviar una foto por WhatsApp.' },
  { title: 'Consulta el presupuesto', content: 'Pide orientación sobre la apertura y el coste antes de realizar el servicio. Explica si hay una llave puesta por dentro o si la puerta tiene vueltas echadas.' },
  { title: 'Valora la solución', content: 'La técnica depende de la puerta y de la cerradura. Si la apertura requiere sustituir alguna pieza, consulta qué se va a cambiar y comprueba el funcionamiento al terminar.' },
];

export const customerAdvice = [
  { title: 'No fuerces la llave', description: 'Si ofrece resistencia, evita insistir o usar alicates: podrías romperla dentro del bombillo.' },
  { title: 'Envía una foto útil', description: 'Una imagen de la puerta y de la cerradura ayuda a explicar el problema. Evita incluir personas o documentos.' },
  { title: 'Describe cómo quedó cerrada', description: 'Distingue entre una puerta cerrada de golpe y una cerradura con vueltas de llave. No intentes desmontarla.' },
];

export const openingMethods = [
  { title: 'Apertura de puerta, método del resbalón', content: 'También conocido como «tarjetazo», permite actuar sobre el pestillo en las puertas que admiten esta técnica. Es una opción de apertura sin daños que debe valorar y realizar un profesional.' },
  { title: 'Apertura de puerta con rotura', content: 'Con las vueltas echadas, puede ser necesario intervenir sobre el bombillo. En estos casos se sustituye el bombillo y, en ocasiones, el escudo protector. Abrir la puerta no implica necesariamente cambiar toda la cerradura.' },
  { title: 'Abrir una puerta sin llaves con otros métodos', content: 'Existen otras técnicas, como ganzúas, bumping, impresión o extracción. Su elección depende de la cerradura y requiere conocimientos profesionales; no todas sirven para cualquier puerta.' },
];

// Preguntas nuevas que organizan información ya presente en el cuerpo legacy.
// No se presentan como FAQs extraídas literalmente de la página antigua.
export const openingFaqs: readonly Faq[] = [
  { question: '¿Se puede abrir la puerta sin dañarla?', answerHtml: '<p>La apertura sin daños depende de la puerta, la cerradura y de cómo haya quedado cerrada. El método del resbalón es una de las opciones que puede valorar el cerrajero. Si hace falta una apertura con rotura, puede ser necesario sustituir el bombillo y, en algunos casos, el escudo protector.</p>' },
  { question: '¿Es necesario cambiar la cerradura después de abrir?', answerHtml: '<p>No siempre. Depende del estado del mecanismo y del método de apertura. En Tu Cerrajero Local contamos con bombillos y cerraduras para ofrecer el cambio si lo necesitas o lo deseas. Puedes consultar también nuestro <a href="/servicios/cambio_de_cerradura">servicio de cambio de cerraduras</a>.</p>' },
  { question: '¿Cómo puedo contactar fuera del horario de llamadas?', answerHtml: '<p>Atendemos llamadas de 7:00 a 24:00, todos los días. Fuera de ese horario puedes escribir por <a href="https://wa.me/34611754389">WhatsApp</a> o al correo <a href="mailto:info@tucerrajerolocal.com">info@tucerrajerolocal.com</a> y te responderemos lo antes posible.</p>' },
];
