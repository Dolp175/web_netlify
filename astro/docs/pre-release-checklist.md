# Checklist final pre-release

Fecha: **5 de octubre de 2026**. Alcance: auditoría de solo lectura del proyecto Astro, con ejecución de su validación y de Apache local. La única incorporación autorizada es este informe. No se corrige código, no se publica contenido, no se genera un release candidate distinto ni se despliega.

## Dictamen

**El proyecto pasa la validación técnica, pero todavía no está listo para cerrar un release candidate destinado a sustituir íntegramente la web de producción.** Hay **dos bloqueantes reales**: resolver FormSubmit y decidir cómo mantener disponibles las URLs históricas del blog cuyos sustitutos siguen en borrador. No falta otra migración, un refactor global ni una nueva ronda de diseño.

Además quedan **siete tareas necesarias antes del deploy** y **cinco verificaciones post-deploy**. Estos números cuentan las filas PR01–PR14, sin duplicar sus subtareas. Las tareas pre-deploy también deben completarse antes de habilitar públicamente las funciones afectadas; su clasificación no las convierte en opcionales.

F02 y F16 están cerrados. La ausencia de una prueba sobre la configuración efectiva de Raiola no reabre F02; la falta de dirección comercial o de elegibilidad para resultados LocalBusiness no reabre F16.

## Checklist de decisiones y acciones

