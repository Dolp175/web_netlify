# Correcciones visuales dirigidas: V01, V02 y V03

Fecha: 4 de octubre de 2026. Referencia: [auditoría visual completa](full-visual-responsive-audit.md).

## Resultado y alcance

Se corrigen exclusivamente los tres defectos aprobados. No se ha aplicado V04 ni F21. No se han cambiado textos, páginas, rutas, composición de familias, metadata, datos del negocio, schemas, dependencias, contenido del blog, FormSubmit ni lógica de consentimiento/tracking.

Resultado: **147/147 tests, 8/8 builds negativos, 58 páginas, 53 JSON-LD válidos y `npm run validate` correcto; 0 errores, 0 warnings y 0 hints.** La regresión geométrica cubre **290/290 combinaciones**: las 58 rutas en 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 y 320 × 568. No hay overflow horizontal, clipping detectado ni pérdida de header/footer. Sus dimensiones iniciales coinciden con las de la auditoría anterior.

Las comprobaciones de interacción se realizaron en el navegador integrado real sobre el build estático, con cambios reales de viewport, teclado, capturas, estilos calculados y hit-testing. Las mediciones de DOM no se presentan como sustituto de las capturas. No se declara conformidad WCAG general ni se extrapolan los resultados a todos los navegadores.

## Baseline preservada

Antes de editar se guardaron:

- Los 74 archivos públicos en `/tmp/tcl-visual-fixes-round1/baseline-dist/`.
- Hashes de los 280 archivos existentes del proyecto, excluyendo dependencias, Git y directorios derivados.
- Estado y diff inicial de Git. Había modificaciones anteriores; no se utilizó HEAD como si fuese una baseline limpia.
- Evidencia de las reproducciones originales y capturas equivalentes posteriores.

La comparación final distingue los cambios de esta tarea de los preexistentes. No hay archivos eliminados. Las evidencias permanentes están en [visual-fixes-round1-evidence](visual-fixes-round1-evidence/), fuera de `public/`.

## V01: borde normal del formulario

Archivo: `src/components/ContactForm.astro`.

Único cambio: color del borde normal de `input, textarea`, de `#9cabbd` a `#8292a4`. No cambian grosor, dimensiones, padding, radios, labels, disposición, validación ni estados específicos de error/foco/deshabilitado.

| Comparación | Antes | Después |
| --- | ---: | ---: |
| Borde frente a interior blanco `#fff` | 2,34:1 | **3,183:1** |
| Borde frente a superficie exterior `#f8fafc` | 2,24:1 | **3,043:1** |

El cálculo posterior utiliza los RGB obtenidos mediante `getComputedStyle`, no solo los valores escritos en el código. Los cuatro campos se comprobaron a 1440, 390 y 320 px. El tono conserva el aspecto gris azulado y no se confunde con el rojo de error.

Se revisaron campos vacíos, foco por teclado, error por envío inválido y estado deshabilitado durante envío simulado. No existe una regla específica de borde para hover; se conserva el borde normal. El foco mantiene su contorno azul de 3 px y el error su color `rgb(172, 35, 50)`. Los campos sin error conservan el borde normal.

Para observar el estado durante envío se sirvió una **copia temporal** del build con el destino sustituido por un receptor local que descarta el cuerpo y retrasa su respuesta. Se usaron datos ficticios: no hubo envío real, petición a FormSubmit ni cambio del endpoint del proyecto. La lógica y el bundle del formulario permanecen idénticos.

Evidencia: [antes](visual-fixes-round1-evidence/before-V01-contact-390.jpg), [después a 390](visual-fixes-round1-evidence/V01-empty-390.jpg), [foco a 320](visual-fixes-round1-evidence/V01-focus-320.jpg), [deshabilitado](visual-fixes-round1-evidence/V01-disabled-320.jpg), [contrastes calculados](visual-fixes-round1-evidence/computed-contrast.json), [12 estados medidos](visual-fixes-round1-evidence/form-states.json).

## V02: índice largo en escritorio de poca altura

Archivo: `src/components/blog/ArticleToc.astro`.

Dentro del breakpoint existente de escritorio, el índice conserva su posición adherida con separación superior de 1,5 rem. Ahora tiene altura máxima `calc(100dvh - 3rem)`, precedida por una declaración equivalente con `vh`, y desplazamiento vertical interno cuando lo necesita. El margen de scroll es 0,5 rem. El contorno de foco se dibuja hacia dentro para que no lo recorte el propio contenedor.

No se cambia generación, número de entradas, textos, fuente, markup ni comportamiento en tablet/móvil. No se añade JavaScript al TOC.

| Viewport | Resultado |
| --- | --- |
| 1440 × 900 | Posición adherida; las 13 entradas caben sin necesitar scroll interno |
| 1440 × 568 | Contenedor entre y=24 e y=544, altura 520 px; scroll interno acompaña al foco |
| 1024 × 768 | Índice en flujo normal, sin altura máxima ni scroll interno añadido |
| 768 × 1024 | Mismo comportamiento en flujo normal |
| 390 × 844 | Mismo comportamiento móvil; anclas operativas |
| 320 × 568 | Mismo comportamiento móvil; sin overflow de documento |

