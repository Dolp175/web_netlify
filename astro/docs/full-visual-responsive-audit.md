# Auditoría visual, responsive y UX de Astro

Fecha: 4 de octubre de 2026. Alcance: el build local de las 58 páginas públicas actuales y una copia temporal del blog con fixtures. **Solo auditoría: no se ha aplicado ninguna corrección.**

## 1. Conclusión y alcance real

Se han recorrido **58/58 páginas en navegador**, con **290 comprobaciones de geometría: 58 × 5 viewports**, y se han revisado capturas desktop y móvil de las 58 rutas. La revisión profunda de interacciones se ha realizado sobre componentes compartidos, familias y casos límite; no equivale a activar cada enlace o cada FAQ de las 58 páginas.

Resultado: **0 ALTO, 3 MEDIO, 0 BAJO y 1 MEJORA VISUAL**. No hay una parte de la web completamente inutilizable que justifique CRÍTICO. Los fallos confirmados son concretos y no justifican homogeneizar los municipios ni refactorizar globalmente el CSS.

| ID | Clasificación | Problema | Alcance |
| --- | --- | --- | --- |
| V01 | MEDIO | Contraste insuficiente del borde de campos vacíos | Formulario de contacto |
| V02 | MEDIO | Últimos enlaces del TOC largo quedan fuera de pantalla aunque reciben foco | ArticleToc, reproducido con fixture; todavía no hay artículos públicos |
| V03 | MEDIO | Aviso inicial de cookies tapa enlaces y foco del menú a 320 px | Navegación y consentimiento compartidos |
| V04 | MEJORA VISUAL | Separación visual muy escasa entre Contacto y Blog a 320 px | Navegación compartida; no fallo funcional acreditado |

No se han encontrado diez problemas independientes suficientemente respaldados. Este informe recoge los cuatro anteriores en lugar de completar artificialmente una lista de diez.

## 2. Baseline, metodología y capacidades utilizadas

Se leyeron `AGENTS.md`, `docs/full-technical-audit.md`, `docs/technical-fixes-round1.md`, las rondas `2a-dependencies`, `2b-business-identity`, `2c-tracking-privacy` y `docs/validation.md`. Se inspeccionaron las rutas generadas y el código de los componentes para localizar causas **después de contrastarlas en navegador**, no para sustituir la inspección visual.

### Build y preservación

- Preview local del **build estático**, puerto 4343; no se ha auditado únicamente el servidor de desarrollo.
- Snapshot inicial SHA-256 de 259 archivos existentes del proyecto, excluyendo directorios derivados/dependencias, y de los 74 archivos de `dist`.
- Snapshot inicial de `git status --porcelain=v1 --untracked-files=all` y del diff de archivos versionados. El árbol ya tenía cambios previos; no se ha considerado HEAD como baseline limpia.
- Al finalizar, `npm run validate` pasó con 140/140 tests, 8/8 builds negativos, 58 páginas, 53 bloques JSON-LD parseables, 0 errores, 0 warnings y 0 hints. Los 74 archivos públicos siguen byte a byte idénticos.
- Únicas incorporaciones dentro del proyecto: este informe y evidencia documental en `docs/audit-evidence/2026-10-04/`. Sin cambios en fuentes, CSS, JS, HTML de producción, tests, configuración, dependencias ni contenido editorial.

### Navegador y evidencias

Se utilizó el navegador real integrado de Codex, mediante su API de automatización: navegación, capturas, override de viewport, árbol accesible/DOM, lectura de estilos calculados y rectángulos, clics, scroll, teclado, tabulación y controles de formulario. Las evaluaciones de DOM fueron de lectura; no se inyectaron estilos para fabricar los resultados.

La ronda básica generó 116 capturas de página completa (58 × desktop/móvil), revisadas por familias. Una segunda revisión independiente cubrió 74 de esas capturas: 25 municipios, 6 servicios y 6 páginas generales/legales. Los 21 distritos se revisaron por separado mediante sus 42 capturas. Se añadieron capturas de viewport para los estados interactivos y los fallos.

