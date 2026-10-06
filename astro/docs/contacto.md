# Contacto y presupuesto

## Legacy e integración

Se mantiene `/presupuesto/contacto` y su canonical. Se sustituye el title genérico «Contacto Cerrajero Madrid» por «Contacto y presupuesto | Tu Cerrajero Local» y se describe la finalidad de contacto, sin competir con la home. Un único H1, ContactPage y breadcrumb acompañan los datos ProfessionalService existentes; no se representa el domicilio legal como establecimiento visitable ni se publica la dirección exacta en esta página.

La página legacy cargaba `footer.html` con jQuery. Ese footer contenía un formulario POST a `https://formsubmit.co/info@tucerrajerolocal.com`, con `name`, `email` y `message` obligatorios en HTML. Sin embargo, utilizaba `novalidate` sin implementar la validación. No tenía estados propios de envío/error ni consentimiento en el formulario. Su `_next` apuntaba a `/gracias`, cuando el archivo existente es `/presupuesto/gracias.html`.

Se conserva FormSubmit y el destinatario, mediante su endpoint AJAX documentado. No se crea backend, no hay secretos ni nuevas dependencias. El nuevo formulario permanece en Contacto; se reutiliza el footer global sin formularios. No se migra la página de gracias: el resultado se muestra en la misma página y no depende de parámetros de URL.

Documentación consultada:

- https://formsubmit.co/ajax-documentation
- https://formsubmit.co/documentation
- https://formsubmit.co/help

## Campos y comportamiento

Nombre y mensaje obligatorios. Teléfono o email: basta uno; si se rellenan ambos, ambos deben tener un formato válido. Se permiten números internacionales. Labels, autocomplete, teclado adecuado, ayuda asociada, resumen de errores con enlaces al campo y `aria-invalid`. Sin archivos: las fotografías se dirigen a WhatsApp.

No se pide aceptar la política de privacidad ni consentir el tratamiento necesario para responder a la solicitud. Las solicitudes de presupuesto se atienden como medidas precontractuales solicitadas por el interesado (artículo 6.1.b RGPD); las consultas generales se atienden sobre el interés legítimo en responder a la petición (artículo 6.1.f). El formulario muestra una primera capa informativa sobre responsable, finalidad, base jurídica, proveedores y derechos, con enlaces a `/legal/politica_privacidad` y su apartado `#proveedores`.

El responsable se obtiene de `legalIdentity.name`: Patrick Martínez Joyeux, que opera como Tu Cerrajero Local. Los derechos pueden solicitarse por `info@tucerrajerolocal.com`. Se ha retirado el campo `privacy` de HTML, tipos, validación, lectura de valores y payload. El POST no fabrica una declaración de aceptación. El consentimiento de cookies sigue siendo independiente y no condiciona el envío.

La distinción entre información y consentimiento sigue la [FAQ de la AEPD sobre la cláusula de privacidad](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/6-el-deber-de-informacion/FAQ-0248-sobre-si-el-usuario-tiene-que-dar-consentimiento-a-clausula-de-privacidad).

La validación se ejecuta antes del POST y se actualiza tras el primer intento. El botón y campos se bloquean durante el envío para evitar duplicados. Se conservan los datos ante error. Timeout de 20 segundos, sin reenvíos automáticos, cookies ni redirecciones. En un fallo de red se comunica que el envío no pudo confirmarse, no que nunca llegó.

El estado de éxito exige HTTP correcto y JSON con `success` positivo y mensaje no vacío; rechaza activación, verificación, CAPTCHA y errores. No afirma recepción en la bandeja de entrada. El honeypot `_honey` se envía vacío y se bloquea localmente si contiene datos; nunca genera un éxito ficticio. El endpoint AJAX no necesita interfaz CAPTCHA y se conserva `_captcha=false` como instrucción explícita al proveedor. Esta protección no sustituye la protección del proveedor contra peticiones hechas fuera de la UI.