Antes, el último enlace enfocado estaba aproximadamente entre y=620 e y=658, fuera de una pantalla de 568 px. Después queda entre y=486 e y=524. Se recorrieron las **13 entradas con Tab y las 13 en sentido inverso**, todas completamente visibles y con hit-testing correcto. El desplazamiento interno alcanzó 176 px y regresó a 0 al volver hacia las primeras entradas.

La activación de la última ancla lleva al encabezado correspondiente, situado aproximadamente a 32 px del borde superior; el retorno al índice permite enfocar de nuevo su primera entrada. No se añaden trampas de foco.

Se empleó `/blog/auditoria-visual-editorial` exclusivamente en la copia temporal de fixtures. No existe artículo nuevo en las 58 páginas públicas.

Evidencia: [antes](visual-fixes-round1-evidence/before-V02-article-focus-1440x568.jpg), [última entrada después](visual-fixes-round1-evidence/V02-after-1440x568.jpg), [recorrido y tamaños](visual-fixes-round1-evidence/toc-focus.json), [recorrido inverso](visual-fixes-round1-evidence/toc-reverse.json).

## V03: coordinación de navegación y primera capa de cookies

Archivos: `MainNavigation.astro`, nuevo `scripts/navigationViewport.ts` y una regla localizada en `ConsentManager.astro`.

La navegación mide la altura visible real del viewport, el borde superior de la primera capa y el comienzo del desplegable. Limita este último al espacio disponible por encima del aviso, respetando el límite de 60 vh que ya utilizaba el menú. No fija alturas basadas en el texto actual del banner.

Cuando en horizontal no cabe ni la primera fila completa, se desplaza el documento lo necesario dentro del espacio disponible encima de la navegación. Se conserva visible el control del menú. La holgura de 8 px permite mostrar el contorno existente de 3 px y su separación de 4 px.

Mientras el aviso está visible, el documento conoce su área ocupada mediante `scroll-padding-bottom`. Un control de página que reciba foco por debajo del espacio disponible se desplaza a la vista, sin asignarle otro foco. Los controles del banner y del diálogo quedan excluidos. Los cálculos se agrupan en `requestAnimationFrame` y se actualizan al abrir/cerrar, desplazar, redimensionar o cambiar la altura/visibilidad del aviso.

Cuando desaparece la primera capa, se retiran tanto el límite inline del menú como la reserva de scroll: **no se añade padding de layout ni queda espacio fantasma**. No se cambian los manejadores existentes de Escape/clic exterior ni el comportamiento de `<details>`.

La única modificación del propio banner es una altura máxima dinámica y `overflow-y: auto` como protección para pantallas de poca altura. A los tamaños probados conserva su altura natural, textos, botones, colores y orden. Aceptar y rechazar siguen teniendo el mismo nivel visual. No se modifica z-index para ocultar el conflicto.

### Evidencia del antes/después

A 320 × 568 el desplegable antes terminaba en y=478,81 mientras el banner empezaba en y=278,05. Algunos enlaces quedaban completamente detrás del aviso. Ahora termina en y=270,05, con 8 px de separación; su altura útil inicial es 132,03 px y el scroll interno permite alcanzar todos los destinos.

| Viewport | Primera visita | Tras rechazar | Tras aceptar |
| --- | --- | --- | --- |
| 320 × 568 | 25/25 enlaces visibles, enfocables y alcanzables por pointer | 25/25; reserva retirada | 25/25; reserva retirada |
| 390 × 844 | 25/25; menú limitado por la posición medida del aviso | 25/25; sin regresión | 25/25; sin regresión |
| 844 × 390 | 25/25; se libera espacio para la primera fila mediante desplazamiento | 25/25; sin regresión | 25/25; sin regresión |

Se registraron **225 pasos hacia delante** y **72 pasos inversos** en los tres tamaños. Ninguno quedó detrás del banner; en todos el centro visible devolvió el enlace esperado mediante `elementFromPoint`. Escape cerró el menú y devolvió el foco a Municipios. Se comprobó también que los botones de la primera capa siguieran accesibles en horizontal.

Configurar abre el diálogo y enfoca Cerrar; Shift+Tab llega a Guardar y Tab vuelve dentro del diálogo. Escape lo cierra y devuelve el foco al disparador. Apertura desde el footer, guardado y restauración de foco siguen funcionando. La navegación se puede usar sin tomar ninguna decisión de cookies.

El nuevo módulo no lee ni escribe cookies, preferencias, almacenamiento, eventos analíticos ni APIs de proveedores. La aceptación se probó en un origen de auditoría con query excluida por la política F06 existente para evitar cargar proveedores durante estas pruebas visuales. No se reaudita Network ni se modifica F06/F07.

