import type { Faq } from './faqs';

// Funciones descritas en el legacy: su disponibilidad depende del modelo y de la instalación.
export const accessMethods = [
  { icon: 'mobile', title: 'Desde el móvil', description: 'Control mediante un smartphone o tablet compatible. La conexión y el alcance dependen del sistema elegido.' },
  { icon: 'code', title: 'Con un código', description: 'Acceso mediante un código digital en los modelos que lo incorporan. Algunos permiten códigos temporales para visitas.' },
  { icon: 'fingerprint', title: 'Con la huella', description: 'Identificación mediante huella dactilar si la cerradura dispone de lector compatible con esa función.' },
] as const;

export const smartLockCases = [
  { icon: 'door', title: 'Tu vivienda, en el día a día', description: 'Si quieres reducir el uso de llaves físicas y valorar otra forma de entrar, conviene elegir el sistema según tu puerta y quién la utiliza.' },
  { icon: 'key', title: 'Visitas y estancias', description: 'Para familiares, invitados o viviendas turísticas, puede ser útil facilitar el acceso sin estar presente, si el modelo y la conexión lo permiten.' },
  { icon: 'lock', title: 'Oficinas y negocios', description: 'Cuando necesitas organizar la entrada de usuarios o personal de mantenimiento y valorar cómo controlar los accesos.' },
] as const;

export const installationChecks = [
  { title: 'Puerta y cerradura actual', description: 'Tipo de puerta, estado del cierre y bombillo instalado. La solución debe encajar con el conjunto existente.' },
  { title: 'Compatibilidad y conexión', description: 'Dispositivos que utilizas, conexión disponible e integración deseada. Bluetooth, Wi-Fi y Z-Wave no son intercambiables ni están presentes en todos los modelos.' },
  { title: 'Quién necesita entrar', description: 'Uso habitual, visitas y necesidad de acceso a distancia. Definirlo ayuda a elegir funciones que resulten útiles.' },
];

export const installationConsiderations = [
  { title: 'Alimentación y mantenimiento', description: 'Valorar cómo se alimenta el dispositivo y qué requiere su mantenimiento, incluido el cambio de baterías cuando corresponda.' },
  { title: 'Coste del conjunto', description: 'La instalación y el mantenimiento pueden tener un coste mayor que una solución tradicional. Se concreta la propuesta antes de realizar el trabajo.' },
  { title: 'Seguridad de la conexión', description: 'Un dispositivo conectado también requiere cuidar la seguridad de la red y de su configuración. La tecnología no elimina todos los riesgos.' },
];

export const smartLockSteps = [
  { title: 'Cuéntanos qué necesitas', content: 'Indica si es para una vivienda o un negocio, quién la utilizará y qué forma de acceso te interesa.' },
  { title: 'Valoramos la instalación', content: 'Revisamos la puerta, la cerradura y la compatibilidad. Una foto por WhatsApp puede ayudar a orientar la consulta.' },
  { title: 'Propuesta y presupuesto', content: 'Te explicamos la opción planteada, sus funciones y el presupuesto previo y sin compromiso.' },
  { title: 'Instalación si aceptas', content: 'Si decides seguir adelante, se realiza la instalación acordada. También puedes consultar el mantenimiento del sistema.' },
];

export const accessManagement = [
  { title: 'Facilitar la entrada', description: 'Hay sistemas que permiten dar acceso a familiares, visitantes o mantenimiento aunque no estés en la propiedad.' },
  { title: 'Consultar la actividad', description: 'Algunos modelos permiten monitorizar accesos y recibir alertas. Conviene confirmar qué información ofrecen y cómo se consulta.' },
  { title: 'Valorar el cierre automático', description: 'Es otra función presente en determinados modelos. Su disponibilidad y configuración se revisan para cada instalación.' },
];

// No había FAQ propia. Respuestas basadas en el legacy y en la FAQ real de la home.
export const smartLockFaqs: readonly Faq[] = [
  { question: '¿Se puede instalar una cerradura inteligente en cualquier puerta?', answerHtml: '<p>No todos los modelos son compatibles con todas las puertas, cerraduras o dispositivos. Primero se valora el conjunto instalado y si hacen falta adaptaciones o un <a href="/servicios/cambio_de_cerradura">cambio de bombillo o cerradura</a>.</p>' },
  { question: '¿Puedo abrir con el móvil o con un código?', answerHtml: '<p>Existen modelos con acceso desde el móvil, códigos digitales o huella dactilar, pero no todos reúnen esas funciones. También hay diferencias entre el acceso desde cerca y el control a distancia, que depende del sistema y de la conexión.</p>' },
  { question: '¿Qué pasa si se agota la batería? ¿Hace falta un bombillo de doble embrague?', answerHtml: '<p>La respuesta depende del dispositivo y de la cerradura instalada. Antes de elegirlo, hay que valorar la alimentación, el mantenimiento y la alternativa de apertura con llave física. Puede ser recomendable un bombillo de doble embrague, siempre que sea compatible; su necesidad y funcionamiento se comprueban para cada instalación.</p>' },
  { question: '¿Puede servir para una oficina o una vivienda turística?', answerHtml: '<p>Sí, son usos que se pueden valorar. El acceso desde el móvil, los códigos temporales o la apertura a distancia pueden ayudar a organizar entradas, cuando el modelo elegido y su configuración lo permiten.</p>' },
  { question: '¿Ofrecéis instalación y mantenimiento en Madrid?', answerHtml: '<p>En Tu Cerrajero Local ofrecemos asesoramiento, instalación y mantenimiento de cerraduras inteligentes para hogares y negocios. Puedes llamar al <a href="tel:+34611754389">611 754 389</a> o escribir por <a href="https://wa.me/34611754389">WhatsApp</a> para consultar tu caso y pedir presupuesto sin compromiso.</p>' },
];