Sin JavaScript se deshabilita el formulario y se muestran alternativas reales (teléfono, WhatsApp, email), evitando un envío sin comprobar el método de respuesta. Ningún dato se guarda en localStorage ni se envía antes de pulsar el botón.

La medición central conserva `#contact-phone-main`, `#contact-whatsapp-main`, `#contact-email-main`, `#contact-form`, `#contact-submit`, `data-contact` y `data-state`. El formulario emite estados de inicio, envío confirmado o error sin incluir valores introducidos. La capa global decide su envío según el consentimiento vigente; no se emite éxito al pulsar el botón. El atributo `data-clarity-mask="true"` protege explícitamente todo el formulario. Esta revisión informativa no cambia el sistema de consentimiento ni los eventos de medición; véase `docs/tracking-consent.md`.

## Diseño y referencias

Se reutilizan ServiceLayout (solo la estructura común de cabecera/main/footer), Icon y los datos de negocio existentes. Se crea ContactForm con validación y envío separados en TypeScript. La página compone un canal telefónico destacado, WhatsApp, una fila secundaria email/formulario y un formulario con guía lateral. No utiliza la composición editorial municipal.

Se inspeccionaron `paginasamedida/src/pages/contacto.astro`, ContactForm, FeatureCard, PlatformCard, BlogCallout, BlogComparison, BlogSteps y BlogTOC. Se adaptaron los labels/campos emparejados de ContactForm y el acento lateral de BlogCallout; no se copiaron sus promesas de respuesta, gradientes, tracking ni condiciones comerciales.

## Validación y pendiente antes de producción

Las pruebas de `tests/contactSubmission.test.mjs` no contactan a FormSubmit: verifican teléfono/email, mensajes vacíos, límites, honeypot, payload, respuestas negativas, activación, JSON inválido, timeout y confirmación positiva. Comprueban expresamente que una solicitud válida sin campo de consentimiento puede enviarse y que ningún dato de aceptación se añade al POST, incluso si llega una propiedad antigua en el objeto de entrada. También comprueban la ausencia de la casilla en el componente y la conservación del masking.

La validación inicial de la página utilizó una copia temporal del HTML construido y un receptor local de pruebas: escritorio a 1440 px y móviles de 390 y 320 px; orden de tabulación, envío con Enter, bloqueo durante envío, confirmación positiva con teléfono solo y error con email solo manteniendo el mensaje. También se rechazó una activación pendiente aunque la respuesta incluyera `success=true`. Esas respuestas controladas no prueban la entrega real de correo. En la revisión legal del 2 de octubre de 2026 se comprobó de nuevo la primera capa a 1440, 390 y 320 px, el enlace a privacidad y sus proveedores, la validación vacía y el foco desde el resumen de errores. Con las categorías opcionales rechazadas, el formulario y los enlaces de contacto permanecen disponibles. No se realizaron envíos al destinatario real; las respuestas positivas y negativas se cubren mediante las pruebas automatizadas con un transporte simulado.

FormSubmit no documenta un endpoint sandbox/dry-run ni un contrato exhaustivo de respuesta AJAX. Enviar desde localhost al endpoint real sigue generando correos de producción o de activación. No se ha realizado ese envío. Antes de publicar, comprobar con una consulta controlada la activación del destinatario/dominio y recepción en `info@tucerrajerolocal.com`, tanto con teléfono solo como con email. El proveedor puede requerir confirmación del destinatario; no se puede verificar esa activación desde el código.

FormSubmit y el servicio de correo intervienen en el tratamiento de los datos del formulario. El titular ha confirmado Namecheap como proveedor de correo; quedan por documentar el producto concreto y sus condiciones contractuales. La documentación disponible de FormSubmit no permite dar por verificadas sus condiciones de encargo de tratamiento ni las garantías aplicables a posibles transferencias internacionales. No se afirma que exista un DPA firmado, que todos los datos permanezcan en la UE ni que se hayan verificado garantías contractuales concretas. Estos puntos deben resolverse y reflejarse en el inventario legal antes de publicar; la primera capa remite a `/legal/politica_privacidad#proveedores` para el detalle.