Cada una de las 290 mediciones contiene dimensiones reales de `innerWidth/innerHeight`: coinciden con el tamaño solicitado. El navegador utiliza scrollbar clásica en esta configuración; por ejemplo, un viewport de 390 px puede dejar 375 px de ancho útil. No se ha confundido esa diferencia con overflow.

Algunas capturas de página completa del backend presentaron bandas vacías o reflujo transitorio. Se contrastaron con geometría y capturas del viewport actual. La aparente compresión del índice vacío desktop no se reprodujo al repetirlo a 1440 × 900: su `main` ocupa los 1425 px útiles. Tampoco se confirmó un espacio vacío real bajo el footer. **Esos artefactos no se registran como defectos del sitio.**

### Tamaños y profundidad

| Viewport CSS | Cobertura |
| --- | --- |
| 1440 × 900 | 58 rutas: geometría y captura revisada; interacciones profundas por familias |
| 1024 × 768 | 58 rutas: geometría; inspección adicional de composiciones/administradores/blog |
| 768 × 1024 | 58 rutas: geometría; inspección adicional de Getafe y blog |
| 390 × 844 | 58 rutas: geometría y captura revisada; formulario, consentimiento y blog |
| 320 × 568 | 58 rutas: geometría; navegación, banner/dialog, formulario, legales y artículo |
| 844 × 390 | Consentimiento en horizontal: scroll interno, foco y botón de guardar |
| 1440 × 568 | Caso adicional justificado por TOC sticky más alto que la pantalla; V02 |

No hubo overflow horizontal del documento ni elementos fuera de sus límites en las 290 comprobaciones de las páginas públicas en su estado inicial. Esto **no** certifica todos los estados dinámicos: V02 y V03 aparecen precisamente al interactuar y se documentan aparte.

### Límites explícitos

- No se ha podido certificar **zoom real al 200 %**, aumento de texto independiente ni emulación efectiva de `prefers-reduced-motion`. El intento de zoom por teclado no produjo un cambio verificable en viewport/escala; no se cuenta como prueba superada. Se restauró el atajo de zoom. La regla reduced-motion existe en `global.css`, pero leerla no constituye una prueba visual.
- El intento de acceso al navegador nativo devolvió **Mac bloqueado y desbloqueo automático fallido**. No se cambiaron permisos de macOS ni ajustes del sistema. No se presenta ese bloqueo como un rechazo confirmado de permisos de Accesibilidad o Grabación de pantalla.
- No se probó Safari/Firefox, un teléfono físico, teclado virtual móvil, lector de pantalla ni preferencias de alto contraste del sistema. El árbol accesible y la tabulación no sustituyen estas pruebas.
- No hubo auditoría Lighthouse/Performance cuantitativa ni medición fiable de CLS. Se observaron cargas e interacciones, sin adjudicar puntuaciones o conformidad WCAG global.
- El formulario real no se envió. Los estados remotos se simularon en una **copia aislada** con servidor local sin reenvío a FormSubmit. No se ha validado recepción de correo.
- No se repitió la auditoría de Network/F06/F07. Las pruebas de consentimiento fueron visuales/de interacción. En pruebas de aceptación se utilizó una query ficticia no permitida por la política actual para evitar cargar proveedores; esto no cambia el diseño del panel.
- El gesto táctil real y todos los hover de todos los enlaces no están certificados. Se revisó que la información esencial no dependiese de hover y que los controles fueran alcanzables con teclado.

## 3. Hallazgos completos

### V01 — MEDIO — Campos con borde insuficientemente contrastado

