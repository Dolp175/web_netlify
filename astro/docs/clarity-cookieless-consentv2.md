# Microsoft Clarity: ConsentV2 y recogida sin cookies

Fecha: **23 de octubre de 2026**. Solo integración Clarity, pruebas y correcciones factuales imprescindibles. Sin cambios de cuenta, dependencias, release candidate, despliegue ni acceso a Raiola.

## Auditoría previa

Se revisaron `BaseLayout`, `ConsentManager`, `tracking.ts`, los módulos de configuración, consentimiento, proveedores, persistencia, sincronización y eventos, las políticas y sus pruebas. Git estaba limpio en `981c695bf738eb180097cf078c0b1674883110fa`.

Clarity ya usaba ConsentV2 con almacenamiento publicitario denegado. Sin embargo, la creación de `window.clarity` y la descarga del tag dependían de Analítica. Al retirar ese permiso se recargaba el documento para detener el SDK; Clarity y Ads estaban excluidos de los formularios por ese motivo. Google y Clarity compartían un controlador, pero sus cargadores y destinos eran independientes. El control de carga única ya existía.

Identificador conservado: **`yreuixuypu`**. No se incluyen secretos ni contenido de `.env`.

## Comportamiento actual

| Elección válida | `analytics_Storage` de Clarity | `ad_Storage` de Clarity | Google |
| --- | --- | --- | --- |
| Sin decisión o rechazo | `denied` | `denied` | No carga |
| Solo Analítica | `granted` | `denied` | GA4, sin Ads |
| Solo Medición publicitaria | `denied` | `denied` | Ads, sin GA4 |
| Ambas | `granted` | `denied` | GA4 y Ads |
| Retirar Analítica | `denied` | `denied` | GA4 desactivado; Ads conserva su elección |

Clarity se inicia sin esperar al banner, **si existe un ID válido y la URL y el referente superan la política de privacidad existente**. JavaScript desactivado, bloqueadores o direcciones no admitidas siguen impidiendo la carga. No se ha debilitado F06 para forzar medición.

Orden: leer preferencia → crear cola → encolar ConsentV2 → insertar tag asíncrono una sola vez. Una elección analítica guardada se comunica directamente como `granted`, sin paso artificial por `denied`. Las notificaciones repetidas y la reevaluación del inicializador no duplican tag, listeners ni vistas iniciales. El controlador solo confirma una llamada ConsentV2 que haya podido entregar/encolar; un error síncrono no se propaga a la interfaz y permite reintento en la sincronización siguiente.

Al retirar Analítica, se comunica `denied`, se eliminan las cookies accesibles `_clck`/`_clsk` y el almacenamiento de sesión correspondiente, y Clarity continúa sin cookies. No hay recarga por esa retirada. **Se conserva la recarga existente al retirar Ads**, y también la protección que termina el contexto si una URL cargada deja de ser admisible. Son motivos independientes de Clarity cookieless.

Clarity puede ahora cargarse en contacto; los campos mantienen su enmascaramiento explícito. Ads sigue excluido de formularios. No se cambia el envío ni se guarda el borrador. Los eventos propios de contacto y la etiqueta genérica de procedencia publicitaria de Clarity siguen requiriendo Analítica; no se han añadido identificadores, eventos ni copias de `gclid`.

La cookie de preferencias, su versión y duración, el fail-closed del almacenamiento, BroadcastChannel/storage/polling y los destinos y eventos de Google permanecen iguales. No hay UET ni Microsoft Ads: aceptar Google Ads **nunca** concede almacenamiento publicitario a Microsoft.

## Límites del modo sin cookies

Microsoft documenta identificadores por página: no se mantiene una sesión entre páginas ni la identificación de visitantes recurrentes de la misma forma, y los embudos de varios pasos pierden continuidad. Que no haya cookies **no significa ausencia de recogida de datos ni anonimato garantizado**; el SDK puede leer URL, referente e interacciones. La política de URLs existente sigue siendo necesaria.

`ad_Storage: denied` evita conceder cookies publicitarias de Microsoft. En contextos limpios se comprueba también la ausencia de MUID. La web no puede borrar una MUID preexistente de otro dominio ni controlar cookies de otros servicios; no se promete ese control.

## Panel del propietario