| ID | Tarea | Estado | Prioridad | Antes del release / deploy / post-deploy | Acción exacta |
| --- | --- | --- | --- | --- | --- |
| PR01 | Encargo y tratamiento de datos de FormSubmit — F01 | Pendiente; formulario conectado y documentación contractual no acreditada | **BLOCKER PRE-RELEASE** | Antes del release con formulario habilitado | Obtener identidad contractual, encargo conforme al art. 28, países, subencargados y garantías de transferencia verificables. Si no se obtiene, aprobar otro mecanismo o la retirada temporal del envío, conservando los canales de contacto. Aplicar y validar esa decisión en una tarea autorizada; una advertencia de privacidad no resuelve el encargo. |
| PR02 | Continuidad de las cinco URLs históricas del blog | Cuatro sustitutos en draft; redirect 2024 correctamente condicionado e inactivo | **BLOCKER PRE-RELEASE** | Antes de fijar el artefacto de sustitución | Autorizar publicación de los cuatro legacy revisados con fechas reales, o aprobar y probar una continuidad explícita del legacy durante la transición. El destino de 2024 debe responder 200 antes de activar su 301. No es necesario publicar los tres artículos nuevos. |
| PR03 | Acreditar contratación y conservación efectiva de proveedores | Proveedores identificados; faltan evidencias de cuenta/plan y procedimientos | **NECESARIO ANTES DEL DEPLOY** | Antes del deploy | Reunir contrato/plan Raiola, producto y condiciones Namecheap y condiciones aplicables de Google/Clarity. Confirmar transferencias, conservación de consultas/logs/copias y procedimiento de eliminación/derechos para los servicios realmente contratados. La ausencia de evidencia en el repositorio no prueba que esos contratos no existan. |
| PR04 | Configuración externa de GA4, Ads y Clarity | Implementación local verificada; cuentas no auditadas | **NECESARIO ANTES DEL DEPLOY** | Antes de habilitar medición pública | Comprobar redacción de email/parámetros, retención GA4, medición mejorada y destinos vinculados; mantener desactivados datos proporcionados por usuarios, signals/personalización y conversiones mejoradas según el contrato aprobado. Mantener auto-tagging Ads y sufijos sin PII. Revisar consentimiento y masking Clarity y ausencia de destinos publicitarios no aprobados. Registrar los ajustes efectivos, sin combinar etiquetas legacy. |
| PR05 | Matriz real de Network/Application | Pendiente; las pruebas de SDK/DOM no la sustituyen | **NECESARIO ANTES DEL DEPLOY** | Antes del deploy, repetición en PR11 | Con navegador y DevTools disponibles, comprobar perfil limpio, rechazo, solo Analítica, solo Publicidad, ambas, cambios/retirada, dos pestañas, persistencia/limpieza y gate URL/referrer. Registrar requests/destinos y cookies/almacenamiento, incluyendo su duración efectiva. En contacto deben excluirse Ads/Clarity aun con consentimiento. No enviar formularios reales en esta matriz. |
| PR06 | Cierre puntual de las políticas con datos efectivos | Omisión concreta del fallback F07 y ajustes declarados pendientes | **NECESARIO ANTES DEL DEPLOY** | Después de PR01/03/04/05 y antes del deploy | Añadir al inventario la señal necesaria y efímera `tcl_consent_signal`; concretar retención GA4 y almacenamiento Ads realmente observado. Reflejar el mecanismo de formulario finalmente elegido y Raiola como proveedor efectivo al entrar en producción. Corregir solo estas discrepancias, sin reescribir las políticas ni inventar plazos. |
| PR07 | Activación y entrega real del formulario | Estados y transporte simulados pasan; recepción no acreditada | **NECESARIO ANTES DEL DEPLOY** | Después de resolver PR01 | Realizar, con autorización expresa y datos ficticios, prueba controlada de activación/recepción en el destinatario real con teléfono solo y con email. Comprobar que éxito/error coinciden con la entrega y que los canales alternativos funcionan. Si se aprueba lanzar sin formulario, documentar esa decisión y sustituir esta prueba por la comprobación de su retirada. |
| PR08 | Preparación del destino Raiola | Artefacto Apache listo; configuración del alojamiento no inspeccionada | **NECESARIO ANTES DEL DEPLOY** | Antes de subir el RC autorizado | Confirmar document root, dotfiles, sustitución del `.htaccess`, módulos y `AllowOverride`, terminación TLS/proxy y reglas del panel. Fijar qué archivos sustituir/preservar según PR02 y disponer de una copia recuperable del sitio anterior. No concatenar las reglas legacy ni asumir que `astro preview` prueba Apache. |
| PR09 | Congelar una versión reproducible y el artefacto final | Working tree correcto pero mayoritariamente sin versionar | **NECESARIO ANTES DEL DEPLOY** | Antes de identificar el RC final | Revisar/versionar explícitamente el trabajo aprobado y registrar revisión, lockfile, Node 24 y variables públicas de build. No añadir `.env`, dependencias ni temporales a ciegas. Tras las decisiones anteriores, ejecutar de nuevo `validate` y Apache, conservar hashes/inventario del artefacto y verificar que solo se entrega el contenido de `dist`, incluido `.htaccess`. |
| PR10 | Routing y recursos en Raiola real | Pendiente de despliegue | **VALIDACIÓN POST-DEPLOY** | Inmediatamente después del deploy | Repetir matriz de rutas públicas, HTTP/www, index, `.html`, slash, queries, directorios, 404, CSS/JS/logo/XML/robots, MIME, caché y compresión. Registrar status/Location/saltos y detectar reglas o cachés previas del hosting. |
| PR11 | Consentimiento y medición en el dominio HTTPS final | Pendiente de despliegue | **VALIDACIÓN POST-DEPLOY** | Inmediatamente después del deploy | Repetir PR05 sobre el origen final: dominio y Secure de cookies, destinos remotos, retirada y sincronización. Verificar que no se emiten eventos propios con PII/gclid bruto y que la atribución permitida no se ha roto. No confundir peticiones ya en vuelo con nuevas. |
| PR12 | Contacto desde la web servida | Pendiente de despliegue | **VALIDACIÓN POST-DEPLOY** | Inmediatamente después del deploy | Probar enlaces `tel:`, WhatsApp, email, formulario/errores y una entrega controlada autorizada desde HTTPS si el formulario está habilitado. Confirmar funcionamiento con cookies rechazadas. No necesita enviar mensajes reales por todos los canales. |
| PR13 | SEO y contenido del release servido | Pendiente de despliegue | **VALIDACIÓN POST-DEPLOY** | Inmediatamente después del deploy | Confirmar metadata/canonical, ausencia de noindex accidental, schemas y logo accesible. Revisar las cuatro URLs editoriales y 2024 según PR02; índice, LatestPosts, relacionados, RSS y sitemaps deben corresponder exactamente a la selección publicada, sin fixtures/drafts. |
| PR14 | Search Console | No acreditado acceso/configuración actual; no se ha enviado nada | **VALIDACIÓN POST-DEPLOY** | Después del smoke test HTTP | Usar la propiedad correcta, comprobar/enviar `https://tucerrajerolocal.com/sitemap.xml` con autorización, inspeccionar URLs representativas y las históricas del blog y observar indexación/canonical/404. Si ya existe propiedad verificada, reutilizarla; no inventar otra verificación ni prometer indexación. |
| PR15 | Advisory residual `http-cache-semantics` | Riesgo residual conocido, sin vía identificada en el output estático | **RECOMENDADO PERO NO BLOQUEANTE** | Seguimiento; reevaluar si cambia arquitectura | Registrar la exposición actual y vigilar corrección efectiva upstream. No actualizar solo para silenciar el advisory. Revisar de nuevo antes de añadir SSR, caché compartida o procesamiento remoto expuesto a visitantes. |
| PR16 | Publicación de los tres artículos nuevos y enlaces L01–L08 | Integrados y revisados; aplazados deliberadamente | **RECOMENDADO PERO NO BLOQUEANTE** | Calendario editorial posterior | Aprobar fechas/publicación cuando proceda; activar enlaces cruzados únicamente con destinos decididos y disponibles. No forma parte del mínimo necesario para preservar las URLs legacy. |
| PR17 | Comprobaciones visuales adicionales y V04 | Sin nuevo defecto acreditado | **RECOMENDADO PERO NO BLOQUEANTE** | Cuando haya dispositivos/capacidades | Smoke test en Safari/Firefox/dispositivo físico y zoom real, teclado virtual y lector de pantalla. V04 es separación visual opcional a 320 px; no exige rediseño ni refactor de CSS. |
| PR18 | Notas documentales antiguas de F02/F16 | Desactualización secundaria, no regresión del código | **RECOMENDADO PERO NO BLOQUEANTE** | Mantenimiento documental | Añadir notas de resolución a referencias activas antiguas de `validation.md`, `contacto.md` y `blog-architecture.md`; conservar los informes históricos de cada ronda. Este checklist identifica cuál es el estado vigente. |
| PR19 | Conversión Ads como configuración de negocio | No hay labels/conversiones específicas inventadas | **RECOMENDADO PERO NO BLOQUEANTE** | Antes de usar esas conversiones en campañas | Decidir objetivos e importaciones GA4/Ads y evitar doble conteo. Su ausencia no impide lanzar la web; no se interpreta como bug de consentimiento. |
| PR20 | Routing F02 | Incluido en dist y probado de nuevo | **YA RESUELTO** | Cerrado localmente | Conservar la implementación; completar solo PR08/10 y la decisión editorial PR02. |
| PR21 | Schema F16 e identidad F10 | Organization + Services; sin establecimiento ficticio | **YA RESUELTO** | Cerrado pre-release | Conservar tipos, ID e identidad actuales. No añadir dirección privada ni intentar forzar LocalBusiness para conseguir resultados enriquecidos. |
| PR22 | SEO técnico F03/F04/F08/F09 | Metadata, rutas, sitemap, robots y logo pasan | **YA RESUELTO** | Cerrado en artefacto | No rehacerlos. Verificar únicamente su entrega real en PR10/13/14. |
| PR23 | F05 dependencias corregibles | devalue actualizado; salida estable | **YA RESUELTO** | Cerrado salvo PR15 | Mantener lockfile y workaround MDX actual; no actualizar dependencias durante el cierre sin causa nueva. |
| PR24 | F06/F07 y datos de tracking | Lógica, IDs y sincronización probados | **YA RESUELTO** | Implementación cerrada | No reabrir el diseño. Completar las evidencias externas PR04/05/11. |
| PR25 | Arquitectura del blog y trabajo editorial integrado | Siete artículos reales, todos draft; E01–E07 aplicadas | **YA RESUELTO** | Cerrado salvo publicación PR02/16 | No remigrar artículos ni volver a integrar el worktree; conservar aislamiento de fixtures y controles de publicación. |
| PR26 | V01–V03, F18/F19 y F21 | Defectos concretos corregidos; F21 sin intervención necesaria | **YA RESUELTO** | Cerrado | Conservar diseño, foco, errores y diversidad municipal. No convertir el cierre en refactor global de CSS. |
| PR27 | Puerta de calidad, F12–F15/F17/F20 | Suite actual verde, sin regresión observada | **YA RESUELTO** | Cerrado | Mantener tests de fechas/H1/IDs, identidad, claims, datos muertos y ausencia de domicilio comercial. La comprobación final del RC se repite en PR09, no exige otro sistema de tests. |