- **URL:** `/presupuesto/contacto`.
- **Viewport reproducido:** 390 × 844 y 320 × 568; el mismo estilo se usa en escritorio.
- **Responsables probables:** `src/components/ContactForm.astro:79`; fondo contenedor en `src/pages/presupuesto/contacto.astro:97`.
- **Descripción:** inputs y textarea vacíos usan fondo blanco y borde `#9cabbd` sobre superficie `#f8fafc`. La identificación del límite del campo depende de una línea muy tenue. Las etiquetas se leen, pero no aportan por sí solas la delimitación del área editable.
- **Medición:** borde/fondo interior **2,34:1**; borde/fondo exterior **2,24:1**; interior/exterior **1,05:1**. El foco azul y el estado de error son diferentes y no presentan este problema.
- **Impacto:** dificulta localizar campos vacíos a personas con baja visión. La información visual necesaria para identificar un componente activo requiere contraste 3:1 respecto a colores adyacentes; aquí el borde no lo alcanza. Referencia: [W3C, criterio 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Es un hallazgo concreto, no una declaración general de conformidad.
- **Reproducción:** abrir contacto sin errores; desplazarse a «Cuéntanos qué necesitas»; observar Nombre/Teléfono vacíos sin foco y comparar sus límites con el fondo de la tarjeta.
- **Evidencia:** [captura 390](audit-evidence/2026-10-04/V01-contact-390.jpg), [colores y cálculo](audit-evidence/2026-10-04/V01-contrast.json).
- **Propuesta:** ajustar únicamente el color del borde normal hasta superar 3:1 con los dos fondos adyacentes. Conservar padding, layout, foco y validación.
- **Riesgo:** bajo; revisar visualmente normal/focus/error/disabled para que no se confundan.
- **Alcance:** componente compartido ContactForm, utilizado actualmente en contacto.

### V02 — MEDIO — TOC largo con foco fuera del viewport

- **URL de reproducción, solo fixture:** `http://127.0.0.1:4345/blog/auditoria-visual-editorial#articulo-lectura-larga-y-continuidad-visual`.
- **Viewport:** 1440 × 568. A 1440 × 900 este fixture cabe y no presenta el mismo fallo.
- **Responsable probable:** `src/components/blog/ArticleToc.astro:20`, sticky a 1,5rem sin límite ligado al alto disponible; enlaces en la línea 18.
- **Descripción:** el índice del artículo de prueba tiene 13 apartados H2/H3 y mide 654,11 px. Una vez sticky, queda entre y=24 e y=678,11 en una pantalla de 568 px. Sus últimos enlaces siguen siendo enfocables, pero no aparecen en pantalla. La tabulación no los desplaza a una zona visible.
- **Reproducción:** abrir el fixture; seguir «Lectura larga y continuidad visual»; avanzar el scroll por el cuerpo; recorrer por teclado los enlaces finales del índice. El foco llega a «Comprobar el regreso al índice», cuyo rectángulo ocupa y=620,25–658,72, completamente fuera del viewport.
- **Impacto:** navegación por teclado y orientación visual deficientes en artículos largos con pantallas bajas. El destino del enlace existe y funciona; el problema es poder localizar la opción y su foco. No afecta al índice vacío público actual.
- **Evidencia:** [captura](audit-evidence/2026-10-04/V02-article-focus-1440x568.jpg), [foco, rectángulos y estilos](audit-evidence/2026-10-04/V02-geometry.json), [matriz del artículo](audit-evidence/2026-10-04/article-matrix.json).
- **Propuesta:** acotar el TOC sticky al alto útil con scroll accesible, o desactivar sticky cuando no quepa. No truncar títulos, eliminar enlaces o limitar editorialmente la longitud del artículo como solución.
- **Riesgo:** bajo/medio, limitado a ArticleToc. Repetir teclado, anclas y lectura a 1040+ px con poca altura, y confirmar que tablet/móvil mantienen el flujo natural.
- **Alcance:** patrón compartido del blog, demostrado con contenido temporal suficientemente completo. Corregir antes de publicar artículos largos; no se ha incorporado el fixture al sitio.

### V03 — MEDIO — Banner inicial tapa el menú y el foco a 320 px

- **URL:** `/`, reproducida con sesión sin decisión en `http://audit-initial.localhost:4343/?audit_visual=1`.
- **Viewport:** 320 × 568.
- **Responsables probables:** `src/components/ConsentManager.astro:57` (banner fijo, z-index 50), `src/styles/global.css:19` y `:53` (header z-index 10 y dropdown de hasta 60vh). La reserva al final del documento en `src/scripts/tracking.ts:111` ayuda al footer, pero no evita esta colisión del menú.
- **Descripción:** con primera capa visible, abrir Municipios superpone el panel a la parte superior del hero y por detrás del aviso. Al tabular, algunos enlaces quedan completamente ocultos aunque reciben foco.
- **Reproducción:** primera visita sin elección; abrir Municipios; avanzar con Tab hasta Fuenlabrada. El banner ocupa y=278,05–552; el enlace enfocado y=433,72–478,11. La prueba de hit-testing del centro del enlace devuelve el botón «Aceptar todas», no el enlace.
- **Impacto:** se pierde la referencia visual de navegación y no se pueden pulsar los enlaces tapados sin resolver primero el aviso. El banner no es modal, de modo que la navegación permanece operable por teclado detrás de él. Tras rechazar, los 25 enlaces son alcanzables y el panel desplaza su scroll correctamente.
- **Accesibilidad:** corresponde al caso de contenido fijo creado por la página que oculta por completo un componente enfocado, descrito por [W3C, criterio 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
- **Evidencia:** [captura](audit-evidence/2026-10-04/V03-consent-menu-320.jpg), [geometría y elemento superpuesto](audit-evidence/2026-10-04/V03-geometry.json).
- **Propuesta:** resolver el espacio disponible entre menú y aviso en pantallas bajas: dropdown que quepa en el área visible, banner integrado en flujo en este caso, u otra coordinación explícita de ambos. Conservar la igualdad entre aceptar/rechazar y la posibilidad de navegar sin consentir. Subir simplemente el z-index del menú desplazaría el problema al aviso.
- **Riesgo:** medio por ser dos patrones globales. Volver a probar primera visita, tabulación completa, Escape, rechazo, configuración y orientación horizontal; no tocar la lógica de F06/F07.
- **Alcance:** header y consentimiento de las 58 páginas. La matriz marca este riesgo compartido; se reprodujo profundamente en home, no se provocó el mismo estado 58 veces.

### V04 — MEJORA VISUAL — Separación escasa de enlaces del menú estrecho

- **URL:** `/`; patrón global.
- **Viewport:** 320 × 568. A 390 px la separación mejora.
- **Responsable probable:** `src/styles/global.css:47–49`, cinco opciones en una línea con `space-between`, sin separación mínima entre grupos, a 0,72rem.
- **Descripción:** «Contacto» y «Blog» se perciben casi como una palabra continua. El tamaño observado es 11,52 px y el espacio horizontal disponible entre algunas opciones resulta inferior a 1 px. No hay clipping ni pérdida del enlace.
- **Impacto:** escaneabilidad menor en móvil muy estrecho. Los controles principales mantienen 44 px de alto; no se registra como incumplimiento de target táctil ni como fallo de navegación.
- **Evidencia:** [menú 320](audit-evidence/2026-10-04/V04-navigation-320.jpg); también visible en V03. La revisión independiente coincide con esta valoración.
- **Propuesta opcional:** mejorar la separación perceptible de grupos en ese ancho, manteniendo destinos y jerarquía. Evaluar una solución compacta antes de cambiar tamaños o estructura global; no se solicita rediseñar ahora.
- **Riesgo:** medio si se toca el header compartido, bajo si queda en un ajuste estrechamente acotado y contrastado. Sin necesidad de bloquear producción por este punto aislado.
- **Alcance:** navegación compartida; **criterio visual, no bug técnico**.

## 4. Áreas revisadas y deliberadamente correctas — SIN ACCIÓN

| ID | Área | Evidencia/resultado | Límites |
| --- | --- | --- | --- |
| S01 | Layout inicial de las 58 rutas | 290/290 geometrías sin overflow horizontal ni clipping fuera del documento; capturas desktop/móvil revisadas | No sustituye los estados abiertos ni zoom |
| S02 | Jerarquía y lectura de landings | H1/H2 diferenciados, párrafos contenidos, SVG sin deformaciones evidentes; CTAs reconocibles y apilado legible | No medición exhaustiva de todos los pares de color |
| S03 | Diversidad municipal | Getafe conserva hero dividido, servicios 1+2 y asimetría; otros municipios varían filas, columnas, cobertura y bloques destacados | No convertir diversidad aprobada en inconsistencia |
| S04 | Distritos | Revisados los 21, incluyendo títulos largos, coberturas y enlaces próximos; sin un distrito visualmente roto frente al resto | No nueva auditoría editorial/geográfica |
| S05 | Servicios y administradores | Los seis se integran en el sistema; diagramas de accesos, pasos y bloque B2B conservan lectura en móvil | No se ha evaluado veracidad comercial de nuevo |
| S06 | Navegación sin banner | Menús abren con teclado, Escape cierra y devuelve foco; 25 municipios recorridos mediante Tab con scroll interno; logo y enlace legal navegan correctamente | Colisión inicial V03; no todos los destinos activados uno por uno |
| S07 | Skip link | Aparece al recibir foco y enlaza `#contenido`; siguiente Tab continúa en el contenido | No probado con lector de pantalla |
| S08 | FAQs y cobertura desplegable | Details/summary operables; respuesta larga se expande en flujo; cobertura muestra «Ocultar» y no necesita scrollbar interior | Interacción profunda por patrón, no cada FAQ de cada ruta |
| S09 | Consentimiento: decisiones | Aceptar/rechazar tienen mismo color, peso y tamaño; ambos 115,5 × 52 px a 320 y 150,5 × 52 px a 390 | Sin auditoría de red en esta fase |
| S10 | Dialog de preferencias | A 320 cabe en 273 × 536 px, con scroll interno; guardar y cerrar accesibles. Tab/Shift+Tab se mantienen dentro; Escape restaura foco en apertura desde footer | El scroll del modal es necesario, no un defecto |
| S11 | Preferencias horizontal | A 844 × 390, dialog de 608 × 358 px; guardar alcanzable por teclado y visible tras scroll | No teclado virtual de dispositivo físico |
| S12 | Formulario F19 | Resumen enfocado, enlaces llevan al campo, errores rojos no se superponen, correcciones conservan texto; mensajes largos envuelven dentro de textarea | Borde normal V01 |
| S13 | Estados remotos simulados | Enviando deshabilita controles; éxito enfoca confirmación; error enfoca aviso, conserva texto y permite reintentar | Solo servidor aislado, sin correo real |
| S14 | Blog vacío | Mensaje y salidas hacia contacto/servicios claros; no tarjetas vacías ni componente ficticio visible | La anomalía de una captura desktop se descartó tras reproducción |
| S15 | Artículo completo | Cabecera, fechas, TOC/anclas, imágenes con espacio reservado, listas, comparativas, callouts y CTA legibles en cinco tamaños | TOC largo en pantalla baja V02 |
| S16 | Tablas editoriales | A 320, overflow contenido en la tabla; Tab permite enfocarla en este navegador y flechas desplazan horizontalmente | No se generaliza ese comportamiento a todos los motores |
| S17 | Legales | Aviso/privacidad/cookies legibles; índices y anclas útiles; configurar cookies accesible. No hay tablas HTML en las tres páginas actuales; usan listas y definiciones | No nueva revisión jurídica |
| S18 | F21 / Las Rozas | Colores del diagrama jerárquico correctos, incluidos texto e iconos del bloque oscuro; no fallo actual por CSS descendiente | Acoplamiento potencial de mantenimiento sigue documentado en auditoría técnica |
| S19 | Rendimiento visual observado | Sin FOUC o saltos evidentes reproducidos en las cargas/estados revisados; las expansiones y confirmaciones desplazan contenido de forma esperada | No métricas CLS/INP ni garantía global de ausencia de shifts |

### Formulario: procedimiento sin envíos reales

En la página real únicamente se provocó validación de campos vacíos, sin petición al proveedor. Para llenar y enviar se copió `dist` a `/tmp/tcl-contact-visual-audit-20261004-222359`, sustituyendo **solo en esa copia** el destino del formulario por un endpoint local. CSS y JavaScript del formulario permanecieron idénticos. El servidor descartó los cuerpos y no reenvió peticiones: el registro contiene dos envíos locales, demora/éxito y error, con `upstreamRequests: 0`.

Se revisaron texto largo, foco de campos, resumen y enlaces de errores, estado deshabilitado/en curso, éxito, «nuevo mensaje» y error conservando valores. A 320, el aviso de error enfocado queda entre y=326,41 y y=508,05, dentro del viewport. Los desplazamientos al resumen y a la confirmación son intencionados y mantienen visible el resultado; no se ha detectado un salto problemático adicional causado por F19.

Evidencia: [enviando](audit-evidence/2026-10-04/form-sending-320.jpg), [éxito](audit-evidence/2026-10-04/form-success-320.jpg), [error](audit-evidence/2026-10-04/form-failure-320.jpg), [estado del error](audit-evidence/2026-10-04/form-failure.json).

### Blog: fixture aislado

Se utilizó una copia del proyecto en `/tmp/tcl-blog-visual-kjbwat`, sin copiar los IDs de entorno de producción. Se preparó un artículo largo con 13 entradas de TOC, H2/H3, imagen de cabecera, imágenes de contenido, dos tablas, listas, callouts informativos/de consejo/de cautela, pasos, comparativas, CTA editorial y lecturas relacionadas. También se revisó un artículo sin imagen de cabecera y el índice con entradas. No se publicaron ni se añadieron fixtures al proyecto original.

El índice móvil se abre/cierra por teclado y las anclas llevan al título; la ancla acentuada comprobada dejó su encabezado a unos 32 px del borde superior. Las imágenes lazy situadas fuera de pantalla aún no cargadas en la primera lectura geométrica no se consideraron rotas: cargaron durante el recorrido. El desplazamiento de las tablas está contenido, sin arrastrar el documento. El problema V02 se detectó al añadir una altura reducida de escritorio, no por el número de columnas de móvil.

## 5. Matriz de las 58 páginas

**Leyenda:** D = captura visual desktop 1440 y medición; M = captura visual móvil 390 y medición. Todas cuentan además con geometría a 1024, 768 y 320. «0/5» significa cero overflow horizontal en los cinco viewports, en estado inicial. «N» = header/footer/destinos presentes, navegación estructural validada y comportamiento del patrón compartido ensayado; no significa clic manual en todos los enlaces. «I» = interacción compartida revisada por patrón; «P» = además inspección profunda de interacciones de esa familia/ruta. «Cond.» = aspecto de página correcto, con V03 compartido cuando coinciden primera capa y menú a 320. V04 es opcional. V02 no se atribuye al índice vacío: corresponde al fixture de artículo indicado aparte.

| # | Ruta | Desktop | Móvil | Overflow | Navegación | Tipografía | Interacción | Resultado | Hallazgos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `/` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 2 | `/blog/indice` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 3 | `/legal/aviso_legal` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 4 | `/legal/politica_cookies` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 5 | `/legal/politica_privacidad` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 6 | `/municipios/alcobendas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 7 | `/municipios/alcorcon` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 8 | `/municipios/arganda-del-rey` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 9 | `/municipios/arroyomolinos` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 10 | `/municipios/boadilla-del-monte` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 11 | `/municipios/coslada` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 12 | `/municipios/fuenlabrada` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 13 | `/municipios/getafe` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 14 | `/municipios/las-rozas` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 15 | `/municipios/leganes` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 16 | `/municipios/loeches` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 17 | `/municipios/majadahonda` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 18 | `/municipios/mejorada-del-campo` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 19 | `/municipios/mostoles` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 20 | `/municipios/paracuellos-del-jarama` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 21 | `/municipios/parla` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 22 | `/municipios/pinto` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 23 | `/municipios/pozuelo-de-alarcon` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 24 | `/municipios/rivas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 25 | `/municipios/san-fernando-henares` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 26 | `/municipios/san-sebastian-de-los-reyes` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 27 | `/municipios/torrejon-de-ardoz` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 28 | `/municipios/tres-cantos` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 29 | `/municipios/valdemoro` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 30 | `/municipios/villaviciosa-de-odon` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 31 | `/presupuesto/contacto` | D | M | 0/5 | N | Legible | P | V01 + Cond. | V01; V03; V04 |
| 32 | `/servicios/amaestramiento_de_bombillos` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 33 | `/servicios/apertura_de_puerta` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 34 | `/servicios/cambio_de_cerradura` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 35 | `/servicios/cerraduras_inteligentes` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 36 | `/servicios/cerrajero_administradores_de_fincas` | D | M | 0/5 | N | Legible | P | Cond. | V03; V04 |
| 37 | `/servicios/reparacion_de_cerraduras` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 38 | `/zonas/arganzuela` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 39 | `/zonas/barajas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 40 | `/zonas/carabanchel` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 41 | `/zonas/centro` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 42 | `/zonas/chamartin` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 43 | `/zonas/chamberi` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 44 | `/zonas/ciudad_lineal` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 45 | `/zonas/fuencarral` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 46 | `/zonas/hortaleza` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 47 | `/zonas/latina` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 48 | `/zonas/moncloa` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 49 | `/zonas/moratalaz` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 50 | `/zonas/puente_vallecas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 51 | `/zonas/retiro` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 52 | `/zonas/salamanca` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 53 | `/zonas/san_blas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 54 | `/zonas/tetuan` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 55 | `/zonas/usera` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 56 | `/zonas/vicalvaro` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 57 | `/zonas/villa_vallecas` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |
| 58 | `/zonas/villaverde` | D | M | 0/5 | N | Legible | I | Cond. | V03; V04 |

**Fuera del cómputo de 58:** `/blog/auditoria-visual-editorial`, solo copia temporal, revisado en cinco tamaños y 1440 × 568: V02. `/blog/auditoria-visual-sin-imagen`, revisión complementaria móvil sin fallo propio. Los estados simulados de contacto pertenecen a la ruta existente y no aumentan el número de páginas públicas.

### Comparación transversal

- **Home:** puerta SVG, servicios, beneficios, zonas desplegables y FAQ mantienen su identidad. No se ha penalizado la ausencia editorial temporal de «Artículos de interés».
- **Distritos:** las 21 capturas desktop/móvil no muestran una página con grids rotos, H1 cortado o composición que requiera homogeneización. Los títulos largos y las diferentes coberturas se adaptan al ancho; las diferencias de profundidad son editoriales.
- **Municipios:** se conservaron y compararon los 25 diseños, incluyendo Getafe, los bloques de accesos/diagramas de Las Rozas y las composiciones de pasos, filas y coberturas de los demás. No se ha identificado una sección municipal que rompa mientras sus equivalentes funcionen.
- **Servicios:** cinco servicios y administradores siguen la misma identidad, con recursos visuales propios; no se encontró un servicio que conservase un sistema visual antiguo incompatible.
- **Patrones compartidos:** la navegación a 320 concentra el problema real de superposición y la mejora opcional de separación. No hay que replicar una corrección en 58 páginas; habría que resolver la interacción de sus componentes globales.
- **Blog:** el estado vacío funciona; la prueba de contenido futuro sí revela una limitación específica del TOC que no se podía observar con la colección vacía.

## 6. Evidencia y reproducibilidad

Evidencia estable, documental y fuera de `public/`: [directorio de esta auditoría](audit-evidence/2026-10-04/README.md).

- [290 registros de navegador](audit-evidence/2026-10-04/browser-matrix.json): ruta, viewport real, overflow, cajas, headings, tamaños/colores del texto, header/footer e imágenes.
- [Recorrido por teclado del menú municipal](audit-evidence/2026-10-04/navigation-keyboard.json).
- [Mediciones del artículo](audit-evidence/2026-10-04/article-matrix.json).
- [Dialog a 320](audit-evidence/2026-10-04/consent-dialog-320.jpg) y [tabla por teclado](audit-evidence/2026-10-04/article-table-keyboard-320.jpg).
- [Segunda revisión de capturas](audit-evidence/2026-10-04/independent-capture-review.md).
- [Log íntegro de validación](audit-evidence/2026-10-04/validate.log).
- [Integridad final](audit-evidence/2026-10-04/integrity.json).

El lote completo de capturas y hojas comparativas permanece en `/tmp/tcl-visual-audit-20261004/` (`screenshots/`, `sheets/`, `review-municipal/`). Es evidencia temporal y puede desaparecer al limpiar el sistema; las capturas que sustentan los hallazgos se conservaron en documentación. No se añadieron capturas al artefacto público.

## 7. Valoración concreta de F21 y prioridad de actuación

**F21 no merece un refactor global en esta ronda.** El acoplamiento entre estilos de prosa y componentes anidados existe como riesgo de mantenimiento, pero la auditoría visual no ha reproducido el supuesto defecto en Las Rozas ni en otra composición municipal. Los overrides existentes cumplen su función. Quitar duplicados o consolidar selectores ahora tendría alcance mayor y riesgo de regresión sin beneficio visual demostrado.

| Propuesta | Problema observable que resuelve | Decisión |
| --- | --- | --- |
| Refactor global de CSS descendiente/F21 | No se ha acreditado un defecto visual actual | Dejar intacto; conservar nota técnica para futuras composiciones |
| Cambio localizado del borde de formulario | V01, contraste medido por debajo de 3:1 | Recomendado antes de producción |
| Ajuste de espacio/posición menú y primera capa | V03, foco y enlaces completamente cubiertos | Recomendado antes de producción |
| Ajuste de altura del TOC sticky | V02, enlaces finales fuera de pantalla en artículos largos | Recomendado antes de publicar ese contenido |
| Separación de navegación a 320 | V04, lectura de dos destinos visualmente pegados | Opcional, valorar sin rediseño global |

Dejar deliberadamente sin tocar: identidad visual, orden y variedad editorial de municipios/distritos, diagramas actuales, tipografía general, cards de distintos tamaños, fondos alternos, expansiones naturales de FAQ/cobertura, scroll necesario de tablas y dialog, igualdad visual aceptar/rechazar y lógica F06/F07.

## 8. Pendientes de validación manual externa a este entorno

Antes de afirmar cobertura accesible completa queda por comprobar en navegador nativo disponible: zoom 200 %, aumento de texto sin zoom, reduced-motion activado, teléfono real con teclado virtual y al menos un segundo motor. Estos son **límites de la auditoría**, no fallos detectados del sitio ni pruebas marcadas como superadas.

No se precisa otra auditoría general para confirmar V01–V03: ya tienen evidencia. Sí se necesitará regresión visual enfocada después de cualquier corrección que el usuario apruebe. Este informe no autoriza ni aplica dichas correcciones.

## 9. Validación final y ausencia de cambios públicos

`npm run validate`: **PASS**. 140/140 tests, 8/8 builds negativos esperados, 58 páginas, 53 JSON-LD válidos, 0 errores, 0 warnings, 0 hints. El validador de artefacto pasó HTML, metadata, rutas, anclas, recursos, schema, sitemap de 58 URLs y robots.

Los 259 archivos de baseline permanecen idénticos; los 74 archivos públicos permanecen idénticos byte a byte. El diff de archivos ya versionados coincide con el inicial. El estado de Git solo incorpora este informe y su evidencia documental respecto al inicio de esta auditoría. No se han corregido V01–V04, aplicado F21, publicado fixtures, realizado envíos reales ni desplegado la web.