Evidencia: [antes 320](visual-fixes-round1-evidence/V03-before-320.jpg), [después 320](visual-fixes-round1-evidence/V03-after-320-last.jpg), [después 390](visual-fixes-round1-evidence/V03-after-390-last.jpg), [horizontal](visual-fixes-round1-evidence/V03-after-844-last.jpg), [297 pasos](visual-fixes-round1-evidence/navigation-focus.json), [panel y foco](visual-fixes-round1-evidence/consent-interactions.json).

## Tests y validación

Se añaden siete tests al runner existente, descubierto por `npm run validate`; no se crea infraestructura adicional:

| Archivo | Casos |
| --- | --- |
| `tests/visualStyles.test.mjs` | Contraste frente a ambos fondos, demostrando que el color anterior falla; contrato de altura, scroll y foco del TOC con tablet/móvil sin limitación |
| `tests/navigationViewport.test.mjs` | Límites medidos a 320/390; espacio para primera fila en horizontal; restauración al ocultar; actualización por resize/scroll/cierre; visibilidad del foco sin intervenir en banner/dialog |

Las pruebas del coordinador ejecutan el módulo real transpiliado, con geometría controlada. No pretenden reemplazar las pruebas del motor del navegador. Los tests de CSS protegen contratos funcionales, no capturas pixel a pixel.

`npm run validate` ejecutó los **147 tests**, Astro check/build, comprobaciones del artefacto público e integración aislada del blog. Pasaron los ocho casos negativos: fechas vacías/imposibles, H1 Markdown/HTML/MDX e IDs duplicados/colisiones. También se ejecutó el build normal.

La [matriz de geometría](visual-fixes-round1-evidence/geometry-matrix.json) contiene las 290 mediciones y la [comparación con la auditoría](visual-fixes-round1-evidence/geometry-comparison.json) no tiene diferencias en ancho útil/documento, altura, header/footer, H1/encabezados, número de enlaces internos, overflow ni clipping. No se repitieron 290 capturas manuales: se inspeccionaron las reproducciones y estados relevantes, como se solicitó.

## Comparación del output

Se conservan 74 archivos públicos y las mismas 58 rutas. **13 archivos son byte-idénticos**. Cambian los 58 HTML por la incorporación del coordinador de presentación en el script de navegación compartido y las referencias a los recursos CSS con hash nuevo; tres recursos CSS sustituyen a sus versiones anteriores.

Se compararon de forma estructural las 58 páginas: **cero diferencias en texto visible, headings, titles, descriptions, canonicals, enlaces, atributos del formulario y los 53 JSON-LD**. Sitemap, robots, RSS, logo y bundles de tracking/consentimiento y formulario permanecen byte-idénticos.

Se investigó también el CSS generado, en lugar de asumir que todo cambio de hash era necesario. Además del borde, del TOC y de la altura del banner, Tailwind detecta en el nuevo código de pruebas/comentarios los nombres de utilidades `sticky` y `ring` y emite sus reglas auxiliares. No hay nuevos consumidores de esas clases en el HTML ni alteración de geometría. Se deja intacta la configuración del escáner: cambiarla sería ampliar el alcance hacia F21. Los detalles quedan en [comparación del output](visual-fixes-round1-evidence/output-comparison.json) y [diff de CSS](visual-fixes-round1-evidence/css-output.diff).

No se acepta ninguna diferencia editorial o semántica. El fixture y el receptor simulado no forman parte del output público.

## Archivos de esta tarea

Modificados:

- `src/components/ContactForm.astro`: un color de borde.
- `src/components/blog/ArticleToc.astro`: altura/scroll/contorno dentro del breakpoint existente.
- `src/components/MainNavigation.astro`: inicialización del coordinador visual.
- `src/components/ConsentManager.astro`: protección de altura del banner, exclusivamente CSS.

Nuevos:

- `src/scripts/navigationViewport.ts`.
- `tests/visualStyles.test.mjs`.
- `tests/navigationViewport.test.mjs`.
- Este informe y evidencia documental separada.

Los hashes confirman que `global.css`, páginas, layouts, datos, dependencias, configuración y scripts de formulario/tracking no han cambiado respecto al inicio.

## Pendientes deliberados y límites

- **V04 permanece opcional y sin aplicar.** No se ha separado Contacto/Blog, cambiado wrapping ni rediseñado el header. Su geometría inicial es idéntica.
- **F21 queda cerrado sin cambios en esta ronda.** No se consolidan estilos ni se alteran breakpoints globales o tokens.
- No se amplía la tarea a otros hallazgos técnicos, políticas de cookies ni proveedores del formulario.
- Validación realizada en el navegador integrado disponible; no es una certificación multinavegador ni de accesibilidad global.
- No se detectaron regresiones en las comprobaciones realizadas. No se desplegó nada.
