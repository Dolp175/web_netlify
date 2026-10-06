# Investigación de regresiones del RC1 — 6 de octubre de 2026

## Fase 1: diagnóstico registrado antes de modificar código

Se conserva intacto `releases/tucerrajerolocal-rc-2026-10-06.tar.gz`, SHA-256 `56f874adca9deb4ebe039c19be10c43e3244273f7ad6ebee6dfccbc1c45f9b9d`, procedente de `6c415aab95ffec7c01528cc70d39c86f443bc4e7`. Git estaba limpio en `f858487ce330b226b88b9a02fbd91f679a8e0af5`. No se accede a Raiola ni a producción; no se envían formularios.

### Entorno y reproducción

- Build de producción, no `astro dev`; `npm run build` ejecutado sin modificar fuentes.
- Chrome **154.0.8037.98** instalado en macOS, controlado mediante Playwright 1.62.1, inicialmente en modo headless. Cada caso usa un contexto nuevo, sin extensiones ni estado compartido.
- Apache 2.4.62 con el `.htaccess` exacto y la copia del artefacto RC1. Se sirven bytes mediante HTTPS sobre loopback; las solicitudes del navegador al origen de prueba se interceptan y remiten exclusivamente a este Apache local, con su certificado de prueba verificado. Cualquier otro destino o POST se bloquea. No se llama al dominio real.
- Primera matriz: 1440, 1920 y 1024 × 900; 390 y 320 × 844. En cada tamaño se prueban Servicios, Madrid, Municipios, teléfono y WhatsApp como primera interacción de contextos independientes: **50 casos**, normal/ocultación CSS externa.
- Cookies, localStorage y sessionStorage vacíos antes de interactuar; `tcl_consent`, `tcl_consent_blocked` y `tcl_consent_signal` ausentes. El banner tiene `hidden=false` al terminar la inicialización.
- Clic físico `mouse.down` → 120 ms de pulsación → `mouse.up` en las mismas coordenadas, sin `locator.click` ni desplazamiento automático previo. El intervalo modela una pulsación real y deja ejecutar frames; no es un timeout introducido en la aplicación.
- Un observador final registra si la aplicación canceló el clic. Después cancela exclusivamente la acción externa de teléfono/WhatsApp/email para no abrir aplicaciones ni contactar con terceros durante el test; no altera los listeners de la aplicación.

### Resultado normal: el banner desktop no desaparece por el breakpoint

En los **25 casos limpios sin CSS externo**, el banner se muestra (`display:grid`, `visibility:visible`, `opacity:1`, `position:fixed`, z-index 50). Menús y enlaces se activan al primer clic. No se reproduce una ocultación desktop intrínseca en este entorno. El código de consentimiento no tiene una bifurcación desktop/mobile; sus media queries solo alteran composición y padding.

No se atribuye el problema a consentimiento residual: se ha medido almacenamiento vacío. Una decisión guardada pondría `hidden=true` y el coordinador retiraría sus restricciones; no explicaría el menú recortado observado. Un fallo de carga del módulo dejaría también `hidden=true`, por lo que tampoco reproduce conjuntamente los síntomas.

### Reproducción del fallo compartido

Al aplicar únicamente `.consent-banner { display:none !important }` sobre el RC1, **sin cambiar el atributo `hidden`, cookies ni scripts**, se reproducen los saltos y la pérdida del primer clic en los 25 casos correspondientes. Es una simulación explícita de ocultación cosmética, no evidencia de una extensión concreta instalada en el equipo de producción.

En 1440 × 900:

| Estado/acción | Evidencia |
| --- | --- |
| Banner oculto externamente | `hidden=false`, `display:none`, rectángulo de 0 × 0, `top=0` |
| Reserva calculada | `scroll-padding-bottom:908px`, mayor que la pantalla |
| Primer clic en Servicios | Foco en summary; scroll 0 → 97 px entre down/up; click termina en otro elemento; `open=false` |
| Segundo clic en Servicios | `open=true`, `max-height:0px`, altura exterior 36 px debida a padding/bordes: franja blanca con título y enlaces recortados |
| Primer clic en teléfono de header | Scroll 0 → 41 px; el clic final no llega al enlace |
| Segundo clic en teléfono | Un clic llega a `tel:+34611754389`, `defaultPrevented=false` antes del observador del test |
| WhatsApp como primera interacción | Reproduce el mismo salto y pérdida del clic |
| WhatsApp después del teléfono | Funciona a la primera, sin nuevo salto; el viewport ya había cambiado |