## 1. Bloqueantes reales

### PR01 — FormSubmit

El endpoint sigue activo en `src/data/contact.ts:10–11` y el transporte real en `src/utils/contactSubmission.ts:58–79`. El titular ya declaró que no conoce un DPA aceptado o firmado. `docs/legal-audit.md:149–157` mantiene el bloqueo documental, y ningún trabajo posterior lo ha resuelto.

Se reconsultaron la [política oficial de FormSubmit](https://formsubmit.co/privacy.pdf), que continúa mostrando fecha efectiva 17/01/2019, y su [documentación oficial](https://formsubmit.co/documentation), que declara archivo de envíos durante 30 días. No se localizó un DPA público suficiente para acreditar este proyecto. Esto no demuestra que el proveedor no pueda facilitarlo por otro canal. El [criterio de la AEPD sobre encargo](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/8-responsable-y-encargado-del-tratamiento/FAQ-0238-cual-seria-el-contenido-del-contrato-de-encargo-de-tratamiento) exige formalización vinculante, no solo una política pública.

La solución requiere una decisión del titular. No se recomienda rediseñar el formulario ni se afirma que los estados de error estén rotos. Las pruebas simuladas pasan; el riesgo pendiente es el tratamiento real y su acreditación.

### PR02 — Continuidad editorial al sustituir producción

Actualmente `dist/blog/` solo contiene `indice.html`, `rss.xml` y `sitemap.xml`. Reemplazar íntegramente la web legacy por este artefacto sin una estrategia adicional deja ausentes estas rutas históricas:

- `/blog/mejores-bombines`
- `/blog/mejores-cerrojos`
- `/blog/mejores-marcas-cerraduras`
- `/blog/porque-cerrajero-madrid-es-caro`
- `/blog/mejores-bombines-2024`

Las cuatro primeras tienen sustituto integrado pero no publicado. La quinta está destinada a un 301 a bombines, cuya condición `-f` en `public/.htaccess:9–10` impide enviarla a un destino ausente. Esa guarda es correcta y no debe quitarse para aparentar que la migración está terminada.

La decisión no es volver a discutir qué slug sustituye a 2024: ya está aprobado. Falta decidir **cuándo publicar los cuatro destinos históricos o cómo mantenerlos accesibles durante la transición**. Conservar archivos legacy sin más tampoco es un plan validado: deben revisarse reglas y resultado del document root final. Publicar los tres artículos nuevos puede esperar.

## 2. Acciones necesarias antes de desplegar

Son PR03–PR09. Hay tres separaciones importantes:

1. **Código probado frente a cuenta externa:** los IDs, el gate y la sincronización están comprobados; los ajustes de GA4/Ads/Clarity no se pueden deducir del bundle. No hay autorización ni evidencia de cambios de cuenta en esta auditoría.
2. **Prueba local posible frente a prueba exclusiva de Raiola:** Network/Application con proveedores reales puede completarse antes del deploy en un navegador con herramientas adecuadas. No debe relegarse toda esa validación a producción. Se repetirá en HTTPS real por las diferencias de origen y configuración remota.
3. **Build correcto frente a versión reproducible:** el working tree contiene el trabajo válido, pero el HEAD actual no lo representa. Al inicio había **14 archivos rastreados modificados y 305 archivos no rastreados en Astro**; solo 29 estaban rastreados. Rama `astro-rebuild`, último commit `7897494` del 23/09/2026. Entre los no rastreados están páginas, tests, informes, schemas, scripts y `.htaccess`, no solo material prescindible. Un despliegue desde un clon de HEAD no produciría esta web. Hay que revisar y registrar la versión aprobada sin sobrescribir trabajo actual ni incorporar secretos/temporales indiscriminadamente.

### Legales: ajustes concretos, sin reabrir todo el trabajo

Aviso Legal, Privacidad y Cookies ya contienen identidad confirmada y distinguen domicilio jurídico de establecimiento comercial. F16 no obliga a modificar esa identidad legal. F02 y los artículos todavía en draft no introducen una contradicción legal nueva.

Sí permanecen estos puntos concretos:

- `src/pages/legal/politica_cookies.astro:42–76` enumera `tcl_consent` y `tcl_consent_blocked`, pero omite **`tcl_consent_signal`**, que `src/lib/tracking/sync.ts:3–5,69–73` utiliza como pulso `changed` de fallback en localStorage y elimina inmediatamente. No contiene preferencias, timestamps, PII ni atribución; es almacenamiento técnico necesario, no una nueva categoría de seguimiento. Su omisión requiere completar el inventario, no cambiar F07.
- `src/pages/legal/politica_privacidad.astro:93` dice expresamente que la retención de la propiedad GA4 está pendiente. Debe reflejar el ajuste efectivo, que no es la duración de `_ga`.
- `politica_cookies.astro:70,74` declara pendiente la inspección de duración efectiva Ads y `_gcl_ls`. No sustituirlo por un plazo supuesto; resolverlo con PR05 y la configuración de cuenta.
- `politica_privacidad.astro:69` llama a Raiola proveedor «previsto», correcto durante preparación; adaptar cuando sea efectivo. Los apartados de FormSubmit deberán corresponder a la solución aprobada en PR01.
- Los planes, conservación de logs/copias, derechos y transferencias no quedan acreditados simplemente porque exista una política bien redactada. PR03 concreta ese trabajo operativo ya recogido en la auditoría legal.

### Variables e identidad de tracking

`.env` contiene los tres IDs aprobados y está ignorado por Git; `.env.example` está vacío deliberadamente. Las **58 configuraciones del HTML generado** contienen:

| Proveedor | ID actual |
| --- | --- |
| GA4 | `G-7Z7DRY8V01` |
| Google Ads | `AW-11297998145` |
| Clarity | `yreuixuypu` |

Los IDs se incorporan **durante el build**. No hace falta colocar `.env` en el alojamiento de HTML estático. Si se construye en otro entorno, debe recibir estas variables; no depender del `.env` local ignorado. No se detecta uso de los IDs legacy excluidos en la configuración pública vigente.

La política F06 es una allowlist estructural de URL/referrer/hash, no un detector universal de PII. Los eventos propios usan rutas sin query y no guardan/reenvían el `gclid` bruto; los proveedores pueden procesar atribución nativa bajo consentimiento. No introducir PII dentro de UTM permitidas. F07 usa cookie como autoridad, BroadcastChannel/fallback/sondeo y protege el formulario de la recarga; contacto excluye Ads/Clarity aun con permiso y admite GA4. Son decisiones ya aprobadas, no incidencias nuevas.

## 3. Pruebas que solo pueden hacerse en Raiola

El contrato Apache está implementado y **se ha vuelto a probar en esta auditoría**, no solo leído en un informe:

- `npm run test:routing-apache`: **232/232**, Apache 2.4.62 local, HTTP y TLS reales, 58 páginas y 15 recursos.
- `public/.htaccess` y `dist/.htaccess` idénticos; artefacto real no modificado por el runner.
- Rutas limpias, compatibilidad `.html`, slash final, index, host/protocolo, queries, recursos, XML/robots, directorios y 404 comprobados.
- El redirect 2024 se prueba con destino presente/ausente en copia de prueba. **El destino real sigue en draft**; la prueba no lo publica.

Lo que sigue sin poder darse por verificado es la configuración efectiva de Raiola: document root real, permisos/módulos, proxy/TLS/panel, caches y entrega final de archivos. Se resolverá con PR08 y PR10. No se deduce el comportamiento del hosting de una preview Astro, ni se cambia la regla para confiar arbitrariamente en cabeceras del cliente.

El 404 actual es una respuesta 404 real de Apache; no existe obligación técnica de crear una página 404 de diseño personalizado antes del release. Assets/XML no reciben reescrituras de páginas. No hay otro fragmento pendiente de insertar en `.htaccess`.

## 4. Tareas post-deploy

PR10–PR14 constituyen **cinco verificaciones**, no cinco cambios de implementación previstos:

1. Routing/recursos/headers reales en Raiola.
2. Red, almacenamiento y consentimiento en el origen HTTPS definitivo.
3. Contacto y entrega controlada, si se habilita formulario.
4. HTML SEO/schema y selección editorial realmente servidos.
5. Search Console y observación posterior de rastreo/indexación.

Search Console no se ha abierto ni modificado. No se afirma que falte una propiedad: hay que comprobar la que use el titular. El sitemap global actual ya está generado, con rastreo permitido y referencia desde robots. No hace falta crear otro índice de sitemaps ni enviar simultáneamente una lista manual de artículos.

## 5. Mejoras opcionales que NO deben retrasar el lanzamiento

- **PR15, advisory residual:** árbol instalado Astro 7.3.3 → `http-cache-semantics` 4.2.0. La [ficha GHSA-ch52-4w7c-c8xp](https://github.com/advisories/GHSA-ch52-4w7c-c8xp), consultada el 05/10/2026, sigue declarando severidad alta y ninguna versión corregida. La [incidencia del mantenedor](https://github.com/kornelski/http-cache-semantics/issues/56) no acredita una solución. Astro lo utiliza en imágenes remotas durante build, mediante `storable()`/`timeToLive()`, no como caché compartida de peticiones de visitantes. `astro.config.mjs:10–12` mantiene salida estática y no hay imágenes remotas aportadas por usuarios. **No se identifica una vía de explotación en este artefacto**, por lo que sigue siendo no bloqueante en esta arquitectura. No equivale a «cero vulnerabilidades» ni a aceptar el riesgo en nombre del titular. No se actualizaron dependencias.
- **PR16, enlaces y artículos nuevos:** L01–L08 siguen siendo un plan editorial futuro. Los tres artículos nuevos no tienen que publicarse para lanzar; no falta integrarlos.
- **PR17, visual/multinavegador:** V01–V03 tienen corrección y evidencias. V04 es una mejora menor. Las limitaciones de zoom real, texto aumentado, reduced-motion efectivo, otros motores, dispositivo físico y lector de pantalla siguen explícitas; no son por sí mismas defectos reproducidos ni un motivo para reconstruir la web.
- **PR18, documentación secundaria:** `docs/validation.md:41` aún dice F16 pendiente; `docs/contacto.md:5` menciona ProfessionalService; `docs/blog-architecture.md:77,229,294` conserva integración F02/sitemap pendiente en texto histórico. Los informes más recientes y el código los dan por cerrados. `docs/legal-audit.md:173–177` describe el alcance de aquella ronda, no demuestra que F16 siga abierto hoy. Conviene añadir referencias de cierre, conservando la historia.
- **PR19, campañas:** definir conversiones/labels cuando se vayan a utilizar. No inventar ahora eventos de Ads ni vincular destinos para completar una lista genérica.

**F21 debe permanecer sin refactor global.** No hay evidencia nueva que lo justifique. Se mantienen las diferencias de composición entre servicios, distritos y municipios y el diseño de Getafe.

## 6. Elementos ya cerrados y que no deben reabrirse

### Schema F16

El artefacto actual tiene **54 bloques JSON-LD válidos**, no los 53 de las rondas anteriores: F16 añadió la identidad en home. Hay 54 definiciones idénticas de **una Organization con un único `@id` estable**, 52 Service, 48 BreadcrumbList, 47 WebPage y un ContactPage. Las áreas de cada servicio se conservan; la repetición del proveedor no crea sucursales.

No aparecen ProfessionalService/Locksmith/LocalBusiness, PostalAddress comercial, calle, código postal, geo, mapa ni establecimiento visitable en estos schemas. El domicilio jurídico no se publica como negocio abierto al público. Logo real incluido en dist. La validación estructural local pasa y `docs/schema-service-area-business.md:83` documenta el validador oficial sobre los 54 bloques exactos, sin errores ni advertencias.

No queda una decisión semántica pre-release ni necesidad de inventar dirección para Google. Tras desplegar se comprobará el HTML real y la rastreabilidad del logo/breadcrumbs; no se promete elegibilidad LocalBusiness.

### Blog: inventario actual completo

| Artículo / slug | Origen | Fecha actual | Estado |
| --- | --- | --- | --- |
| `mejores-bombines` | Legacy reescrito | 2026-10-04 | `draft: true` |
| `mejores-cerrojos` | Legacy reescrito | 2026-10-04 | `draft: true` |
| `mejores-marcas-cerraduras` | Legacy reescrito | 2026-10-05 | `draft: true` |
| `porque-cerrajero-madrid-es-caro` | Legacy reescrito | 2026-10-05 | `draft: true` |
| `amaestramiento-de-llaves` | Nuevo; integrado del worktree | 2026-10-04 | `draft: true` |
| `cerraduras-inteligentes-guia` | Nuevo; integrado del worktree | 2026-10-04 | `draft: true` |
| `puerta-blindada-acorazada-seguridad` | Nuevo pilar; integrado del worktree | 2026-10-04 | `draft: true` |

Son **siete artículos reales**, con slugs únicos y fechas válidas pero provisionales; ninguno tiene `updatedDate`. Además existe `borrador-de-ejemplo.md`, también draft, fecha 2026-01-10 y relacionados desactivados: no cuenta como artículo real ni se publica. No existe un artículo nuevo de bombines-2024, por decisión expresa de consolidación.

- Los siete trabajos están integrados. Los tres del worktree ya no están pendientes de copia. Todos tienen render/validación individual documentados: cinco en `blog-cross-editorial-fixes.md:85–129`, marcas en su dossier `:104–158` y precio en el suyo `:109–157`.
- E01–E07 están aplicadas. L01–L08 **no** están implementadas, tal como se pidió. No hay enlaces editoriales entre borradores; los enlaces comerciales actuales apuntan a destinos existentes.
- Relacionados está habilitado en los siete, por default o explícitamente. Selecciona hasta dos **publicados de la misma categoría**, excluyendo el actual. Una categoría con una única publicación no tiene por qué mostrar relacionados; no es un fallo.
- Build real: **cero artículos HTML, cero items RSS, sitemap parcial solo `/blog/indice`, sitemap global 58 URLs sin artículos y LatestPosts sin bloque vacío**. No hay contenido de fixtures público.
- Las previews de desarrollo tienen `noindex,nofollow`, sin BlogPosting ni relacionados. La exclusión pública se consigue no generando las rutas, no solo mediante noindex.
- Confirmar fecha y autorización forma parte de PR02/16 al publicar; no hay que cambiar las fechas de los borradores durante esta auditoría. Si se publican los cuatro legacy, el número esperado de páginas cambiará; no se debe forzar artificialmente la baseline de 58.

### Otros cierres

- F03/F04/F08/F09: metadata específica, navegación interna, canonical, sitemap/robots y recurso de identidad presentes y comprobados.
- F05: corrección de devalue conservada; residual tratado separadamente en PR15. Workaround MDX sigue justificado por reproducción documentada.
- F10: identidad global independiente de Centro. F16 la ha evolucionado posteriormente sin reintroducir domicilio comercial.
- F11–F14: validación reproducible, fechas inválidas rechazadas, fixtures aislados y H1/IDs protegidos.
- F15/F17/F20: copy de atención directa corregido en su ronda, contenido muerto retirado y domicilio antiguo eliminado/documentado. No hay evidencia nueva que justifique reabrirlos.
- F18/F19 y V01–V03: foco, anuncios de errores, contraste, TOC y convivencia menú/banner corregidos y cubiertos por pruebas. La auditoría visual recorrió 58 rutas y la regresión documenta 290 combinaciones; **esta tarea no afirma haber repetido esa inspección visual ni Network**.

## Evidencia, cobertura y validación de esta auditoría

Se cruzaron `AGENTS.md`, el árbol completo de fuentes/configuración/scripts/tests/assets/docs, estado de Git, `.env` sin exponer secretos, colección real y todos los archivos de dist. Se leyeron las auditorías y rondas técnicas 1/2A/2B/2C, visual y sus correcciones, legal, schema de área de servicio, routing/matriz Apache, redirects, auditoría/fixes editoriales y documentación de validación.

Para el blog se contrastaron además arquitectura, despliegue SEO, integración del worktree, legacy-drafts-round1 y los dossiers de amaestramiento, smart-locks, door-security, marcas y precio. Las notas antiguas se interpretan por fecha y alcance: no se convierten automáticamente en pendientes actuales. No se ha accedido a cuentas privadas, configuración de Raiola, bandejas de correo o Search Console; no se ha transmitido un formulario ni modificado producción.

| Comprobación actual | Resultado |
| --- | --- |
| `npm run validate` | **PASS**, salida 0 |
| Suite completa | **160/160 tests**, 0 fallos, omitidos o cancelados |
| Astro check | **210 archivos; 0 errores, 0 warnings, 0 hints** |
| Build público | **58 páginas**, **75 archivos** |
| JSON-LD del dist, parseo e identidad/cobertura | **54 bloques**, contrato validado |
| HTML, metadata, rutas, anclas, recursos | PASS |
| Sitemap global / robots | **58 URLs**, rastreo permitido y referencia correcta |
| Integración aislada del blog | PASS; contenido real intacto |
| Builds negativos | **8/8** rechazados por su causa prevista |
| Contrato y copia `.htaccess` | PASS |
| Apache local HTTP/TLS | **232/232**, artefacto real intacto |
| Comparación con el inicio | **75/75 archivos públicos byte-idénticos**; fuentes/config/env/tests/contenido sin cambios |

Los ocho negativos cubren fecha de publicación vacía, fecha YAML imposible, actualización vacía, H1 Markdown/HTML/MDX y dos colisiones de IDs. La suite utiliza SDK y transporte simulados: no acredita la matriz remota pendiente ni entrega real de correo.

Se conservaron hashes de los **338 archivos existentes** no derivados y estado Git antes de analizar; todos permanecen intactos. La única adición al proyecto es `docs/pre-release-checklist.md`. Los cambios y archivos no rastreados que ya existían no se han revertido ni atribuido a esta tarea. Los directorios derivados del build se regeneraron por la validación solicitada, sin diferencias en su artefacto público.

Evidencia temporal de esta ejecución:

- `/tmp/tcl-prerelease-validate.log`
- Directorio de snapshots indicado en `/tmp/tcl-prerelease-current.txt`.
- `/tmp/tcl-prerelease-apache-20261005.log`
- `/tmp/tcl-prerelease-apache-20261005/run-cR5zX3/summary.json` y `matrix.json`.

Este informe conserva los resultados relevantes; la eliminación de temporales no cambia los pendientes identificados.

## Próximos pasos en orden

1. **Resolver PR01:** documentación contractual suficiente de FormSubmit o decisión autorizada sobre el mecanismo de contacto.
2. **Resolver PR02:** aprobar publicación de los cuatro destinos legacy con fechas reales o continuidad explícita; mantener los tres nuevos en draft si aún no se quieren publicar.
3. **Cerrar PR03/04:** contratos/retención y ajustes efectivos de las cuentas. No cambiar IDs ni incorporar etiquetas legacy.
4. **Ejecutar PR05/07:** matriz real Network/Application y prueba de entrega autorizada después de resolver el proveedor.
5. **Aplicar en una tarea posterior PR06:** ajustar únicamente las políticas a los hechos confirmados y al fallback técnico omitido.
6. **Confirmar PR08 y completar PR09:** plan/document root Raiola, versión aprobada y entorno; validar el artefacto definitivo y entonces preparar el RC identificable.
7. **Solo con autorización de despliegue**, subir ese artefacto y ejecutar PR10–PR13 inmediatamente. Después completar PR14 en Search Console.

**Balance: 2 bloqueantes reales, 7 tareas pre-deploy, 5 verificaciones post-deploy.** La base técnica está preparada para este cierre; el release candidate final no debe fijarse mientras sigan sin decidir el formulario y la continuidad del blog. No hace falta abrir más municipios, rediseñar, refactorizar CSS ni reabrir F02/F16.

## Nota de resolución — 2026-10-05: PR02 cerrado en el build local

Con autorización expresa posterior a esta auditoría, **PR02 queda resuelto**: los cuatro artículos legacy reescritos y los tres artículos nuevos pasan a `draft: false`, todos con `publishDate: 2026-10-05` como fecha editorial de esta versión y sin `updatedDate` inventado. Se activaron únicamente L01–L08. El historial, las tablas y los resultados anteriores se conservan como fotografía previa a esta resolución.

El build actual genera **65 páginas**, **61 JSON-LD**, índice/RSS con 7 artículos, sitemap del blog con 8 URLs, sitemap global con 65 y LatestPosts con 3. `npm run validate`: **160/160 tests, 8/8 negativos, 0 errores, 0 warnings y 0 hints**. Apache real: **239/239**, más una matriz temporal ampliada **248/248**; el redirect de bombines 2024 resuelve en un solo 301 al artículo publicado y termina en 200. No hay diferencias públicas inesperadas ni cambios en los schemas anteriores, tracking, legales o `.htaccess`.

La fecha de los cuatro legacy no pretende reconstruir su primera publicación histórica. El cierre es local y no acredita un despliegue. Detalle de URLs, enlaces, revisión responsive y comparación antes/después en [blog-release-publication.md](blog-release-publication.md). Esta nota cierra únicamente PR02; no resuelve PR01 ni autoriza continuar los demás pendientes. No se hizo deploy, commit ni tag.

## Nota de actualización — 2026-10-06: cuentas externas, privacidad y legales

El titular confirma manualmente la configuración externa detallada en [tracking-consent.md](tracking-consent.md), sección «Configuración externa confirmada — octubre de 2026». Esta nota actualiza el estado operativo sin borrar el diagnóstico histórico de la tabla inicial ni presentar una confirmación de cuenta como prueba Network.

| ID | Estado vigente | Acción que permanece |
| --- | --- | --- |
| PR01 | **FormSubmit se mantiene por decisión del titular, con riesgo contractual/documental conocido y aceptado para el lanzamiento** | Sigue sin DPA acreditado ni información pública suficiente sobre países/subencargados/transferencias; pendiente acreditación o sustitución futura. No es un bug del formulario, ni se afirma incumplimiento o conformidad global. La aceptación no aporta el contrato pendiente. |
| PR03 | **Parcialmente cerrado/documentado** | Raiola efectivo, correo Namecheap y retención GA4 confirmados. Completar evidencias de contrato/plan, condiciones de cuentas y procedimientos de conservación/eliminación/derechos no acreditados. No inventar plazos de logs/backups ni ubicación de un producto de correo no identificado. |
| PR04 | **Cerrado a nivel de cuenta por confirmación expresa del titular** | No volver a tratar como pendientes Signals, retención, redacción, datos aportados, personalización o conexiones confirmadas. La medición efectiva y la atribución se verifican en PR05/11. Las conversiones web nuevas siguen siendo un plan posterior, no una configuración actual. |
| PR05 | **Pendiente** | Matriz real Network/Application antes del deploy: categorías, retirada, pestañas, persistencia, gate URL, excepción de contacto y almacenamiento/duraciones efectivos. Repetir en el origen HTTPS final (PR11). |
| PR06 | **Cerrado — políticas y fechas actualizadas el 06/10/2026** | Privacidad y Cookies muestran 6 de octubre de 2026; Aviso Legal conserva 2 de octubre de 2026. No queda otra discrepancia documental detectada en este alcance. PR05 sigue pendiente y solo requerirá un ajuste posterior si aporta evidencia nueva. |

GA4 utiliza 14 meses para usuarios/eventos y reinicio por actividad para datos de usuario; no se confunde con cookies. Clarity conserva el bloqueo previo y `consentv2`; su retención se basa en documentación actual, no en un blog antiguo discrepante. Cookies incorpora `tcl_consent_signal` como fallback localStorage necesario y efímero. Aviso Legal no tiene contradicciones provocadas por los ajustes y permanece intacto.

**PR07 sigue pendiente:** prueba controlada autorizada de activación/recepción real, con datos ficticios, antes o inmediatamente alrededor del release. Los mocks y la confirmación del endpoint no prueban entrega en el buzón. No se ha enviado correo. La preparación/validación del hosting, congelación del artefacto y comprobaciones post-deploy mantienen su estado; no se generan RC, commit o tag ni se despliega.

Validación de esta ronda: **160/160 tests, 8/8 builds negativos, 65 páginas, 61 JSON-LD, siete artículos publicados y 0 errores/warnings/hints**. Solo cambian los dos HTML de las políticas: **80/82 archivos públicos byte-idénticos**, incluidos tracking, formulario, blog, schemas y `.htaccess`. Detalle y fuentes en [external-tracking-final-state.md](external-tracking-final-state.md).

## Nota de resolución — 2026-10-06: PR06 cerrado tras autorizar fechas por página

El titular ha autorizado el ajuste mínimo de `LegalLayout`: `lastUpdated` es una prop obligatoria y tipada, sin valor por defecto. Las tres páginas pasan explícitamente su fecha: **Privacidad y Cookies, 6 de octubre de 2026; Aviso Legal, 2 de octubre de 2026**. Se elimina la fecha global compartida que ya no tiene consumidores. No se modifica ningún otro texto legal, estilo, tracking, consentimiento o funcionalidad.

El validador del HTML generado comprueba el texto y `datetime` de cada página. Tres tests nuevos cubren las fechas correctas y rechazan fecha compartida incorrecta, ausencia, duplicación o incoherencia entre texto y atributo. `npm run validate`: **163/163 tests, 8/8 builds negativos, 65 páginas, 61 JSON-LD y 0 errores/warnings/hints**. Revisión en navegador a 1440×900 y 320×568: fechas correctas, un H1 por página y sin overflow horizontal.

Comparación con el artefacto inmediatamente anterior: **79/82 archivos byte-idénticos**. En los tres HTML legales Astro reordena/reagrupa bloques de estilos sin cambiar sus reglas ni los CSS externos; descontando esa serialización, las únicas diferencias son el texto y `datetime` de Privacidad/Cookies. El contenido y fecha de Aviso Legal permanecen idénticos. PR06 queda cerrado; esta nota no cambia el estado de los demás pendientes ni autoriza despliegue.
