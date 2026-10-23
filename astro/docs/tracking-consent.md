# Consentimiento, analítica y seguimiento

> **Actualización 23/10/2026 — Clarity:** el comportamiento vigente es [ConsentV2 con recogida sin cookies](./clarity-cookieless-consentv2.md). Las afirmaciones históricas de este documento sobre bloqueo total antes de aceptar, retirada mediante recarga y exclusión de Clarity en contacto quedan sustituidas por esa nota. Google y la protección de URLs/sincronización conservan sus reglas.

Inventario técnico de la integración de Astro. La revisión legal del 2 de octubre de 2026 se documenta en [legal-audit.md](./legal-audit.md) y en las tres páginas `/legal/`; este inventario no sustituye sus textos. Se han configurado los IDs de GA4, Google Ads y Clarity autorizados por el responsable, sin modificar las cuentas externas ni desplegar el sitio.

**Estado vigente de cuentas y legales: 06/10/2026.** Véase «Configuración externa confirmada — octubre de 2026» al final de este documento y [external-tracking-final-state.md](./external-tracking-final-state.md). Las recomendaciones y resultados anteriores se conservan como historial; los ajustes de cuenta confirmados en esa sección ya no están pendientes. La matriz real Network/Application sigue sin acreditarse.

## Auditoría inicial e identificadores

La auditoría de layouts, componentes, scripts, configuración, archivos de entorno y legacy encontró un único ID: `G-G2SV4VB9PJ`, con formato de Google Analytics 4, en `../eliminar_gtag_por_carpeta.py`. Está dentro de una expresión utilizada para **eliminar** snippets antiguos; no era un tracker activo de Astro. No se reutiliza ni se incluye en la configuración nueva. Su titularidad y vigencia requieren confirmación expresa antes de cualquier uso.

El responsable ha indicado expresamente que no se reutilicen `G-G2SV4VB9PJ` ni los identificadores `GT-*` legacy encontrados en Google Ads. No se han combinado ni modificado etiquetas o destinos en esa plataforma. La configuración local utiliza exclusivamente los tres IDs autorizados de la tabla siguiente.

No se encontraron identificadores `UA-…`, `AW-…`, `GTM-…` ni de Clarity en el código relevante del sitio. Tampoco había archivos `.env*` ni variables de proceso de estos proveedores. La auditoría local no puede determinar qué haya configurado el hosting o una cuenta externa.

Variables públicas configuradas en `.env` por autorización expresa del responsable:

| Variable | Configuración actual | Activación |
| --- | --- | --- |
| `PUBLIC_GA4_MEASUREMENT_ID` | `G-7Z7DRY8V01` | Analítica aceptada |
| `PUBLIC_GOOGLE_ADS_ID` | `AW-11297998145` | Medición publicitaria aceptada |
| `PUBLIC_CLARITY_PROJECT_ID` | `yreuixuypu` | Analítica aceptada |

Son identificadores públicos, no credenciales. Se leen en el build de Astro: cambiarlos requiere reconstruir el sitio. `.env` está excluido de Git; `.env.example` conserva valores vacíos. En una futura publicación habrá que configurar estas variables en el entorno de build del hosting. Sin un ID válido, el proveedor queda inactivo y no debe generar peticiones. No hay GTM, CMP externa, Microsoft Ads ni dependencias de interfaz nuevas. Ningún ID se inserta como snippet independiente del gestor de consentimiento.

## Organización del código

- `src/lib/tracking/config.ts`: validación de IDs, clasificación genérica de campañas y política común de URLs antes de cargar cualquier proveedor.
- `src/lib/tracking/sync.ts`: señales de invalidación entre pestañas; la cookie sigue siendo la autoridad.
- `src/lib/tracking/consent.ts`: versión, validación, vigencia y serialización de la preferencia.
- `src/lib/tracking/persistence.ts`: escritura verificada y bloqueo excepcional si una elección no puede guardarse.
- `src/lib/tracking/providers.ts`: carga idempotente y estados de Google/Clarity, envío condicionado y retirada.
- `src/lib/tracking/events.ts`: una única capa de listeners de contacto; sin leer campos personales.
- `src/scripts/tracking.ts`: coordinación de preferencias, interfaz y proveedores.
- `src/components/ConsentManager.astro`: banner y diálogo integrados una vez en el layout global; acceso permanente desde el footer.

Los componentes de contacto no instalan SDK ni contienen snippets independientes. La lógica de envío del formulario comunica estados, pero no necesita ni espera un permiso de cookies.

## Categorías y carga

| Categoría | Uso | Estado inicial |
| --- | --- | --- |
| Necesarias | Funcionamiento, preferencia de consentimiento y envío voluntario del formulario | Siempre activas |
| Analítica | GA4 y Clarity; visitas, acciones de contacto y uso visual de la web | Desactivada |
| Medición publicitaria | Google Ads; preparación de medición de campañas/conversiones | Desactivada |

Se utiliza opt-in estricto / Consent Mode básico: antes de aceptar una categoría no se descarga su SDK, no se envían pings cookieless y no se acumulan eventos propios para enviarlos después. Ignorar el banner equivale a no autorizar las categorías opcionales. El contenido, navegación y formulario siguen disponibles.