Verificar **Clarity → Settings → Setup → cookies desactivadas por defecto / Consent Mode habilitado**. Conservar `yreuixuypu` y el enmascaramiento configurado. La confirmación histórica del titular del 06/10 decía cookies desactivadas; esta tarea no ha inspeccionado ni modificado la cuenta. El filtro de bots o la exclusión de IP del propietario pueden afectar a lo que aparece en el panel, aunque el transporte funcione. No se han eludido esos filtros.

## Comprobación manual en DevTools

En un perfil limpio, Network debe mostrar una sola petición `/tag/yreuixuypu`, el SDK oficial y respuestas de `/collect` antes de elegir. Application → Cookies debe carecer de `_clck`, `_clsk` y MUID. Registrar solo nombres y estado, no valores ni datos de visitantes.

```js
clarity('metadata', (_data, _upgrade, consent) => {
  console.log(consent);
}, false, true, true);
```

El SDK observado devuelve `analytics_Storage` / `ad_Storage` con valores `denied` o `granted`, más un campo `source` del proveedor. No añadimos ni inventamos `source` en la aplicación. Después de aceptar Analítica deben aparecer las cookies analíticas y cambiar solo ese permiso; tras revocarlo deben desaparecer y continuar `/collect`. Una recarga posterior debe utilizar directamente la preferencia guardada.

## Correcciones factuales de textos

No se cambian estilos, estructura ni textos comerciales.

- Banner: «Con tu permiso, usamos Google Analytics y Clarity…» deja paso a una frase que explica que Clarity funciona sin cookies y que el permiso activa sus cookies y Google. La categoría Analítica distingue las cookies de Clarity de su recogida limitada. La nota de retirada separa Analítica de Ads y mantiene la protección del formulario.
- Aviso de persistencia fallida: sustituye el bloqueo genérico de medición por bloqueo de cookies opcionales y continuidad cookieless de Clarity.
- Cookies: se corrigen las frases «no cargamos… Clarity», «tampoco enviamos mediciones sin cookies», «solo cargamos su script tras aceptar» y la exclusión de contacto. Se distingue carga del SDK de cookies, se explica la retirada sin recarga y se mantiene la limitación sobre cookies de terceros.
- Privacidad: se acota «solo con tu consentimiento» a Google y a cookies de Clarity; se sustituyen «ninguno de estos tres proveedores se carga antes…» y la exclusión de contacto. Se explicita la lectura nativa de URL en modo sin cookies y la falta de continuidad entre páginas. No se atribuye una base jurídica nueva ni se redacta una garantía legal.
- Privacidad y Cookies muestran **23 de octubre de 2026**; Aviso Legal conserva **2 de octubre de 2026**. Titles, descriptions, canonicals, schema y enlaces se conservan.

Los informes anteriores son históricos. Esta nota sustituye exclusivamente sus afirmaciones sobre carga condicionada y exclusión de Clarity en formularios; no reabre las cuentas de Google ni los demás hallazgos.

## Validación y evidencia

### Automatización reproducible

Node **24.21.0**. `npm run build` y `npm run validate`: **PASS**.

- **220/220** tests unitarios (antes 206). **64/64** en las tres suites de consentimiento/cliente/persistencia afectadas. Se añaden estados cookieless, cola inicial, preferencias guardadas, idempotencia, retirada/reaceptación, URL insegura aun estando denied, errores de API y reintentos. Permanecen las pruebas de sincronización, persistencia, Google y lectura de layout nula al mostrar el banner.
- **8/8** builds negativos editoriales, **2/2** regresiones SEO bloqueadas e integración aislada del blog: PASS.
- **244/244** comprobaciones Apache/routing; **128/128** escenarios Chrome (108 anteriores + 20 Clarity). La matriz conserva desktop, tablet, móvil y 320 px. Nuevos casos en 1440×900 y 390×844.
- **66 páginas, 8 artículos, 62 JSON-LD, 83 archivos públicos**. Astro check/build: **0 errores, 0 warnings, 0 hints**.

El helper `scripts/lib/clarity-browser.mjs` es una **simulación explícita del contrato**, no el SDK de Microsoft: comprueba cola antes de insertar, transiciones, cookies del fixture, recogida simulada, doble inicializador, bloqueo del tag, URL no admitida y conservación del formulario. La suite automática intercepta todo tráfico remoto y no envía formularios. Un bloqueo intencionado del SDK produce el error de red esperado del navegador, pero ninguna excepción de la aplicación.

### SDK y endpoint reales