La secuencia teléfono → WhatsApp reproduce por tanto la diferencia observada **sin un tratamiento distinto por protocolo**. No demuestra en qué orden se hicieron todos los clics de producción, pero descarta que WhatsApp sea inmune al defecto o que el tracking bloquee específicamente `tel:`.

### Causa raíz demostrada y límite pendiente

`src/scripts/navigationViewport.ts` equipara visibilidad con `!banner.hidden`. Cuando CSS oculta el banner, usa su rectángulo vacío como límite superior: `limit=-8`. Esto recorta el desplegable y convierte cualquier foco en supuestamente tapado. El listener global `focusin` ejecuta `scrollIntoView` en el siguiente frame, incluso durante una pulsación por ratón, desplazando el objetivo antes de `mouseup` y perdiendo la activación nativa.

El módulo es el único responsable de ese scroll global. `MainNavigation.astro` usa `<details>/<summary>` nativo, sin un manejador de apertura ni cancelación del primer clic. Su estado accesible expanded deriva de `open`; no necesita un `aria-expanded` duplicado. `events.ts` observa el clic en bubble, no llama a `preventDefault`, no espera una petición, y utiliza la misma ruta para teléfono, WhatsApp y email. El header no es sticky y no hay otro overlay propio en la hitbox del control.

**No está demostrado qué ocultó el banner en el Chrome de producción.** Se ha solicitado información sobre bloqueadores/ocultación de avisos. `ERR_BLOCKED_BY_CLIENT` del beacon Cloudflare no prueba una relación causal; ese beacon ni siquiera forma parte del RC1. La diferencia entre navegador limpio y banner oculto está aislada y reproducida, pero no se presenta la inyección de prueba como identificación de una extensión real. No se forzará el banner contra una elección de ocultación del navegador.

### Por qué pasó la validación anterior

- Los tests unitarios de `navigationViewport` simulaban rectángulos positivos y `hidden`, sin estilos calculados, rectángulos vacíos ni ocultación externa.
- Los tests de tracking generaban directamente `click`, sin la secuencia pointerdown/mousedown/focus/frame/mouseup; no ejecutaban conjuntamente el coordinador de navegación.
- La revisión V03 anterior cubría sobre todo teclado y geometría. No había una regresión automatizada de primer clic físico en Chrome.
- En la primera prueba exploratoria de esta investigación, `scrollIntoViewIfNeeded()` de Playwright movió el viewport **antes** de calcular el punto de clic y ocultó la pérdida de activación. Esa prueba se descartó como reproducción del clic humano y se sustituyó por coordenadas sin auto-scroll.
- Build, tipado, consistencia del artefacto y Apache prueban contratos distintos; no ejecutan por sí solos el comportamiento visual de un puntero.

### Solución mínima propuesta

1. Calcular espacio ocupado mediante visibilidad efectiva, rectángulo no vacío e intersección con el viewport. Retirar límites y reserva cuando el banner no se representa.
2. No desplazar un control durante una activación por puntero; conservar el ajuste de foco por teclado y la adaptación del menú cuando el banner es visible.
3. No cambiar consentimiento, proveedores, IDs, tracking, textos, enlaces, CSS visual, schema, `.htaccess` ni formularios.
4. Añadir pruebas reales de navegador integradas en la puerta de calidad, con estados limpios, persistencia, menú nativo/altura/hit-testing, clic físico y observación de cancelación antes de la protección del harness. Deben fallar con el RC1 archivado.

La evidencia inicial reside en el directorio indicado por `/tmp/tcl-rc2-current.txt`: `diagnosis-first-clicks.json`, `diagnosis-second-clicks.json` y capturas `css-hidden-menu-second-1440.png`/`normal-menu-second-1440.png`. Se documentarán a continuación la corrección, regresiones y límites de performance; este diagnóstico se escribió antes de cambiar código de aplicación.

## Fase 2: corrección aplicada

Único módulo funcional modificado: `src/scripts/navigationViewport.ts`.