**Excepción de protección del formulario (F07):** en cualquier página con un formulario ajeno al gestor de cookies, solo se permite GA4, sujeto a Analítica. Ads y Clarity no se cargan en ese documento aunque sus categorías estén aceptadas; para Google se mantiene denegado el permiso publicitario local. Así GA4 puede detenerse con su API oficial sin recargar ni perder el texto. Las preferencias globales no se sobrescriben y se aplican normalmente en el resto del sitio. No se guarda ningún borrador personal.

Aceptar y rechazar tienen el mismo peso visual. Configurar abre un diálogo con controles opcionales desmarcados en primera visita. Escape o cerrar el diálogo no guarda cambios. El footer ofrece permanentemente «Configurar cookies». El banner no es modal ni impide navegar.

## Preferencia propia

`tcl_consent` es una cookie first-party estrictamente necesaria. Guarda únicamente la versión inicial `1`, booleanos `analytics` y `advertising`, y `decidedAt` como fecha ISO de decisión. No contiene identificadores de persona o campaña, formularios, URLs ni valores de `gclid`.

- Duración aproximada: 365 días desde la decisión, sin prolongación por cada visita.
- `Path=/`, `SameSite=Lax`, `Secure` sobre HTTPS; sin `Domain` para mantenerla host-only.
- No se duplica la preferencia en localStorage o sessionStorage.
- Datos inválidos, caducados o de otra versión no autorizan proveedores y vuelven a mostrar el banner.
- Si el navegador impide persistir la elección, no se interpreta como permiso indefinido.

**Respaldo excepcional ante error de escritura:** si la cookie no puede guardarse, se registra únicamente `tcl_consent_blocked=1` en sessionStorage. No contiene categorías, fecha, identificador ni atribución: es una barrera necesaria para que un consentimiento antiguo que siga siendo legible no reactive trackers tras retirar el permiso. Dura la sesión de la pestaña y afecta a su navegación dentro del mismo origen. Solo una decisión explícita guardada y verificada elimina la marca; una visita normal no la elimina.

Si sessionStorage no admite escritura, se intenta añadir el booleano `tcl_consent_blocked: true` a `history.state`, conservando sus otros campos. Este respaldo protege la recarga de la entrada actual del historial, pero no garantiza trasladar el bloqueo a entradas nuevas ni a otra pestaña. Si el navegador impide escribir tanto cookies como ambos respaldos, solo puede mantenerse un bloqueo en memoria durante el documento actual: no se puede prometer persistencia tras recargar o navegar. El mensaje de error pide revisar la configuración de cookies del navegador. Ninguno de estos respaldos se crea en el flujo normal de consentimiento.

Para añadir proveedores/finalidades o habilitar personalización en otra fase, incrementar la versión del consentimiento, actualizar este inventario y los textos legales, y repetir las pruebas. Un ID nuevo para una finalidad distinta no debe activarse aprovechando silenciosamente consentimientos anteriores.

## Google Analytics 4 y Google Ads

La integración es directa mediante `gtag.js`, con una única carga del script compartido. El host `googletagmanager.com` sirve la biblioteca Google tag; eso **no** implica instalar un contenedor Google Tag Manager.

El estado inicial de `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` es `denied`. La categoría Analítica concede únicamente `analytics_storage`; Medición publicitaria concede `ad_storage` y `ad_user_data`. `ad_personalization` permanece siempre `denied`.

