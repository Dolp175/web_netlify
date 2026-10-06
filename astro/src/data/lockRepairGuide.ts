import type { Faq } from './faqs';

export const repairCases = [
  { icon: 'key', title: 'La llave gira con dificultad o no gira', description: 'Notas resistencia al introducirla o girarla. Describe si el fallo es nuevo, se repite o ha ido empeorando.' },
  { icon: 'lock', title: 'La cerradura se atasca', description: 'El mecanismo se bloquea o el cerrojo no se mueve como antes. Conviene valorar su estado antes de seguir accionándolo.' },
  { icon: 'door', title: 'La puerta no cierra correctamente', description: 'El cierre no responde con normalidad o queda a medias. El síntoma ayuda a orientar la revisión, pero no identifica por sí solo la causa.' },
  { icon: 'lock', title: 'Tiene holgura o funciona de forma irregular', description: 'El uso y el desgaste pueden afectar al mecanismo. Si su comportamiento ha cambiado, solicita una valoración.' },
] as const;

export const repairOptions = [
  { icon: 'tools', title: 'Reparar cuando sea viable', description: 'Primero se valora el mecanismo y el alcance del fallo. Si puede recuperarse su funcionamiento, se plantea una reparación acorde con su estado.', note: 'Un atasco o una llave que gira mal no significan automáticamente que haya que cambiar toda la cerradura.' },
  { icon: 'lock', title: 'Sustituir cuando sea necesario', description: 'Si no resulta reparable, hay daños o desgaste que lo aconsejan, se puede valorar la sustitución de las piezas afectadas o de la cerradura.', note: 'La decisión también puede tener en cuenta las necesidades de seguridad. La solución se explica antes de realizar el trabajo.' },
] as const;

export const repairSteps = [
  { title: 'Cuéntanos qué ocurre', content: 'Explica qué notas al abrir o cerrar y desde cuándo sucede. Indica si puedes acceder al inmueble o te has quedado fuera.' },
  { title: 'Envía una foto si ayuda', content: 'Una imagen de la cerradura y de la puerta por WhatsApp puede ayudar a entender tu consulta. No hace falta desmontar nada.' },
  { title: 'Valoramos su estado', content: 'La revisión permite valorar el mecanismo, los daños o el desgaste y si procede plantear reparación o sustitución.' },
  { title: 'Solución y presupuesto previo', content: 'Antes de realizar el trabajo se explica la propuesta y el presupuesto, para que puedas decidir si aceptas.' },
];

export const repairAdvice = [
  'No fuerces la llave si ofrece resistencia.',
  'Evita seguir accionando un mecanismo bloqueado.',
  'Recuerda cuándo empezó el problema y si ocurre siempre.',
  'Si puedes, prepara una foto sin desmontar la cerradura.',
];

export const repairAssessments = [
  { situation: 'Dificultad al girar la llave', assessment: 'Se valora la llave, el bombillo y el estado del mecanismo.', approach: 'Según el resultado, puede plantearse recuperar el funcionamiento o sustituir algún elemento.' },
  { situation: 'Cerrojo inmóvil o cierre irregular', assessment: 'Se revisa cómo responde el conjunto de cerradura y puerta al cerrar.', approach: 'La intervención se propone en función de dónde se encuentre el fallo; no se deduce solo por el síntoma.' },
  { situation: 'Desgaste o daños tras un intento de robo', assessment: 'Se comprueba el alcance de los daños y si el mecanismo sigue en condiciones de uso.', approach: 'Puede valorarse una reparación o el cambio de cerradura si su estado lo aconseja.' },
];

// El legacy no tenía FAQ: preguntas basadas en su contenido y en los servicios existentes.
export const repairFaqs: readonly Faq[] = [
  { question: '¿Siempre se puede reparar una cerradura?', answerHtml: '<p>No se puede asegurar sin valorar su estado. El alcance del daño o el desgaste puede hacer aconsejable la sustitución. En Tu Cerrajero Local ofrecemos reparación y también <a href="/servicios/cambio_de_cerradura">cambio de cerraduras</a> cuando la reparación no sea viable.</p>' },
  { question: '¿Es necesario cambiar todo el mecanismo?', answerHtml: '<p>No necesariamente. Primero hay que identificar el problema y qué elementos están afectados. En algunos casos puede bastar con una reparación o una sustitución parcial; en otros, puede ser preferible cambiar la cerradura.</p>' },
  { question: '¿Qué hago si la llave empieza a atascarse o han forzado la cerradura?', answerHtml: '<p>Evita forzar la llave o insistir sobre el mecanismo bloqueado. Explica cuándo empezó el fallo y solicita una revisión. Si hay daños por un intento de robo, no des por hecho que la cerradura está en buen estado solo porque aún permite abrir.</p>' },
  { question: '¿Cómo puedo solicitar la reparación?', answerHtml: '<p>Llama al <a href="tel:+34611754389">611 754 389</a> todos los días de 7:00 a 24:00. Fuera de horario puedes escribir por <a href="https://wa.me/34611754389">WhatsApp</a> o a <a href="mailto:info@tucerrajerolocal.com">info@tucerrajerolocal.com</a>; te responderemos lo antes posible. Puedes solicitar un presupuesto sin compromiso.</p>' },
];
