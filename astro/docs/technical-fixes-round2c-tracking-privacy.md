# Segunda ronda técnica C — F06 y F07

> **Actualización 23/10/2026 — Clarity:** el comportamiento vigente es [ConsentV2 con recogida sin cookies](./clarity-cookieless-consentv2.md). Las afirmaciones históricas de este documento sobre bloqueo total antes de aceptar, retirada mediante recarga y exclusión de Clarity en contacto quedan sustituidas por esa nota. Google y la protección de URLs/sincronización conservan sus reglas.

Fecha de investigación: **04/10/2026**. Alcance: privacidad del contexto URL y sincronización del consentimiento. Sin despliegue, dependencias nuevas ni cambios de cuentas externas. F01, F02, F16 y F21 quedan fuera.

## Auditoría previa y baseline

Se leyeron la auditoría completa, `tracking-consent.md`, rondas 1/2A/2B, `validation.md`, reglas del proyecto y todos los módulos de tracking, persistencia, interfaz y sus consumidores. Antes de editar, `npm run validate` pasó con **98 tests, 58 páginas, ocho builds negativos y 0 errores/warnings/hints**. Se guardaron fuentes, hashes, los **74 archivos de dist** y los **53 JSON-LD**. Runtime: Node 24.21.0.

### F06: qué recibía cada capa

| Capa | Comportamiento anterior |
| --- | --- |
| GA4 config/vista inicial | `send_page_view:false`; una vista explícita con `page_path` canónico y `send_to`. Sin override de `page_location` ni `page_referrer`: Google podía leer URL/referrer nativos. |
| Google Ads | Configuración de AW solo con permiso publicitario. Contexto nativo, sin labels ni conversiones inventadas. No existía filtro previo de query/hash equivalente al de Clarity. |
| Clarity | Captura nativa de URL y referrer. Gate de parámetros: IDs de clic, source=google y medium=cpc/ppc/paidsearch; anchors del documento. El masking del formulario no oculta URLs. |
| Eventos propios | `contact_*`: ruta canónica, posición, canal, contexto de servicio. GA4 recibe URL canónica sin query/hash y referente vacío; Clarity, nombre de evento. Sin valores de formulario ni identificadores de clic. |
| Campañas | Auto-tagging nativo intacto. Lectura de presencia de IDs/UTM para una etiqueta genérica; ningún valor bruto en almacenamiento o eventos propios. |
| Cuentas externas | Redacción, medición mejorada, destinos vinculados y capacidades de datos aportados no verificadas desde el repositorio. |

El riesgo era **potencial captura automática de parámetros arbitrarios tras consentir**, aunque nuestros eventos estuvieran limpios. No se había observado una filtración real.

### F07: estado anterior

Cada documento mantenía su estado. Releía la cookie por foco, visibilidad, pageshow, eventos propios y caducidad, con un timer de hasta una hora. No notificaba cambios a otras pestañas. Al retirar una categoría cargada se bloqueaban eventos, se notificaba a las APIs, se limpiaba almacenamiento accesible y se recargaba. Esa recarga podía destruir un formulario sin enviar.

## Investigación oficial y decisión sobre URLs

Fuentes consultadas directamente, sin documentación de terceros:

- [Google Ads: evitar PII en URLs](https://support.google.com/google-ads/answer/6389382?hl=en): las etiquetas pueden recoger la URL automáticamente.
- [Parámetros de Google tag](https://support.google.com/google-ads/answer/13438166?hl=en): overrides de location/referrer; `send_page_view:false` no es un apagado universal del SDK.
- [Redacción GA4](https://support.google.com/analytics/answer/13544947?hl=en): funciona en cliente antes de enviar eventos; email por mejor esfuerzo, parámetros seleccionados; no cubre cabeceras HTTP ni otros productos.
- [Auto-tagging](https://support.google.com/google-ads/answer/3095550?hl=en), [BRAID](https://support.google.com/google-ads/answer/10417364?hl=en-GB), [parámetros agregados gad](https://support.google.com/google-ads/answer/16193746?hl=en), [UTM estándar](https://support.google.com/analytics/answer/10917952?hl=en).
- [Límites del masking de Clarity](https://learn.microsoft.com/en-us/clarity/faq#does-clarity-support-masking-url-parameters): el masking URL por soporte no cubre referentes ni enlaces pulsados.

Se descarta sanear únicamente nuestros payloads: no protege el contexto automático. También se descarta sustituir globalmente `page_location` por canonical sin query: la documentación no garantiza conservar así la atribución nativa. No se modifican location, history URL, enlaces ni parámetros de campaña.

**Política adoptada:** gate compartido **antes de cargar cualquiera de los tres SDK**, además del permiso de su categoría. Si hay un contexto no admitido, no se carga ningún proveedor, no se deja una cola de eventos propios pendiente y los canales de contacto siguen funcionando. Se sacrifica medición de esos documentos en lugar de reenviar datos arbitrarios.

### Parámetros admitidos

Lista explícita, sensible a mayúsculas, tras el parseo estándar de URLSearchParams:

- `gclid`, `gbraid`, `wbraid`.
- `gad_source`, `gad_campaignid`, añadidos porque Google los incorpora actualmente a las landings y espera observarlos.
- `utm_id`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_source_platform`, `utm_creative_format`, `utm_marketing_tactic`.

No se admite un wildcard `utm_*`/`gad_*`. Cualquier otra clave, incluso codificada o mezclada con claves permitidas, veta la carga. Por tanto `email`, `phone`, `name`, `q` y cualquier nombre arbitrario están cubiertos sin mantener una blacklist incompleta. No se extraen valores para redacción, eventos o persistencia. Los SDK autorizados pueden capturar nativamente los parámetros admitidos.

La landing debe tener la ruta canónica esperada. Solo admite fragments que correspondan a IDs reales del documento, también al decodificar el fragmento. Credenciales en URL, protocolos ajenos a HTTP(S), URLs malformadas o rutas inesperadas se rechazan.

El referente debe cumplir la misma allowlist de query y no contener fragmento. Si pertenece al origen actual o al dominio canónico, su ruta debe ser una ruta pública conocida por el documento (canonical, raíz o enlace interno presente). Para otro origen solo se admite la raíz, evitando transmitir paths arbitrarios que también podrían contener datos personales. Esto puede excluir referentes legítimos: es una restricción conservadora deliberada, no un rastreo completo de la web remitente.

### Qué protege y qué no certifica

- Una clave UTM permitida **no certifica que su valor no contenga PII**. Quien configura campañas debe usar valores no personales; no se añade una heurística agresiva de texto libre. La redacción de email en GA4 es defensa adicional pendiente de verificar en cuenta.
- La protección se aplica al contexto antes de descargar el SDK y a nuestros eventos. No es un firewall de red ni un saneador de todo el código externo.
- Se reevalúa por hashchange, popstate, foco, visibilidad y sincronización. No se promete impedir toda captura de un SDK ya ejecutado si código ajeno cambia la URL arbitrariamente. El sitio estático no introduce datos de formulario en URLs ni implementa navegación SPA mediante pushState. El replaceState existente solo mantiene estado sin cambiar URL.
- El referente restringido y las URLs mixtas válidas/no válidas pueden quedar sin medición. `gclid` nunca se borra ni se copia a storage/eventos propios; en contextos admitidos Google conserva la lectura nativa. No se ha comprobado la atribución efectiva dentro de la cuenta de Ads.

## Sincronización implementada

`tcl_consent` sigue siendo la única fuente del consentimiento. `createConsentSync` transmite exclusivamente la cadena constante `changed` por BroadcastChannel `tcl-consent`. El receptor relee `persistence.read()`, que valida la cookie y su barrera excepcional de error. No se transmite un consentimiento alternativo ni se acepta una decisión antigua del mensaje.

Sin BroadcastChannel, o si falla, se escribe/borra una señal constante `tcl_consent_signal` en localStorage. No contiene categorías, fecha, ID, URL, campaña o PII. Nunca se lee como estado al iniciar. Un listener storage y un sondeo de 1,5 segundos cubren canales mixtos, restricciones, eventos perdidos y expiración. Los navegadores pueden ralentizar o suspender documentos en background: ese intervalo no es una garantía de tiempo real en una pestaña congelada.

Se mantienen focus, visibilitychange y pageshow. Pagehide cierra el canal, retira su listener y cancela el polling; pageshow lo restablece al volver de BFCache. Recibir una señal no genera otra. Guardar una elección avisa antes de una eventual recarga y relee la cookie; el último valor válido prevalece.

Las concesiones solo inicializan destinos aún no configurados. El script Google compartido y Clarity se insertan una vez por documento. Repetir el mismo estado no repite config, page_view ni comandos de consentimiento.

**Fallo extremo de persistencia:** la barrera local previa sigue impidiendo reactivar una cookie antigua en la pestaña que no puede escribir. La señal avisa también del fallo, por si se eliminó la cookie. Si la cookie antigua es imposible de escribir y borrar, otra pestaña no puede deducir una retirada que no está en la cookie. Convertir el mensaje en una segunda autoridad violaría la arquitectura solicitada. No se oculta ese límite ni se promete persistencia que el navegador impide.

## Retirada: APIs y límite demostrado

[Google documenta](https://developers.google.com/tag-platform/security/guides/privacy) `ga-disable-G-…` para detener envíos y cookies de GA4. Un documento con solo GA4 puede detener y reanudar su medición sin recarga ni duplicar su script/config/vista inicial. No se inventa `ga-disable-AW-…`.

[Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) permite pings sin cookies después de denied. `ads_data_redaction` no es un apagado de red. [Clarity consentv2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2) también puede reiniciar en modo sin cookies. Su [código oficial](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/src/data/metadata.ts) programa un reinicio a 250 ms al retirar; stop no cancela ese timer y puede provocar un envío final. No se usa una API interna como garantía de cese.

Por ello, cuando se retira una categoría que ya cargó Ads o Clarity, el cierre del contexto sigue siendo necesario con la arquitectura simple actual. Las APIs reciben la retirada, nuestros eventos se bloquean primero y se limpia almacenamiento accesible. Ni una recarga revierte requests ya iniciadas ni borra datos recibidos anteriormente.

**Política conservadora aplicada:** los documentos que contienen un formulario ajeno a las preferencias de cookies no cargan Ads ni Clarity. GA4 conserva su categoría y su apagado documentado. La elección global de la cookie no cambia, pero el estado publicitario enviado a Google en esos documentos permanece denied. Las otras páginas conservan sus destinos según consentimiento. Esta opción se comunicó durante la tarea después de consultar preferencias; no se añadió almacenamiento de borradores personales.

Actualmente esta restricción afecta a `/presupuesto/contacto`. La retirada recibida de otra pestaña no recarga contacto ni toca sus campos o una petición de formulario en curso. Es un coste explícito: no habrá grabaciones Clarity ni medición directa del tag Ads en esa página, tampoco si se llega desde una campaña. Las landings comerciales sin formulario conservan el auto-tagging. No se promete medición Ads completa en contacto ni se implementa atribución manual para compensarla.

Se actualiza exclusivamente el aviso técnico del diálogo y un párrafo afectado de cada política de cookies/privacidad. No se reescriben legales, finalidades, datos del titular, proveedores ni contratos. El formulario, su masking defensivo y su transporte permanecen intactos.

## Acciones manuales pendientes en Google

No se ha abierto ni modificado ninguna cuenta.

| Ruta aproximada | Ajuste recomendado | Riesgo cubierto |
| --- | --- | --- |
| GA4 → Administrar → Recogida y modificación de datos → Flujos de datos → flujo web → Eventos → Redactar datos | Activar redacción de email y parámetros personales conocidos (`email`, `mail`, `phone`, `telefono`, `tel`, `name`, `nombre`, etc.); probar con datos ficticios. No redactar indiscriminadamente click IDs necesarios. | Defensa complementaria ante PII, incluido mal uso de un campo de campaña. No sustituye el gate ni protege Ads/Clarity. |
| Flujo web → Medición mejorada → opciones | Revisar/desactivar búsqueda, formularios, clics salientes y vistas por cambios de historial si capturan contexto o duplican nuestros eventos. | Capturas automáticas fuera de `contact_*`. |
| Administrar → Recogida de datos → Datos proporcionados por usuarios; flujo → Configurar ajustes de etiqueta → Permitir capacidades de datos proporcionados por usuarios | Ambos desactivados; revisar Google signals y destinos vinculados. | No recoger campos personales ni activar destinos no aprobados. |
| Ads → Administrador → Configuración de cuenta → Etiquetado automático | Mantener habilitado; probar una landing real con el gate. | Conservación de atribución. |
| Ads → Configuración de cuenta/campaña/anuncio → Seguimiento → Sufijo de URL final | Solo UTM e IDs técnicos aprobados, sin datos de contacto/clientes. Revisar parámetros adicionales antes de usarlos. | Evitar PII bajo claves permitidas y pérdida de medición por claves desconocidas. |
| Ads → Objetivos/Conversiones y ajustes de Google tag | Verificar que no se habilitan conversiones mejoradas, personalización ni destinos ajenos. Sin crear labels en esta tarea. | Envíos de datos aportados y medición no autorizada por configuración remota. |

Referencias adicionales: [medición mejorada](https://support.google.com/analytics/answer/9216061?hl=en), [datos aportados](https://support.google.com/analytics/answer/14077171?hl=en), [capacidades de la etiqueta](https://support.google.com/analytics/answer/14078702?hl=en), [sufijo final](https://support.google.com/google-ads/answer/9054021?hl=en).

En Clarity: revisar Settings → Setup (exigir consentimiento), Settings → Masking y cualquier masking de parámetros solicitado a soporte. No asumir que la configuración local valida el panel o que el masking de DOM elimina URLs/referentes.

## Validación y diferencias públicas

### Suite reproducible

`npm run validate` final: **PASS**, Node 24.21.0, 04/10/2026. Incluye:

- **140/140 tests** (98 anteriores + 42 nuevos), sin omitidos ni fallos.
- `npm run build`: **202 archivos comprobados, 58 páginas, 0 errores, 0 warnings y 0 hints**.
- Validación de todas las rutas, anclas, assets, metadata, JSON-LD, sitemap global de 58 URLs y robots.
- Integración aislada del blog y **8/8 builds negativos correctos**; los fixtures no alteran contenido real.

Pruebas nuevas: 15 casos de política URL (`trackingUrlPolicy`), 10 de transporte/persistencia entre documentos (`trackingSync`), 13 que ejecutan el cliente real transpilado con DOM y APIs de navegador simulados (`trackingClient`) y 4 casos añadidos al ciclo de proveedores (`trackingConsent`). Se adaptaron los puertos de las pruebas de persistencia y accesibilidad al nuevo contrato, sin sustituir sus comprobaciones.

Cubren claves permitidas, desconocidas, mixtas, codificadas, hashes, referentes, casos de pérdida de elegibilidad, primera visita/rechazo, categorías separadas, mensajes tardíos o invertidos, pestaña sin foco, caducidad, cookie inválida, fallos de escritura, BFCache, transporte no disponible, polling, idempotencia y formularios sin enviar/en curso. Son **pruebas locales con SDK simulados**, no una captura de red de proveedores reales. Los eventos y el almacenamiento propios no contienen los datos ficticios del formulario ni IDs brutos de campaña; `ad_personalization` continúa denied y no se añade User-ID.

### Navegador real: dos documentos

Se usaron dos pestañas temporales del navegador integrado contra previews locales de esta ronda, con origen separado de las pestañas de trabajo del usuario. Los casos de formulario, retirada remota con borrador y URL mixta se repitieron sobre el build final. No se envió ningún formulario ni se abrió un canal externo de contacto.

| Caso | Evidencia observada en UI/DOM |
| --- | --- |
| Rechazo guardado | Ningún `script[data-tcl-provider]` en ambos documentos. La ausencia inicial de cookie se cubrió en tests, no con un perfil limpio del navegador. |
| Solo Analítica desde A | B insertó Google con `G-7Z7DRY8V01` y Clarity con `yreuixuypu`, sin necesitar interacción para iniciar la sincronización. La ausencia de configuración explícita Ads se comprueba en tests; el DOM no acredita los destinos remotos del script compartido. |
| Solo Publicidad | B insertó Google con `AW-11297998145`; ningún script Clarity. |
| Pasar a ambas categorías | Una inserción Google y una Clarity; no se duplicó el script Google existente. |
| Retirar desde B | La otra página sin formulario se recargó; ambos documentos quedaron sin scripts de proveedores al denegar todo. |
| URL con `gclid=TEST` y UTM de campaña | Admisible bajo consentimiento; IDs nativos intactos en la URL. No se verificó atribución dentro de Ads. |
| URL con `gclid=TEST&email=test%40example.invalid` | Con las dos categorías aceptadas, A mantuvo cero inserciones de SDK; B, con URL limpia, recibió la elección y cargó sus proveedores. |
| Contacto con ambas categorías aceptadas | Solo se insertó el script GA4; no Ads ni Clarity propios. |
| Retirada remota con borrador ficticio en contacto | Nombre y mensaje permanecieron idénticos; las dos casillas de preferencias reflejaron rechazo. El apagado GA4 se acredita además con la prueba del comando oficial en el cliente. El borrador se borró manualmente al terminar, sin envío. |
| Canales de contacto | `tel:`, WhatsApp y `mailto:` conservaron sus destinos; inputs disponibles tras retirada. La independencia del envío y sus estados se comprueba con transporte simulado, no enviando correo real. |

Consola inspeccionada en contacto: sin errores ni warnings registrados. Se terminaron las pruebas con rechazo en las dos pestañas temporales y se cerraron; no se alteraron las pestañas de trabajo del usuario.

**Network/Application real: NO VERIFICADO.** El navegador integrado permite inspección UI/DOM, pero no expone Network ni cookies mediante las capacidades disponibles. El acceso nativo a Chrome quedó pendiente de los permisos de Accesibilidad y Grabación de pantalla de macOS. No hay HAR, medición del último ping ni inventario de cookies reales. La inserción de un script no demuestra descarga correcta ni qué destinos ejecutó su configuración remota. Antes de producción queda completar la matriz de red/cookies, comprobar ausencia de datos ficticios en requests bloqueadas y el cese tras retirada, sin confundir eventos ya en vuelo con eventos nuevos.

### Comparación del artefacto público

Comparación exhaustiva con la baseline anterior a esta ronda: **PASS**, sin diferencias inesperadas.

| Comprobación | Resultado |
| --- | --- |
| Archivos públicos | 74 → 74 |
| Páginas y rutas | 58 → 58, mismas rutas |
| JSON-LD | 53/53 idénticos, tanto serializados como normalizados |
| Archivos byte-idénticos | 15: los 8 CSS, JS del formulario, logo, sitemap global, sitemap del blog, RSS, robots y `.gitkeep` |
| Bundle de tracking | `BaseLayout…BYONLdpB.js` → `BaseLayout…CJXwqWt4.js`, 10.381 → 12.516 bytes sin comprimir (+2.135 bytes) |
| HTML | 58 archivos diferentes únicamente por la referencia al bundle y aviso técnico común; cookies/privacidad además cambian un párrafo técnico cada una |
| HTML restante | 58/58 byte-idénticos al revertir exclusivamente las sustituciones anteriores |
| SEO/formulario | Metadata, titles, descriptions, canonicals, H1, enlaces y estructura/atributos de formularios y controles idénticos |

La normalización no elimina scripts enteros, componentes, estilos ni bloques editoriales: sustituye el nombre exacto de un asset y tres cadenas de texto exactas, comprobando su número y localización. No hay cambio editorial ni de composición. Las excepciones legales y del aviso responden al cambio real del comportamiento técnico, permitido en el alcance de esta ronda.

Evidencias locales de esta ejecución:

- `/tmp/tcl-round2c-before-path`: ubicación de la copia previa de fuentes, dist, hashes y schemas.
- `/tmp/tcl-round2c-baseline-validate.log` y `/tmp/tcl-round2c-final-validate.log`.
- `/tmp/tcl-round2c-output-review.py` y `/tmp/tcl-round2c-output-review.json`: comparación reproducible y resultados por archivo.

### Archivos de esta ronda

Comparados con la copia al iniciar la tarea, para no atribuir a esta ronda cambios previos del working tree:

| Archivo | Cambio |
| --- | --- |
| `src/lib/tracking/config.ts` | Política común de URLs y reconocimiento de parámetros oficiales de Ads |
| `src/lib/tracking/providers.ts` | Gate previo, actualizaciones idempotentes y retirada GA4 sin recarga cuando procede |
| `src/lib/tracking/sync.ts` (nuevo) | BroadcastChannel, fallback storage y polling |
| `src/scripts/tracking.ts` | Integración entre documentos, elegibilidad del contexto y protección de formularios |
| `src/components/ConsentManager.astro` | Solo aviso técnico sobre retirada/formulario |
| `src/pages/legal/politica_cookies.astro` | Un párrafo técnico de retirada |
| `src/pages/legal/politica_privacidad.astro` | Una frase técnica de exclusión Ads/Clarity en formularios |
| `tests/trackingConsent.test.mjs` | Nuevo contrato común y cuatro casos del ciclo de proveedores |
| `tests/trackingPersistence.test.mjs` | Adaptación del puerto de elegibilidad |
| `tests/accessibilityInteractions.test.mjs` | Adaptación del harness al módulo de sincronización |
| `tests/trackingUrlPolicy.test.mjs` (nuevo) | 15 casos de URL/referrer/atribución |
| `tests/trackingSync.test.mjs` (nuevo) | 10 casos de transporte y persistencia |
| `tests/trackingClient.test.mjs` (nuevo) | 13 casos del cliente real con navegador simulado |
| `docs/tracking-consent.md` | Inventario y límites actualizados |
| `docs/validation.md` | Alcance de cobertura de F06/F07 |
| `docs/technical-fixes-round2c-tracking-privacy.md` (nuevo) | Investigación, decisiones, evidencias y pendientes |

Sin cambios en dependencias, identidad/schema, copy editorial, CSS, formulario, hosting ni producción. La integración de las nuevas pruebas utiliza el descubrimiento existente de `tests/*.test.mjs` dentro de `npm run validate`; no se ha añadido otro runner.