- Reserva espacio solo si el banner tiene un rectángulo positivo, intersecta el viewport y sus estilos calculados lo hacen visible. `display:none`, `visibility:hidden/collapse`, opacidad cero y una caja fuera del viewport dejan de crear límites ficticios.
- Observa los cambios relevantes de clase/estilo/atributo y finalización de transiciones para retirar restricciones anteriores.
- El foco originado por un puntero no desplaza el control durante la activación. Conserva la secuencia de teclado, el ajuste de menú y el foco visible; maneja cancelación, múltiples punteros y pérdida de foco de ventana. Utiliza el frame ya existente, sin timeout arbitrario, `preventDefault`, listeners de clic adicionales ni cambios semánticos.
- El banner y el tracking siguen independientes de esta geometría. No se fuerza la visualización contra una regla externa ni se carga medición sin consentimiento.

### Archivos cambiados y alcance

| Archivo | Cambio |
| --- | --- |
| `src/scripts/navigationViewport.ts` | Corrección localizada de geometría y foco por puntero |
| `tests/navigationViewport.test.mjs` | Siete regresiones adicionales; 12 casos del módulo |
| `scripts/lib/browser-interactions.mjs` | Suite real de Chrome/Chromium sobre Apache y artefacto de producción |
| `scripts/test-routing-apache.mjs` | Opciones `--browser` y `--dist`; reutiliza el servidor y las 239 comprobaciones existentes |
| `scripts/validate.mjs` | La puerta de calidad incluye Apache e interacciones reales |
| `package.json`, `package-lock.json` | Playwright 1.62.1 de desarrollo y comando `test:browser`; ninguna dependencia de producción alterada |
| `docs/validation.md` | Requisitos y límites de la nueva comprobación reproducible |
| Este informe y `docs/rc-regression-evidence/` | Diagnóstico, resultados y capturas seleccionadas; fuera de `public/` |

No se cambian componentes, CSS fuente, tracking, consentimiento, formulario, IDs, blog, legales, contenido, metadata, schema, `.htaccess` ni rutas. No se hace commit, push ni despliegue en esta ronda.

## Fase 3: pruebas de regresión y revisión visual

### Control negativo frente al RC1 intacto

La misma suite definitiva se ejecuta con `--dist` apuntando a una extracción separada del RC1, sin reemplazar `dist` ni el tar original:

- **96 casos, 66 pasan y 30 fallan**.
- Los 30 fallos son exactamente Servicios/Madrid/Municipios/teléfono/WhatsApp con ocultación CSS, en cada uno de los seis tamaños. No llega la primera activación al control.
- No hay fallos adicionales de consentimiento limpio, persistencia, teclado o touch. En particular, la pulsación touch nativa no reprodujo la misma pérdida de clic que la pulsación de ratón sostenida; no se afirma que todos los dispositivos sufrieran el síntoma.

Con la corrección: **96/96 casos pasan** sobre el build servido por Apache. Esto demuestra la regresión real, además de los tests unitarios.

### Cobertura

| Tamaño | Carga limpia/recarga/otra página | Tres menús: primer clic + enlaces + árbol accesible | Teléfono/WhatsApp/email | Banner, preferencias, persistencia, footer |
| --- | --- | --- | --- | --- |
| 1920 × 1080 | PASS | PASS | PASS | PASS |
| 1440 × 900 | PASS | PASS | PASS | PASS |
| 1024 × 768 | PASS | PASS | PASS | PASS |
| 768 × 1024 | PASS | PASS | PASS | PASS |
| 390 × 844 | PASS | PASS | PASS | PASS |
| 320 × 568 | PASS | PASS | PASS | PASS |

Además: touch emulado de Chrome en 320 × 568, 390 × 844 y horizontal 844 × 390; teclado por los 25 enlaces del menú Municipios con banner visible; Escape y devolución de foco; Tab inmediatamente después de clic; consentimiento publicitario aislado y retirada posterior; reapertura desde footer. No se declara una prueba con hardware iOS/Android ni lector de pantalla. El estado expanded se comprueba en el árbol accesible nativo de Chrome: `DisclosureTriangleGrouped` para los details con `name`, sin añadir atributos redundantes.

Se inspeccionan capturas reales de hero/header, banner, menús y preferencias en los seis tamaños. El dropdown conserva altura útil: varias columnas en escritorio y desplazamiento interno con al menos una fila completa en 320 px. El panel de preferencias en móvil conserva su scroll interno; no se recorta el acceso a sus controles. No se observa overflow horizontal. Se generan también capturas de footer y contacto para completar la revisión.

La pasada adicional de footer y contacto en los seis tamaños no muestra recortes, solapamientos ni deformación de columnas. Los enlaces legales y «Configurar cookies» quedan accesibles. Las capturas de contacto corresponden a la zona de canales/email y comienzo del formulario; no se presentan como prueba de envío real ni como captura de todo el formulario. La matriz adicional vuelve a dar 96/96.

