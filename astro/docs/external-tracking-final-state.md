# Estado final de cuentas externas, privacidad y legales

> **Actualización 23/10/2026 — Clarity:** el comportamiento vigente es [ConsentV2 con recogida sin cookies](./clarity-cookieless-consentv2.md). Las afirmaciones históricas de este documento sobre bloqueo total antes de aceptar, retirada mediante recarga y exclusión de Clarity en contacto quedan sustituidas por esa nota. Google y la protección de URLs/sincronización conservan sus reglas.

Fecha: **6 de octubre de 2026**. Alcance: incorporar las confirmaciones del titular, contrastar fuentes oficiales y actualizar únicamente políticas/documentación. No se realiza deploy, commit, tag ni preparación de un nuevo release candidate.

Se leyeron `AGENTS.md`, checklist pre-release, inventario de tracking, auditoría legal, ronda F06/F07, las tres páginas legales y la implementación de consentimiento, proveedores, sincronización, eventos y contacto. Antes de editar se guardaron hashes de **340 archivos no derivados**, Git y una copia de los **82 archivos públicos**.

## 1. GA4 confirmado

Fuente de los ajustes de cuenta: **confirmación manual expresa del titular del 06/10/2026**, no deducción del bundle ni inspección remota realizada por el agente. ID conservado: `G-7Z7DRY8V01`.