También se desactivan señales de personalización y Google signals; `ads_data_redaction` se activa y `url_passthrough` se desactiva. Se configura GA4 solo con permiso analítico y Ads solo con permiso publicitario. El consentimiento por sí solo no justifica inicializar destinos rechazados. [Consent Mode básico](https://developers.google.com/tag-platform/security/concepts/consent-mode), [configuración de consentimiento](https://developers.google.com/tag-platform/security/guides/consent).

GA4 y Ads quedan ahora sujetos al gate común de URLs antes de cualquier comando/carga. Una URL no admitida impide iniciar ambos destinos aunque la cookie los autorice. GA4 utiliza `send_page_view: false` y recibe una vista explícita `page_view` para evitar duplicar el pageview automático. En la configuración y esa vista inicial no se sobrescriben `page_location` ni `page_referrer`: el SDK, cargado tras consentimiento, lee los valores nativos para conservar la atribución/auto-tagging. No extraemos ni añadimos `gclid` a sus parámetros. Sobrescribir globalmente la URL con el canonical eliminaría la query que Google utiliza para atribuir la visita. [Atribución con click IDs](https://support.google.com/analytics/answer/11242841?hl=en), [comprobación de auto-tagging](https://support.google.com/analytics/answer/2938246?hl=en).

Únicamente los eventos propios `contact_*` llevan `page_location` canónico sin query ni fragmento y `page_referrer` vacío. Estos parámetros tienen ámbito de evento y no sustituyen la configuración ni la vista inicial. Todos los eventos propios llevan `send_to` al destino autorizado. Los SDK pueden capturar contexto nativo de navegación después del consentimiento; no se promete que los proveedores nunca reciban `gclid`. No se establece `user_id`, no se configura enhanced conversions ni se envían datos del formulario. Se solicita `cookie_expires: 31536000` (365 días) y `cookie_update: false`. [Ámbito de parámetros](https://developers.google.com/tag-platform/gtagjs/reference#parameter_scope), [configuración GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config).

Google Ads queda preparado sin conversion labels, eventos `conversion`, importes ni monedas inventados. Un clic telefónico mide intención, no una llamada atendida ni un servicio contratado. Antes de activar conversiones habrá que acordar qué cuenta como conversión y evitar contar dos veces una acción mediante importación GA4 y etiqueta Ads directa. [Google tag para conversiones Ads](https://support.google.com/google-ads/answer/7548399?hl=en).

## Microsoft Clarity

Se utiliza `consentv2` con `analytics_Storage` acorde al permiso analítico y `ad_Storage: denied` en todo momento. No se utiliza `identify` ni se conectan identificadores propios de clientes. Los eventos se envían con `clarity('event', nombre)` y las etiquetas genéricas con `clarity('set', clave, valor)`. [API de consentimiento v2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2), [eventos y masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api).

El formulario tiene masking explícito mediante `data-clarity-mask="true"`. Los campos no se desprotegen con `data-clarity-unmask`; sus valores tampoco se incluyen en eventos, tags, nombres de elementos ni URLs. Esta protección se suma al enmascaramiento de inputs del proveedor.

**Límite importante:** enmascarar el DOM no equivale a ocultar las URLs. El SDK recoge automáticamente la URL de página y el referente. Microsoft documenta que el masking de parámetros URL requiere solicitar configuración a su soporte y que no se aplica a referentes ni enlaces pulsados. No debe afirmarse que un tag propio seguro sanea por sí solo todas las capturas automáticas. [Límites del masking de URLs](https://learn.microsoft.com/en-us/clarity/faq#does-clarity-support-masking-url-parameters).

El responsable ha autorizado mantener la atribución nativa y el auto-tagging. La presencia de `gclid`, `gbraid` o `wbraid` en la página o el referente ya no bloquea Clarity después del consentimiento analítico. Nuestro código no extrae sus valores ni los copia a eventos, tags, cookies o almacenamiento propios, y no los borra de la URL. El SDK consentido puede recogerlos automáticamente en su contexto de navegación: no se afirma que queden ocultos al proveedor.

Desde F06 se utiliza el mismo gate para Google y Clarity. Se admiten las claves `gclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid`, `utm_id`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_source_platform`, `utm_creative_format` y `utm_marketing_tactic`. No se admiten otras claves, aunque vengan mezcladas o codificadas. No se reescribe la URL: ante parámetros ajenos se impide la carga de los tres proveedores.

La ruta actual debe coincidir con la canónica; los fragments deben identificar elementos reales. El referente no admite fragmentos; su ruta debe ser pública y conocida si es del sitio, o la raíz si es de un origen externo. También se comprueban todas sus claves query. Esto puede excluir tráfico legítimo con referentes más específicos. No es un detector de PII: un valor personal colocado indebidamente bajo una clave UTM permitida sigue requiriendo prevención operativa y redacción de cuenta. No usamos regex de texto libre para afirmar que un valor está libre de datos personales.

La política se reevalúa al sincronizar preferencias y por foco/visibilidad/pageshow/hashchange/popstate. No es una garantía contra capturas de SDK ya cargados si código ajeno modifica la URL arbitrariamente. El sitio estático no crea URLs con valores del formulario. La investigación, pruebas y límites de F06 figuran en [technical-fixes-round2c-tracking-privacy.md](./technical-fixes-round2c-tracking-privacy.md).

La etiqueta propia de tráfico sigue siendo únicamente `traffic_source=google_ads`; también reconoce la presencia de los parámetros oficiales `gad_source`/`gad_campaignid`. No se almacena atribución antes del consentimiento ni se propagan parámetros por enlaces internos. Las capturas y el almacenamiento nativos de los proveedores se rigen por el consentimiento y su configuración; no deben confundirse con un sistema de atribución construido por nosotros.

## Retirada

Al retirar una categoría se bloquean primero los eventos propios. GA4 recibe su apagado documentado `ga-disable-G-…`; Google y Clarity reciben el estado mediante sus APIs oficiales. Si la retirada afecta a Ads o Clarity ya cargados, se recarga el documento para cerrar ese contexto: denied no basta para descartar medición sin cookies. Si solo estaba GA4, se detiene sin recargar y puede reanudarse ante una nueva decisión válida, sin duplicar script/config/vista inicial. No se usan `ga-disable-AW`, temporizadores inventados de parada ni la retirada de un script como sustitutos de descargar el SDK.

Las páginas con formulario excluyen Ads/Clarity **antes de su carga**, por lo que nunca necesitan esa recarga de retirada. El borrador permanece exclusivamente en el DOM; tampoco se interrumpe un envío en curso. Es una pérdida deliberada de medición directa de Ads/Clarity en contacto para evitar almacenar PII o destruir el formulario. No se modifica su envío.

La cookie se relee por una señal constante `changed` en BroadcastChannel `tcl-consent`. Si no existe o falla, se escribe y elimina `tcl_consent_signal=changed` en localStorage: es una señal efímera sin preferencias, IDs ni datos personales. Un sondeo de 1,5 segundos, más foco/visibilidad/pageshow, cubre eventos perdidos; los navegadores pueden suspender pestañas en background. Cada recepción relee la cookie; no retransmite ni utiliza un mensaje antiguo como permiso. Canales/listeners/timers se cierran en pagehide y se restablecen al volver de BFCache.

Una cookie inválida/caducada implica denegación. Si guardar falla y la cookie antigua no puede borrarse, la barrera local impide reactivar trackers en esa pestaña; otra pestaña solo puede actuar según la cookie que todavía lee. No se convierte una señal en una segunda fuente de consentimiento. Ninguna retirada borra peticiones ya iniciadas ni datos recibidos previamente.

Se intenta eliminar las cookies en las variantes de dominio/ruta accesibles desde este origen y el almacenamiento conocido del proveedor: familias GA/Ads, `_clck`, `_clsk`, `_cltk` de sessionStorage y `_gcl_ls` de localStorage, según la categoría retirada. Es limpieza de almacenamiento creado por los proveedores; el sitio no usa esos almacenes para duplicar preferencias. El código del sitio no puede borrar cookies de terceros, cookies HttpOnly, datos de otros orígenes ni mediciones que ya se hayan recibido cuando existía consentimiento. No se prometen esas operaciones. La retirada no borra la cookie necesaria que recuerda el rechazo.

## Eventos propios

| Nombre estable | Momento |
| --- | --- |
| `contact_phone_click` | Activación de un enlace `tel:` |
| `contact_whatsapp_click` | Activación de un enlace WhatsApp reconocido |
| `contact_email_click` | Activación de un enlace `mailto:` |
| `contact_form_start` | Primera interacción con el formulario |
| `contact_form_success` | Respuesta confirmada del endpoint FormSubmit |
| `contact_form_error` | Fallo técnico de un envío intentado, sin datos ni mensaje de error del proveedor |

Se mantienen estos mismos nombres en GA4 y Clarity para facilitar comparación. No se emite adicionalmente `generate_lead`, evitando un segundo evento equivalente por cada envío. En una fase posterior se podrá decidir qué evento marcar/importar como conversión.

Parámetros permitidos en GA4: `page_path` derivado del canonical, `placement` (`header`, `hero`, `footer`, `contact_page`, `inline_cta`), `contact_method` (`phone`, `whatsapp`, `email`, `form`) y contexto de servicio limitado a rutas conocidas. Clarity recibe nombres de eventos estables; no recibe el objeto de formulario ni el destino completo del enlace.

No se envían nombres, emails, teléfonos, mensajes, contenido de campos, textos de enlaces, URLs con query completa, identificadores personales ni valores brutos de `gclid` en nuestra capa de eventos/tags. No hay fingerprinting propio, User-ID, identificador persistente propio para seguimiento ni eventos personalizados por cada scroll, FAQ, card o enlace interno.

## Tráfico de Google Ads y etiquetado futuro

Después de autorizar Analítica se examinan señales de la landing actual, como presencia de `gclid` o combinación de `utm_source=google` con `utm_medium=cpc`, `ppc` o `paidsearch`. Solo se obtiene una clasificación genérica `google_ads`. No se conserva atribución entre páginas antes del consentimiento ni se registra el valor bruto de un identificador de clic. Esto limita deliberadamente la atribución cuando la persona acepta después de abandonar la landing. Si la protección de URLs impide cargar Clarity, no se envía ni se deja pendiente un tag para ese proveedor.

No se copia `utm_campaign` a nuestros eventos o tags propios: una expresión regular de caracteres permitidos no garantiza que un texto carezca de información personal. Los SDK consentidos sí pueden leer este parámetro nativamente cuando pasa la política de URLs. Si se necesita distinguir campañas mediante un tag propio posteriormente, usar una lista revisada de valores no personales y documentarla antes de habilitarlo.

Propuesta para la posterior configuración manual de Final URL Suffix, sin alterar campañas ni URLs ahora:

```text
utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}
```

Los campos entre llaves son ValueTrack, no IDs inventados. `campaignid` identifica una campaña; no debe confundirse con un nombre ni con una persona. No se añaden términos de búsqueda, emails, teléfonos o identificadores de clientes. El auto-tagging se revisará en Google Ads y se probará junto con este sufijo y la política de URLs de Clarity antes de producción. No se habilita URL passthrough. [ValueTrack](https://support.google.com/google-ads/answer/6305348?hl=en), [Final URL Suffix](https://support.google.com/google-ads/answer/9054021?hl=en).

## Inventario de scripts, red y almacenamiento

**Estado real del checkout:** GA4, Google Ads y Clarity tienen IDs autorizados. La etiqueta de Ads se configura únicamente con Medición publicitaria aceptada; sus conversion labels e importaciones siguen pendientes de decisión. Los elementos de proveedores de la tabla son esperados al aceptar su categoría, no cookies observadas en producción. La comprobación de red con las cuentas reales debe registrar nombre, dominio, ruta, duración efectiva y categoría, distinguiendo las cookies que ya existían por visitar otros sitios.

| Proveedor / elemento | Finalidad y categoría | Almacenamiento / duración |
| --- | --- | --- |
| Sitio: `tcl_consent` | Recordar decisión; Necesarias | Cookie propia, 365 días |
| Sitio: `tcl_consent_blocked` | Impedir que reviva un consentimiento antiguo tras fallar una escritura; Necesarias | Solo en ese fallo: `1` en sessionStorage de pestaña; respaldo booleano en history.state de la entrada actual si sessionStorage no funciona. Se elimina tras guardar explícitamente una nueva elección verificada |
| Sitio: `tcl_consent_signal` | Avisar a otras pestañas si BroadcastChannel no funciona; Necesarias | Pulso constante en localStorage, eliminado inmediatamente, sin preferencias ni identificador |
| GA4: `https://www.googletagmanager.com/gtag/js?id=…` | Visitas y contacto; Analítica | `_ga`, `_ga_<id>`; solicitados 365 días sin renovación por visita, sujetos a límites del navegador |
| Google Ads: mismo Google tag, destino `AW-…` | Medición publicitaria, sin personalización | Familia `_gcl_*` y posible `_gcl_ls` en localStorage; verificar duración/configuración al activar |
| Clarity: `https://www.clarity.ms/tag/…` | Grabaciones, heatmaps e interacciones; Analítica | `_clck`: 365 días; `_clsk`: 1 día; `_cltk`: sessionStorage de pestaña |
| FormSubmit AJAX | Envío voluntario de consulta; función solicitada por el usuario | No crea almacenamiento propio del formulario en el sitio; FormSubmit declara 30 días. Encargo/transferencias pendientes: legal-audit.md |

GA4 puede contactar `*.google-analytics.com`; Google tag/Ads puede contactar dominios de Google, `googleadservices.com`, `googlesyndication.com` o `doubleclick.net` según configuración. Clarity puede cargar recursos de `scripts.clarity.ms` y recoger datos en `*.clarity.ms`. No son preconexiones ni precargas anteriores al consentimiento.

La documentación de Clarity también enumera `CLID`, `ANONCHK`, `MR`, `MUID` y `SM` como cookies de terceros de su ecosistema. No se declaran todas como instaladas por esta configuración: `ad_Storage` permanece denegado y no hay Microsoft Ads. Hay que contrastar su aparición, propósito y duración efectivos con el proyecto real. Las políticas posteriores no deben copiar indiscriminadamente una lista genérica del proveedor. [Cookies Clarity](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies), [constantes de expiración del SDK](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/types/data.d.ts).

Las duraciones estándar GA4 proceden de [uso de cookies GA4](https://support.google.com/analytics/answer/11397207?hl=en). Google documenta `_gcl_*` y `_gcl_ls` en [Conversion linker](https://support.google.com/tagmanager/answer/7549390?hl=en); se consulta para inventariar almacenamiento, no para introducir GTM. El [catálogo de cookies de productos publicitarios](https://business.safety.google/adscookies/) describe posibilidades de varios productos, no prueba cuáles se usan aquí.

## FormSubmit y canales de contacto

El endpoint `https://formsubmit.co/ajax/info@tucerrajerolocal.com` recibe el formulario solo tras una acción voluntaria y validación. Rechazar, ignorar o retirar las cookies opcionales no bloquea el envío. La primera capa informa del tratamiento de consultas y presupuestos; la revisión legal ha retirado la casilla de aceptación innecesaria. No concede consentimiento analítico/publicitario.

Se mantiene la validación de la respuesta del proveedor: un HTTP correcto por sí solo no basta; la respuesta debe confirmar el envío y no indicar activación, CAPTCHA o verificación pendientes. `contact_form_success` se dispara únicamente después de esa confirmación. Nunca al pulsar Enviar ni al completar el honeypot.

FormSubmit recibe los datos necesarios para responder (nombre, mensaje y teléfono o email, además de controles de envío). Estos datos se excluyen de GA4, Clarity y Ads. El proveedor y el alojamiento pueden tratar datos técnicos de la conexión, revisados en legal-audit.md con pendientes contractuales antes de producción. No se realiza un envío real durante las pruebas porque podría producir correo. Véase [contacto.md](./contacto.md), [documentación AJAX FormSubmit](https://formsubmit.co/ajax-documentation) y [documentación FormSubmit](https://formsubmit.co/documentation).

Los enlaces WhatsApp/email/teléfono abren los canales elegidos por el visitante; no son widgets de esos proveedores incrustados al cargar la página. La medición registra el método y posición, nunca el dato de contacto ni el mensaje.

## Configuración externa pendiente antes de activar — historial previo al 06/10/2026

Este era el listado de trabajo antes de la confirmación manual del titular. La sección fechada posterior distingue los ajustes ya confirmados de las comprobaciones que siguen pendientes; no deben reabrirse los primeros por esta lista histórica.

1. GA4, Google Ads y Clarity tienen IDs autorizados en `.env`. En el futuro entorno de despliegue, configurar esas mismas variables antes de construir. No reutilizar el ID GA4 histórico ni los `GT-*` legacy.
2. GA4: revisar destinos conectados al Google tag, desactivar medición mejorada de formularios/clics salientes/búsquedas si puede duplicar eventos o recoger URLs no deseadas, desactivar recogida de datos aportados por usuarios y Google signals, y comprobar retención. No habilitar conversiones mejoradas.
3. Clarity: exigir consentimiento, revisar masking del formulario y del resto de contenido que pueda ser personal, no vincular Microsoft Ads ni usar identificación propia. Revisar las capturas automáticas de URLs/referentes antes de habilitar campañas. Crear filtros por eventos y la etiqueta de tráfico genérica.
4. Ads: el ID `AW-11297998145` está confirmado. Decidir posteriormente eventos y labels reales o importaciones GA4, evitar duplicidades, no asignar valores económicos inventados y mantener personalización/remarketing desactivados. Revisar auto-tagging y Final URL Suffix con la protección de URLs en una fase posterior; esta tarea no combina ni modifica etiquetas externas.
5. Revisar las conexiones externas desde un navegador limpio y con IDs reales autorizados. Comprobar cada combinación de categorías, retirada, cookies/almacenamiento, payloads y masking. Los tests con proveedores simulados no acreditan ajustes del panel remoto.
6. Completar la inspección real de red y almacenamiento. Las tres páginas legales ya se han migrado conservando sus rutas. La auditoría legal, cambios del formulario y bloqueos documentales figuran en legal-audit.md.

## Validación histórica y revisión futura

Los resultados siguientes corresponden a la implementación inicial; no son las cifras actuales. La ronda F06/F07 y sus resultados finales están en [technical-fixes-round2c-tracking-privacy.md](./technical-fixes-round2c-tracking-privacy.md).

Las pruebas cubren primera visita, rechazo, categorías por separado, aceptación completa idempotente, retirada, caducidad/versionado y ausencia de IDs. Se añaden casos de cookie antigua legible con escrituras ignoradas, recarga/navegación en la misma pestaña, respaldo en history.state y recuperación mediante guardado explícito. La validación del formulario utiliza respuestas simuladas y nunca envía correo real.

Resultados de esta fase:

- Build final de 55 páginas y 177 archivos comprobados: 0 errores, 0 warnings y 0 hints.
- 61/61 tests superados con `node --test tests/*.test.mjs`. Las pruebas de reglas de blog, compatibilidad Astro, formulario, consentimiento, eventos y persistencia usan puertos simulados sin peticiones externas. Incluyen la validación de los IDs autorizados, la carga condicionada en landings con `gclid` y la separación entre atribución nativa y parámetros propios.
- Integración aislada `scripts/test-blog-build.mjs` superada: MDX, imports TypeScript/Astro, RSS/sitemap, borradores y redirecciones.
- Auditoría de los 55 HTML: un H1, sin IDs duplicados, un gestor y una configuración de consentimiento por página, y ningún script externo de los SDK incrustado en el HTML. Los IDs solo figuran en la configuración pública del gestor.
- Interfaz revisada en escritorio y 320/390 px, con Tab, Escape, foco y combinaciones de preferencias que se mantienen después de recargar. Formulario disponible con rechazo y respuesta simulada sin enviar correo; consola sin errores.
- **No se verificaron el panel Network ni el inspector de cookies de Chrome:** el control nativo necesario quedó bloqueado por permisos. Estas comprobaciones no se sustituyen por la ausencia de errores del build ni por la inspección de HTML.

Antes de publicar, completar la matriz de red real: sin decisión/rechazo → ningún tracker; solo Analítica → GA4/Clarity configurados; solo Publicidad → Ads configurado; todo → una carga por proveedor; retirada → preferencia actualizada en las otras pestañas, limpieza accesible y cese mediante apagado GA4 o recarga donde corresponda. En contacto, únicamente GA4 y retirada sin recarga. Comprobar también blog, navegación, enlaces legales y que el formulario siga funcionando con rechazo.

No se presume anonimato absoluto: los SDK consentidos reciben datos técnicos de navegación/conexión y pueden crear sus propios identificadores seudónimos. La ausencia de PII en nuestros eventos no elimina esas características del proveedor. Este documento debe acompañar la revisión legal posterior, sin presentar pruebas locales como una certificación legal ni como validación de cuentas remotas.

## Configuración externa confirmada — octubre de 2026

**Registro: 06/10/2026.** Los ajustes de cuenta siguientes están confirmados manualmente por el titular en su instrucción de esta fecha. No se han deducido del código ni se afirma haber vuelto a inspeccionar sus paneles. No se han realizado cambios remotos, aceptado contratos, creado conversiones ni desplegado. El comportamiento documentado de proveedores se ha contrastado con fuentes oficiales; la observación Network/Application se mantiene separada.

### GA4 y Google tag

Propiedad `G-7Z7DRY8V01`, sin reutilizar `G-G2SV4VB9PJ` ni etiquetas `GT-*` legacy.

| Ajuste de cuenta confirmado | Estado |
| --- | --- |
| Retención de eventos | **14 meses** |
| Retención de datos de usuario | **14 meses** |
| Reinicio por nueva actividad | Activado para datos de usuario; no reinicia la antigüedad de todos los eventos |
| Google Signals | Desactivado |
| User-ID | No utilizado; no hay implementación propia |
| Datos proporcionados por usuarios en GA4 | Desactivados |
| Capacidades de datos proporcionados por usuarios en Google tag | Desactivadas |
| Detección automática de email, teléfono, nombre y dirección | Desactivada |
| Enhanced conversions / PII hasheada | No utilizadas |
| Personalización publicitaria | **0 de 307 regiones habilitadas**; `ad_personalization` también permanece `denied` en código |
| Remarketing / audiencias de personalización | No utilizados en esta fase |
| Medición mejorada activada | Page views, scroll y outbound clicks |
| Medición mejorada desactivada | Búsqueda interna, formularios automáticos, vídeos y descargas |
| Ubicación y dispositivo granulares | Activados; no se solicita geolocalización precisa GPS |
| Multidominio | Sin dominios configurados ni linker; no comparte sesión con Páginas a Medida u otros proyectos |
| Consentimiento predeterminado en Google | No marcar automáticamente que se ha obtenido; la decisión la comunica explícitamente nuestra implementación |

La [retención documentada por Google](https://support.google.com/analytics/answer/7667196?hl=es) distingue datos de usuario, eventos e informes agregados. El reinicio afecta al plazo asociado al usuario, no al de todos sus eventos. Los 14 meses de cuenta **no son la duración de `_ga`**: el código sigue solicitando 365 días y `cookie_update:false` para almacenamiento del navegador.

La vista inicial propia conserva `send_page_view:false` en config y un `page_view` explícito. No se añade otra capa automática. Los formularios mantienen exclusivamente los eventos propios `contact_form_*`; no se activan eventos automáticos equivalentes. Outbound clicks permanece activo por la confirmación del titular: su evento genérico no debe importarse además como otra conversión de contacto. PR05 debe contrastar eventos/destinos reales y ausencia de duplicación no deseada.

La redacción automática de emails y de estos parámetros sensibles de URL está activada:

```text
email, mail, email_address, phone, telefono, tel, name, nombre,
firstname, first_name, lastname, last_name, surname, apellidos,
address, direccion, dni, nif, nie
```

El titular confirma haber probado la herramienta oficial con datos de ejemplo:

```text
?email=test@example.com&telefono=600000000&utm_source=google
→ ?email=(redacted)&telefono=(redacted)&utm_source=google
```

Es evidencia de esa prueba de configuración, **no una captura Network de esta web**. La [redacción de GA4](https://support.google.com/analytics/answer/13544947?hl=es) es una protección adicional del flujo web, no un saneador universal para Ads/Clarity, cabeceras HTTP u otros canales. El gate F06 permanece intacto y bloquea todos los SDK ante parámetros no permitidos, incluso mezclados con atribución válida.

No se redactan los parámetros de atribución permitidos: `gclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid` y las UTM estándar admitidas por el código (`utm_id`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_source_platform`, `utm_creative_format`, `utm_marketing_tactic`). No hay wildcard para cualquier `utm_*`. La aplicación sigue sin copiar el `gclid` bruto a eventos, tags, cookies o almacenamiento propio. La configuración de campañas no debe introducir datos personales dentro de valores UTM permitidos.

### Google Ads

ID sin cambios: `AW-11297998145`. GA4 está vinculado únicamente a la cuenta Ads correcta, según confirmación del titular. Personalización inhabilitada; sin remarketing. Las conversiones web legacy se han retirado/desactivado y sus IDs/labels no se reutilizan.

La acción **Calls from ads** se conserva con esta configuración externa:

- Principal, llamada desde anuncio.
- Duración mínima de 60 segundos.
- Recuento Una.
- Ventana post-clic de 30 días.
- Atribución basada en datos.

Esta acción no convierte el clic web `contact_phone_click` en una llamada atendida ni obliga a añadir una etiqueta al sitio.

**Plan futuro, todavía no configurado/importado:** `contact_form_success` como principal; `contact_phone_click`, `contact_whatsapp_click` y `contact_email_click` como secundarias, después de comprobar eventos reales tras el deploy. No hay nuevos labels ni eventos Ads `conversion` implementados. El éxito del formulario significa confirmación de FormSubmit, no comprobación de llegada a la bandeja ni contratación del servicio.

El estado existente `ad_user_data: granted` con Medición publicitaria no equivale a habilitar datos aportados o enhanced conversions: no se recogen ni envían esos campos y las capacidades de cuenta están desactivadas. No se cambia el mapa de consentimiento aprobado.

### Microsoft Clarity

Proyecto **Tu Cerrajero Local**, ID `yreuixuypu`. El titular confirma: masking **Equilibrado**, cookies del proyecto desactivadas por defecto, detección de bots activada, Microsoft Ads no conectado, Google Ads no conectado, Google Analytics desconectado e IP pública habitual del titular bloqueada. No se registra aquí el valor de esa IP.

El script solo se carga después del consentimiento de Analítica, salvo las restricciones adicionales F06/F07. `consentv2` recibe `analytics_Storage: granted` y `ad_Storage: denied`; no se usa `clarity.identify`. Cookies OFF por defecto **no significa ausencia permanente de cookies**: tras comunicar el permiso analítico pueden crearse `_clck`, `_clsk` y almacenamiento de sesión. Consent Mode de Clarity por sí solo puede operar sin cookies; el bloqueo previo de su SDK es una protección propia adicional. [Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode), [ConsentV2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2).

Equilibrado enmascara datos que identifica como sensibles, como números y emails, no todo el contenido. Inputs y desplegables se enmascaran en todos los modos; el masking explícito del formulario se conserva como defensa adicional. No permite afirmar que oculte toda URL o dato personal. [Masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking).

La [documentación específica de retención](https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention), actualizada el 30/06/2026, indica grabaciones ordinarias 30 días; favoritas/etiquetadas, mapas de calor y datos de clics 9 meses. La [FAQ](https://learn.microsoft.com/en-us/clarity/faq) añade muestras de grabaciones hasta 9 meses. Se priorizan esas fuentes actuales frente a un blog oficial antiguo que menciona 13 meses; la discrepancia queda registrada en el informe final.

Las referencias del [código oficial](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/types/data.d.ts) son `_clck` 365 días y `_clsk` 1 día. [`metadata.ts`](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/src/data/metadata.ts) utiliza `_cltk` para identificar la pestaña en sessionStorage. Son referencias del proveedor, **no duraciones observadas en esta instalación** ni el plazo de conservación de grabaciones.

Precisión respecto al inventario histórico: los nombres `contact_*` son comunes en la capa de eventos, pero Clarity no se carga en `/presupuesto/contacto`; por tanto, allí los eventos de formulario solo pueden enviarse a GA4 cuando está autorizado. No se describen grabaciones de ese formulario como activas.

### Almacenamiento propio, FormSubmit y proveedores efectivos

`tcl_consent` sigue siendo la única autoridad de preferencias; `tcl_consent_blocked` conserva su función excepcional. La política de Cookies incorpora `tcl_consent_signal`: constante `changed` en localStorage como fallback cuando BroadcastChannel no existe/falla. Se escribe y se intenta eliminar inmediatamente en `finally`; si el navegador impide borrarla, la constante restante nunca se interpreta como permiso al iniciar. No contiene categorías, fecha, ID, PII ni atribución. No es una cookie analítica/publicitaria. La implementación no se ha modificado.

**FormSubmit se mantiene por decisión expresa del titular para este lanzamiento.** Uso previsto de bajo volumen: nombre, medio de contacto y mensaje para responder o preparar presupuesto; sin marketing, perfiles o reutilización comercial adicional. Persiste un **riesgo contractual/documental conocido y aceptado por el titular**, pendiente de acreditación o sustitución futura. No se dispone de DPA acreditado ni se ha localizado uno público en las fuentes oficiales revisadas; no se afirma inexistencia absoluta ni incumplimiento del proveedor. Aceptar el riesgo no aporta el contrato ni las garantías que faltan.

La [privacidad pública de FormSubmit](https://formsubmit.co/privacy.pdf) mantiene fecha efectiva 17/01/2019; la [documentación](https://formsubmit.co/documentation) declara archivo de envíos 30 días. No se han podido acreditar países, listado de subencargados ni mecanismos concretos de transferencia a partir de esas fuentes. La copia en el buzón tiene conservación independiente. Endpoint, transporte y formulario permanecen intactos; recepción real pendiente.

Raiola Networks es el **alojamiento efectivo confirmado**, no meramente previsto. Namecheap presta el correo `info@tucerrajerolocal.com`. Esto no acredita por sí solo contratos/planes, producto de correo, conservación de logs/backups o subencargados aplicables: esos documentos/procedimientos siguen pendientes en PR03. No se atribuye a este buzón una ubicación concreta por inferirla de otro producto del proveedor.

### Pendientes reales y separación de evidencias

- **PR04 cerrado a nivel de cuenta** por la confirmación expresa; no es una auditoría Network ni una nueva inspección de los paneles por el agente.
- **PR03 parcial:** proveedores efectivos y retención GA4 aclarados; completar evidencias contractuales, condiciones/entidades aplicables y procedimientos de conservación/eliminación no acreditados.
- **PR01:** decisión de mantener FormSubmit con riesgo aceptado, no resolución contractual ni bug técnico. **PR07:** falta prueba de activación/recepción con datos ficticios y autorización.
- **PR05 sigue pendiente antes del deploy:** matriz Network/Application real con perfil limpio, rechazo, categorías separadas, todo, cambio/retirada, dos pestañas, persistencia, expiraciones, URL/referrer gate y excepción de contacto. No sustituir esta prueba por el DOM o tests simulados. No hacer envíos reales dentro de la matriz.
- **Tras desplegar:** repetir la matriz en el origen HTTPS final (PR11), comprobar dominio/Secure y almacenamiento efectivo, atribución y recepción de eventos en las cuentas; comprobar contacto desde el origen servido (PR12). Solo después valorar las conversiones web futuras, sin doble contabilización.
- **PR06:** las políticas se ajustan a la configuración confirmada y a los límites reales, diferenciando referencias del proveedor de datos aún no observados. Si PR05 detecta almacenamiento distinto, actualizar exclusivamente la discrepancia acreditada.

No se modifica tracking, consentimiento, eventos, formulario, IDs, `.env`, schema, blog, routing ni dependencias. La validación y comparación de artefactos de esta ronda quedan en [external-tracking-final-state.md](./external-tracking-final-state.md).