### Privacidad y límites de la prueba

Cada escenario empieza con contexto nuevo y cookies/localStorage/sessionStorage vacíos. Antes de decidir no hay peticiones a proveedores. El test comprueba aceptar, rechazar, configurar Analítica, publicidad aislada y retirada; mantiene los IDs aprobados. Google utiliza un único loader compartido: Ads se comprueba en su configuración de `dataLayer`, no exigiendo un segundo SDK. Los SDK responden con JavaScript vacío **solo en el transporte del test**; no se atribuyen a esta prueba verificaciones de su funcionamiento remoto.

Teléfono, WhatsApp y email se observan después de los listeners de la aplicación: `defaultPrevented=false`, href correcto y un solo clic. Solo entonces el harness cancela la acción para no abrir aplicaciones ni contactar terceros. No se envía ningún formulario. Los tests completos mantienen la cobertura de `contact_phone_click`, `contact_whatsapp_click`, `contact_email_click`, `contact_form_start` y `contact_form_success`, privacidad, consentimiento y FormSubmit simulado. Ningún código de esos módulos se modifica.

Durante el desarrollo del harness se corrigieron aserciones de la herramienta, sin tocar el producto: Playwright no representaba el summary agrupado en su instantánea ARIA simplificada, por lo que se consulta el árbol nativo; se espera la navegación real antes de inspeccionar el nuevo documento. Los resultados definitivos anteriores no incluyen esos falsos fallos exploratorios.

## Performance: evidencia y límites

No se dispone del waterfall/filmstrip/JSON de la ejecución histórica de Lighthouse. No se concluye qué causó exactamente SI 3,9 s ni se equiparan tiempos loopback con una medición móvil remota.

Se midieron 12 contextos nuevos en Chrome: tres repeticiones normales y tres con **2200 ms artificiales de demora únicamente en el módulo de consentimiento**, en 1440 × 900 y 390 × 844.

| Escenario | FCP y LCP | Aparición del banner |
| --- | --- | --- |
| Desktop normal | 44–64 ms | 31–49 ms |
| Móvil normal | 44–48 ms | 31–35 ms |
| Desktop, módulo demorado | 44 ms | 2219–2224 ms |
| Móvil, módulo demorado | 44 ms | 2220–2222 ms |

CLS 0 y ninguna long task en los doce casos; header, hero, H1, CTA y scroll conservan la geometría. Las capturas muestran que el banner ocupa un 27,71 % del viewport móvil y un 8,31 % del desktop. Su aparición tardía produce un cambio visual que FCP/LCP/CLS no explican, por lo que es **un mecanismo plausible medido**, no la causa demostrada de aquel Speed Index. En carga local normal el banner aparece antes del primer pintado.

Comparación de artefactos locales en solo lectura: TCL no introduce fuentes externas ni fotografías en hero. HTML inicial 83.328 B, dos CSS externos 25.244 + 4.495 B y módulo de consentimiento 12.516 B en RC1; `paginasamedida` local usa HTML 98.576 B, CSS 75.933 B y Alpine 46.937 B, con aviso inline. Ese artefacto de referencia no acredita qué versión exacta se evaluó en producción. No hay evidencia para culpar al peso global, fuentes, animaciones o hero. Las pequeñas oportunidades de Lighthouse y el beacon de Cloudflare no se optimizan ni se atribuyen causalmente sin la traza original.

**Optimizaciones de performance aplicadas: ninguna.** Se prioriza corregir la interacción, conservando la arquitectura y la privacidad aprobadas.

## Fase 4: validación y equivalencia pública

`npm run validate`: **PASS**.

- 170/170 tests unitarios (163 anteriores + 7 nuevos).
- 8/8 builds negativos del blog con el fallo esperado; integración aislada positiva.
- 65 páginas públicas, 7 artículos, 61 JSON-LD, sitemap global con 65 URLs.
- 239/239 pruebas Apache: rutas limpias, .html, slash, index, redirect legacy, 404 real, assets, XML, robots, compresión y caché.
- 96/96 escenarios de navegador.
- 0 errores, 0 warnings y 0 hints de Astro.