Comprobación separada del build local en Chrome **155.0.8059.85**, SDK Microsoft **0.8.72-beta**, contextos limpios **1440×900 y 390×844**. Se descargaron el tag `yreuixuypu` y el SDK reales; `/collect` respondió **204** antes de elegir y en todos los estados. Google se interceptó con una respuesta vacía para aislar esta comprobación; no se pretende validar su transporte real aquí.

| Estado observado en ambos tamaños | Cookies de Clarity | ConsentV2 observado | Recogida real |
| --- | --- | --- | --- |
| Nueva visita | Ninguna | denied / denied | `/collect` 204 |
| Rechazar desde el banner | Ninguna | denied / denied | Continúa |
| Aceptar solo Analítica | `_clck`, `_clsk` | granted / denied | Continúa |
| Recargar con Analítica guardada | `_clck`, `_clsk` | granted / denied desde la primera llamada | Continúa |
| Revocar Analítica | Ninguna | denied / denied | Continúa sin recarga |
| Recargar con rechazo guardado | Ninguna | denied / denied desde la primera llamada | Continúa |

La cookie necesaria `tcl_consent` permanece después de elegir. **No aparece MUID**. Un tag por documento y ningún tag adicional al cambiar las preferencias. Las únicas recargas del ensayo fueron las solicitadas explícitamente para probar preferencias guardadas. Sin errores de consola, excepciones ni 404 de Clarity en la ejecución final.

**CLS 0** en los doce estados observados. La traza inicial de DevTools no contiene Layout síncrono atribuido al bundle BaseLayout en ninguno de los dos tamaños: el reflow del banner corregido anteriormente no reaparece. Sí existen dos lecturas de layout del código inline de navegación ya existente; no se afirma que toda la web carezca de layouts ni se modifica ese componente. Las capturas desktop/móvil muestran el mismo diseño y acciones del banner, con su corrección factual de texto.

Evidencia compacta, sin valores de cookies ni payloads de visitantes: [clarity-consentv2-live-2026-10-23.json](./evidence/clarity-consentv2-live-2026-10-23.json). Logs, capturas y trazas completas de la sesión quedan fuera del código público en `/private/tmp/tcl-clarity-consentv2-HIj7aa/`. Las respuestas 204 acreditan transporte, no garantizan que cada sesión aparezca después en el dashboard ni certifican cumplimiento legal.

### Comparación pública y alcance

83 archivos antes/después. Los 66 HTML cambian únicamente por las frases globales de consentimiento y la referencia al bundle nuevo; las dos políticas incorporan además las correcciones y fecha descritas. Fuera de esas áreas, el HTML coincide. Se sustituye un bundle BaseLayout por su nueva versión. Los otros **16 archivos comunes son byte-idénticos**, incluidos CSS, otros JS, sitemaps, RSS, robots, `.htaccess`, favicon y assets.

Comparación literal de todos los titles, descriptions, canonicals, robots y bloques JSON-LD: **sin diferencias**. Mismas rutas y enlaces. No se modifican configuración ni IDs Google, eventos/conversiones, formato de preferencias, sincronización, fuentes del formulario, navegación, componentes de negocio ni dependencias.

Archivos de implementación: `src/lib/tracking/providers.ts`, `src/scripts/tracking.ts`, `src/components/ConsentManager.astro`, las dos políticas. Validación: `scripts/validate-built-site.mjs`, `scripts/lib/browser-interactions.mjs`, nuevo `scripts/lib/clarity-browser.mjs`, `tests/siteOutput.test.mjs` y las tres suites `trackingConsent`, `trackingClient`, `trackingPersistence`. Documentación: esta nota/evidencia y notas de actualización en los tres informes históricos de tracking. No se ha ejecutado `release:pack`, creado RC, desplegado, conectado con Raiola ni modificado cuentas externas.

## Fuentes oficiales consultadas

- [Guía de integración CMP](https://learn.microsoft.com/en-us/clarity/setup-and-installation/cmp-integration-guide): carga, cola, permisos independientes y consentimiento guardado.
- [ConsentV2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2): sintaxis y transición de cookies a modo sin cookies.
- [Gestión del consentimiento](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management): separación entre analítica y publicidad de Microsoft.
- [Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode): ajustes de Setup y comprobación `metadata`.
- [Clarity sin consentimiento de cookies](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent): limitaciones de sesión e informes. La disponibilidad técnica no certifica cumplimiento jurídico.