- Retención de eventos: **14 meses**; usuarios: **14 meses**; reinicio con actividad nueva activado para datos de usuario. La [documentación oficial](https://support.google.com/analytics/answer/7667196?hl=es) separa ese reinicio de la conservación de eventos y del tratamiento de informes agregados.
- Google Signals desactivado; User-ID no usado ni implementado.
- Datos proporcionados por usuarios desactivados en GA4 y en Google tag. Detección automática de email, teléfono, nombre y dirección desactivada. Sin enhanced conversions ni envío de PII hasheada.
- Personalización: **0/307 regiones habilitadas**, sin remarketing ni audiencias de personalización. En código sigue `ad_personalization: denied`.
- Medición mejorada activa: vistas, scroll y clics salientes. Inactiva: búsqueda, formularios automáticos, vídeos y descargas. La capa propia conserva `contact_form_*`, sin añadir eventos equivalentes.
- Redacción de emails y parámetros sensibles activada. Lista exacta y prueba oficial comunicada por el titular se registran en [tracking-consent.md](./tracking-consent.md). La prueba oculta email/teléfono y conserva `utm_source`; no equivale a una captura Network de la web. [Alcance de la redacción de Google](https://support.google.com/analytics/answer/13544947?hl=es).
- Atribución permitida conservada: `gclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid` y UTM explícitas admitidas. Sin copia de `gclid` bruto por la aplicación.
- Recogida granular de ubicación/dispositivo activada; no GPS preciso. Sin linker ni dominios de medición multidominio; no se comparte sesión con Páginas a Medida.
- Google no marca automáticamente los datos como consentidos; la autoridad es la elección explícita comunicada por la web.

Los 14 meses de cuenta no sustituyen el ajuste de cookies del código: `cookie_expires` solicita 365 días y `cookie_update:false`. Los IDs públicos se incorporan al construir; el alojamiento estático no necesita recibir `.env`.

## 2. Google Ads confirmado

ID conservado: `AW-11297998145`. GA4 está vinculado solo a la cuenta Ads correcta, según el titular. Personalización inhabilitada y sin remarketing. Conversiones web legacy retiradas/desactivadas: no se reutilizan sus IDs/labels ni los `GT-*` o `G-G2SV4VB9PJ` legacy.

| Acción externa conservada | Configuración confirmada |
| --- | --- |
| Calls from ads | Principal; llamada desde anuncio |
| Duración mínima | 60 segundos |
| Recuento | Una |
| Ventana post-clic | 30 días |
| Atribución | Basada en datos |

Esto no mide el clic telefónico de la web como llamada atendida. **No hay conversiones web nuevas creadas/importadas**. Tras deploy y evidencia de eventos reales se plantea `contact_form_success` principal y teléfono/WhatsApp/email secundarios; es un plan, no configuración actual. No se crean labels ni se modifica el código.

`ad_user_data` puede ser granted bajo Medición publicitaria en el mapa aprobado. Esto no activa por sí mismo enhanced conversions ni supone envío de campos personales: esas funciones están desactivadas y la capa propia no recoge esos datos. Se mantiene el runtime sin alteraciones.

## 3. Clarity confirmado y fuentes oficiales

Proyecto **Tu Cerrajero Local**, ID `yreuixuypu`. El titular confirma masking Equilibrado, cookies desactivadas por defecto, bots filtrados, Microsoft Ads y Google Ads no conectados, Google Analytics desconectado e IP pública habitual bloqueada para las sesiones internas. No se copia el valor de esa IP a documentación o código.

| Aspecto | Conclusión verificada |
| --- | --- |
| Carga y permiso | El código bloquea el SDK hasta Analítica y envía `consentv2` con `analytics_Storage: granted`, `ad_Storage: denied`. No usa `identify`. Cookies OFF por defecto permite cookies analíticas tras una señal válida. [Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode), [API](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2). |
| Límite de Consent Mode | Consent Mode del proveedor puede medir sin cookies; no basta por sí solo para prometer cero requests. Se conserva nuestro bloqueo previo y la retirada F07. [Gestión de consentimiento](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management). |
| Masking Equilibrado | Oculta contenido considerado sensible, no todo el texto. Inputs/selects se enmascaran y el marcado explícito se conserva. No certifica que todas las URLs o datos personales queden ocultos. [Masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking). |
| Grabaciones y datos | 30 días para grabaciones ordinarias; favoritas/etiquetadas y mapas/clics 9 meses. La FAQ incluye muestras de grabaciones hasta 9 meses. [Retención, actualizada 30/06/2026](https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention), [FAQ](https://learn.microsoft.com/en-us/clarity/faq). |
| Cookies y pestaña | Referencias del código Microsoft: `_clck` 365 días, `_clsk` 1 día y `_cltk` como ID de pestaña en sessionStorage. No son mediciones de esta instalación. [Constantes](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/types/data.d.ts), [implementación](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/src/data/metadata.ts), [inventario oficial](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies). |

**Discrepancia documental externa:** un [blog oficial de octubre de 2025](https://clarity.microsoft.com/blog/clarity-cross-functional-collaboration-guide/) menciona 13 meses para favoritas/etiquetadas. Se prioriza la documentación específica, más reciente, de junio de 2026 y la FAQ: **9 meses**. No se trasladan 13 meses a las políticas ni se inventa un plazo común para todas las tecnologías.

En contacto no se carga Clarity ni Ads por F07; el masking del formulario es una protección adicional, no una afirmación de que se estén grabando esos campos. Los eventos de formulario allí solo pueden llegar a GA4 si procede. La duración de una señal de consentimiento del proveedor, la de sus cookies y la retención de grabaciones son conceptos distintos.

## 4. FormSubmit: decisión y riesgo aceptado

El titular ha decidido conservar FormSubmit para el lanzamiento. Uso previsto: muy bajo volumen, nombre + medio de contacto + mensaje, exclusivamente para responder o preparar presupuesto; sin marketing, perfiles o reutilización comercial adicional. Se conservan endpoint, transporte, validación y funcionamiento.

**Estado:** riesgo contractual/documental conocido y aceptado por el titular, pendiente de sustitución o acreditación futura. No se dispone ni se conoce un DPA firmado/aceptado. No se localizó uno accesible en las fuentes oficiales revisadas. No se afirma inexistencia absoluta de un contrato posible ni incumplimiento del RGPD; tampoco que aceptar este riesgo subsane una obligación contractual.

Verificación pública del 06/10/2026:

- [Privacidad oficial](https://formsubmit.co/privacy.pdf): mantiene fecha efectiva **17/01/2019**. No concreta países, listado de subencargados o garantías específicas de transferencias suficientes para acreditarlos aquí.
- [Documentación](https://formsubmit.co/documentation) y [ayuda](https://formsubmit.co/help): anuncian **30 días** de archivo de envíos, incluidos los datos completos. No confundir con el plazo de la copia recibida en Namecheap.
- No se utilizan documentos de `formsubmit.app`, que es otro proveedor, para justificar `formsubmit.co`.

La política pública informa de la falta de acreditación y mantiene teléfono/email como alternativas. La aceptación del riesgo queda en documentación del titular; no se solicita al visitante que renuncie a derechos ni se añade una casilla para aparentar resolverlo.

**Recepción real pendiente (PR07/PR12).** La suite comprueba respuestas simuladas y éxito validado del endpoint, no la llegada a la bandeja. No se realizó ningún envío ni se cambió el proveedor.

## 5. Raiola y Namecheap; alcance de PR03

El titular confirma **Raiola Networks como alojamiento efectivo** y **Namecheap como proveedor de `info@tucerrajerolocal.com`**. Raiola deja de describirse como «previsto». Eso no significa que este build Astro se haya desplegado.

Se contrastaron el [centro de confianza de Raiola](https://raiolanetworks.com/centro-confianza/) y el [DPA público de Namecheap](https://www.namecheap.com/legal/universal/data-processing-addendum/). No se asignan a este proyecto una retención de backups/logs, un producto concreto de correo, un centro de datos o una lista de subencargados inferidos de información general.

PR03 queda **parcialmente documentado**: ya constan proveedores efectivos, ajustes de cuenta y retención GA4. Permanecen pendientes las evidencias de contratación/plan y condiciones aplicables, entidades/transferencias de cada servicio y procedimientos efectivos de conservación, eliminación y derechos. La documentación pública no acredita por sí sola qué condiciones aceptó cada cuenta.

## 6. Cambios legales y documentales

### Privacidad

- Sustituye la retención GA4 pendiente por 14 meses, con reinicio de datos de usuario y separación de cookies/informes agregados.
- Refleja Signals/User-ID/datos aportados desactivados, no PII hasheada, masking Equilibrado y los datos de ubicación/dispositivo sin GPS preciso.
- Mantiene personalización denegada, ausencia de remarketing/enhanced conversions y excepción de contacto sin Ads/Clarity.
- Aclara finalidad limitada de los datos de consulta, incertidumbre contractual de FormSubmit y 30 días del proveedor frente al buzón.
- Identifica Raiola efectivo y correo Namecheap; concreta las categorías de retención Clarity.

### Cookies

- Añade `tcl_consent_signal` al almacenamiento **necesario**, como fallback localStorage con constante `changed`, sin preferencias completas, PII o atribución.
- Documenta escritura/borrado inmediato y el límite si el navegador impide eliminarlo: el resto no concede permiso ni se lee como consentimiento al inicio.
- Conserva `tcl_consent` y el bloqueo excepcional `tcl_consent_blocked`.
- Distingue Clarity cookies OFF por defecto del permiso posterior por API; publicidad Clarity continúa denegada.
- Identifica `_cltk` como sessionStorage y separa plazos de referencia de los proveedores de expiraciones aún no observadas.

Aviso Legal no requiere cambios: no contradice los ajustes confirmados y conserva su contenido, identidad y enlaces. Se preservan los diagnósticos históricos con notas fechadas en `tracking-consent.md`, `legal-audit.md` y `pre-release-checklist.md`; no se reescriben las auditorías como si las cuentas hubieran estado verificadas desde el principio.

### Fecha visible de las políticas

Inicialmente se conservó la fecha global de `LegalLayout` mientras se solicitaba autorización para modificar el componente. **Resuelto el 06/10/2026 con autorización expresa:** el layout recibe la prop obligatoria y tipada `lastUpdated`, sin valor por defecto. Privacidad y Cookies pasan explícitamente **6 de octubre de 2026**; Aviso Legal pasa **2 de octubre de 2026** y conserva su contenido. No queda otra discrepancia documental detectada dentro del alcance de PR06.

## 7. Pendientes de Network/Application, aún previos al deploy

**PR05 no se cierra.** No se ha intentado sustituir la evidencia de red/cookies por una captura del DOM, un ajuste de cuenta o un test simulado.

La matriz debe registrar requests, destinos, payloads y almacenamiento real para: primera visita limpia; rechazo; solo Analítica; solo Publicidad; todo; cambio/retirada; sincronización entre dos pestañas; persistencia/caducidad; contexto URL/referrer permitido/bloqueado; formulario sin Ads/Clarity incluso con consentimiento. Distinguir peticiones ya en vuelo de nuevas y datos anteriores de cookies creadas por este sitio.

Debe comprobar los IDs aprobados, ausencia de datos personales en eventos propios y de `gclid` bruto en almacenamiento propio, redacción de cuenta, masking efectivo, duración/nombre/dominio/ruta de cookies Ads/Clarity y posibles elementos adicionales. No enviar formularios reales en esta matriz. Verificar que la combinación de medición mejorada y eventos propios no genere doble cómputo de contacto.

Una prueba controlada de recepción real del formulario requiere autorización y datos ficticios, antes/inmediatamente alrededor del release; se registra aparte como PR07. No se considera cubierta por `contact_form_success` ni por `npm run validate`.

## 8. Pendientes exclusivamente del origen desplegado y estado de PR

Solo tras deploy autorizado pueden verificarse el dominio/HTTPS/Secure de esta entrega, configuración efectiva de Raiola, recepción de eventos desde la web final y comportamiento del formulario servido. Repetir PR05 en ese origen es PR11; contacto real, PR12. El routing y SEO servido conservan sus comprobaciones PR10/13 y Search Console PR14; esta tarea no los reabre ni los ejecuta.

Tras confirmar los eventos se podrán crear/importar las conversiones web futuras, evitando doble conteo. No están activas ahora y no bloquean por sí mismas el lanzamiento de la web. La atribución real en cuentas/campañas no se acredita mediante una URL de prueba o un mock.

| ID | Estado tras esta ronda | Lo que no queda acreditado |
| --- | --- | --- |
| PR01 | Decisión del titular: mantener FormSubmit con riesgo aceptado | No resuelto contractualmente; pendiente acreditación o sustitución futura |
| PR03 | Parcialmente documentado | Contratos/planes aplicables, retenciones operativas y procedimientos pendientes |
| PR04 | Cerrado a nivel de cuenta por confirmación expresa | No equivale a Network real ni inspección de paneles por el agente |
| PR05 | Pendiente | Matriz real Network/Application antes del deploy y repetición en HTTPS final |
| PR06 | Cerrado: contenido de políticas y fechas actualizados | Las duraciones aún no observadas siguen diferenciadas y pendientes de PR05; solo una evidencia nueva justificaría otro ajuste |

No se declara resuelto el cumplimiento integral ni se prepara un release candidate en esta tarea.

## 9. Validación y comparación del artefacto

`npm run validate`: **PASS**, Node 24.21.0, salida 0, 06/10/2026.

| Comprobación | Resultado |
| --- | --- |
| Suite completa | **160/160 tests**, 0 fallos |
| Astro check | **210 archivos; 0 errores, 0 warnings, 0 hints** |
| Build público | **65 páginas, 82 archivos** |
| JSON-LD | **61 bloques válidos**, idénticos al inicio |
| Blog | **7 artículos publicados**, mismos MDX y HTML |
| Builds negativos | **8/8**, rechazados por la causa prevista |
| Integración blog / rutas / anclas / recursos / metadata / sitemaps / robots | PASS |
| `.htaccess` | Fuente y dist intactos; contrato estructural PASS |
| Tracking, formulario y assets JS/CSS | Byte-idénticos |

Comparación exhaustiva contra la copia anterior: **80/82 archivos públicos byte-idénticos**. Solo cambian `legal/politica_privacidad.html` y `legal/politica_cookies.html`. Sin altas ni bajas de archivos públicos. No cambia el formulario, blog, schemas, routing, IDs, `.env`, configuración, dependencias, eventos, scripts, estilos ni componentes visuales.

Se revisó el build real en navegador a **1440×900, 390×844 y 320×568** para ambas políticas: seis comprobaciones, H1 único, anclas existentes y sin overflow horizontal. Inspección visual dirigida del inventario nuevo y plazos de conservación; no se rediseña nada. No es una inspección Network/Application ni una validación remota de cuentas.

Evidencia temporal: `/tmp/tcl-tracking-final-current.txt` apunta a la copia y manifiestos; `/tmp/tcl-tracking-final-validate.log` conserva la validación. En esta ejecución la baseline reside en `/var/folders/zq/glq29lc57v500j0p4h98s8bh0000gn/T/tcl-tracking-final-dzc1ezr8`. El informe conserva los resultados sin depender de la permanencia de esos temporales.

### Validación del cierre posterior de fechas — 06/10/2026

Tras el ajuste autorizado de `LegalLayout`, `npm run validate` pasa con **163/163 tests, 8/8 builds negativos, 65 páginas, 61 JSON-LD y 0 errores, warnings o hints**. El control de artefacto valida las tres fechas; tres tests nuevos comprueban el caso correcto y regresiones de fecha compartida, ausente, duplicada o incoherente entre texto y `datetime`.

La comparación con el build anterior a este ajuste da **79/82 archivos públicos byte-idénticos**. Los tres HTML legales cambian el orden/agrupación de estilos emitidos por Astro, con exactamente las mismas reglas y hojas externas. Al excluir esa diferencia de serialización, solo cambian texto y `datetime` de Privacidad y Cookies. Aviso Legal conserva texto y fecha; el resto del artefacto, incluidos scripts, CSS, schemas, blog, formulario, tracking y `.htaccess`, permanece intacto. No se ha cambiado ningún estilo fuente.

Las tres fechas se comprobaron en navegador a **1440×900 y 320×568**, con H1 único y sin overflow horizontal. PR06 queda cerrado; PR05 y los demás pendientes conservan su estado. Evidencia temporal de este ajuste: `/tmp/tcl-legal-date-current.txt` y `/tmp/tcl-legal-date-validate.log`.