Comparación contra RC1: 82 archivos públicos en ambos. Los 65 HTML cambian por el script inline de navegación (+706 bytes por página) y la referencia al hash del CSS común. Al normalizar únicamente esos dos elementos, **65/65 HTML son idénticos**: mismo contenido, enlaces, titles, descriptions, canonicals y JSON-LD. Hay 16 archivos byte-idénticos, incluidos tracking/FormSubmit, `.htaccess`, RSS/sitemaps/robots y assets sin cambios.

Diferencia adicional explicitada: Tailwind detecta los nuevos términos de código/test `blur` y `collapse` y añade dos utilidades sin consumidores, 242 bytes en el CSS común. Ningún `class` del HTML o componentes las utiliza; no cambia la presentación. No se refactoriza la detección CSS ni se ofusca un evento nativo para eliminar ese coste marginal.

Los resultados definitivos, control negativo y capturas seleccionadas están en [rc-regression-evidence](./rc-regression-evidence/). Los logs iniciales y todas las capturas adicionales permanecen en los directorios temporales indicados en sus matrices.

Dos reconstrucciones adicionales del mismo código producen **82/82 archivos byte-idénticos**. [Manifiesto SHA-256](./rc-regression-evidence/build-manifest.json), hash del propio manifiesto `3ff41bd53e866641d72fe7a2e4b886f90d427587e53636983c4be6db790342e5`. Es evidencia de reproducibilidad del build corregido, no un archivo de release RC2. [Resultado y comprobación del RC1](./rc-regression-evidence/reproducibility.json).

## Fase 5: estado previo a la autorización de RC2

**El defecto de la aplicación está reproducido, corregido y protegido por regresión; el origen de la ocultación del banner en el Chrome de producción sigue sin confirmarse.** Se pidió al usuario confirmar la existencia de ocultación de avisos/bloqueadores en incógnito. Intentar inspeccionar `chrome://extensions` fue rechazado por la política de URL del navegador; no se intentó eludir ese bloqueo. La captura nativa del escritorio tampoco estaba disponible porque macOS estaba bloqueado. Esto no impidió las pruebas y capturas de Chrome automatizado.

Por tanto, no se afirma que un bloqueador concreto causara el incidente, ni que el banner se haya arreglado en el entorno original. La simulación CSS aísla una condición suficiente para reproducir conjuntamente los síntomas, pero no identifica por sí sola quién la introdujo. La producción revertida tampoco permite medir ya el mismo RC allí.

**No se empaqueta ni se etiqueta RC2 mientras quede pendiente ese punto de la condición de cierre solicitada. No hay nombre ni SHA-256 de RC2 que presentar como candidato aprobado.** Se conserva RC1 íntegro con su SHA original. No se accede a Raiola, no se hace push, no se despliega y no se realiza ninguna llamada, email o envío de formulario real.

Para cerrar: contrastar en el Chrome del incidente si había una función de ocultación de avisos habilitada en incógnito, o disponer de evidencia de estilos calculados/rectángulo del banner del RC1 en ese entorno. Una vez confirmado el desencadenante, repetir el escenario sin inyección artificial y empaquetar el build validado bajo un nombre distinto de RC1. No hace falta cambiar tracking ni deshacer la corrección localizada.

## Autorización posterior de RC2 — 6 de octubre de 2026

El usuario autoriza expresamente generar RC2 con el estado corregido y considera suficientemente investigado el banner para esta fase: las pruebas limpias desktop/mobile lo muestran correctamente y no existe evidencia de un fallo reproducible de nuestra implementación que lo oculte. Esta autorización levanta la retención documental anterior; no convierte la hipótesis de ocultación externa en una causa demostrada.

La verificación definitiva de banner e interacciones se realizará inmediatamente después de un despliegue autorizado, en producción real con ordenador, tablet y móvil. No se realiza ese despliegue en esta tarea.

La preparación repite `npm run validate`, los 96 escenarios de navegador y Apache/routing, además del control negativo sobre RC1. Se comprueban dos reconstrucciones byte-idénticas y se versiona la corrección antes de empaquetar `releases/tucerrajerolocal-rc2-2026-10-06.tar.gz`. El identificador de commit, hash del paquete, manifiesto y resultados finales se conservan junto al artefacto en `releases/tucerrajerolocal-rc2-2026-10-06.release.json`; los archivos de release y logs generados quedan fuera de Git. `rc-regression-evidence/reproducibility.json` conserva el estado histórico de la investigación anterior, cuando aún no se había empaquetado RC2.

RC1 se conserva íntegro. No se hace push, no se accede a Raiola y no se despliega.
