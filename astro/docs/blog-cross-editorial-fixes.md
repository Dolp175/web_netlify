# Correcciones editoriales cruzadas de los cinco artículos

Fecha: **05/10/2026**. Referencia: [blog-cross-editorial-audit.md](blog-cross-editorial-audit.md), recomendaciones **E01–E07**.

## Alcance e integridad

Se revisaron completos los cinco artículos y se modificó exclusivamente el cuerpo editorial de cuatro MDX. `cerraduras-inteligentes-guia.mdx` permanece byte a byte idéntico: no se encontró una corrección E03/E06 que justificase tocarlo.

Los cinco frontmatters permanecen **byte a byte idénticos**: `draft: true`, slugs, categorías, titles, seoTitles, descriptions, `publishDate: 2026-10-04` y demás campos. No se cambian modelos seleccionados, imports, componentes, CSS, arquitectura, landings comerciales, relacionados ni destinos de enlaces. Se conservan todos los encabezados; solo cambia su orden en el pilar.

Archivos editoriales modificados:

- `src/content/blog/puerta-blindada-acorazada-seguridad.mdx`
- `src/content/blog/mejores-bombines.mdx`
- `src/content/blog/mejores-cerrojos.mdx`
- `src/content/blog/amaestramiento-de-llaves.mdx`

Además se añade este informe. La comparación con la instantánea de los **322 archivos preexistentes** permite separar estos cambios de los que ya estaban sin confirmar en el working tree.

## Cambios por recomendación

| ID | Aplicación |
| --- | --- |
| **E01** | En el pilar, los cinco escenarios prácticos pasan del sexto al tercer H2, después de explicar las piezas y antes de las normas. Se compactan reiteraciones sobre identificación del conjunto, documentación de cerraduras, marketing y checklist final. Se conserva la comprobación documental completa de seis puntos. |
| **E02** | La clasificación del cilindro en el pilar pasa de cuatro a dos párrafos: contexto de las ediciones y distinción entre grado de llave, resistencia al ataque y clase RC. Se retira la ampliación sobre copias/permisos en ese apartado. Bombines conserva la profundidad sobre protecciones, tarjeta, versiones y modelos. |
| **E03** | Bombines deja de repetir que los modelos no están ordenados y que el TK100 no demuestra superioridad universal, manteniendo la explicación inicial y la atribución a TESA. Cerrojos elimina negaciones genéricas de invulnerabilidad/superioridad y una reiteración sobre certificación del conjunto. El pilar reduce recordatorios equivalentes sin eliminar condiciones concretas. |
| **E04** | Se abrevian las tres FAQ de amaestramiento sobre cilindros existentes, ampliación y devolución. Permanecen la compatibilidad, la previsión de ampliaciones y la advertencia de que devolver una llave no anula posibles copias. Los apartados completos de planificación, custodia y pérdida se conservan. |
| **E05** | En cerrojos, el párrafo previo al cierre pasa a explicar que el presupuesto debe detallar el trabajo, en lugar de repetir la invitación comercial. Se elimina la recapitulación inmediata anterior al CTA. Queda una única invitación comercial final, con el mismo componente, texto y enlace de contacto. |
| **E06** | Se sustituyen «mi primera opción», «cerrar la entrega registrada», «subir otro escalón de cilindro» y «coste de comodidad». En el pilar, «Este artículo no…» y el relato sobre las tablas no consultadas se convierten en criterios directos para elegir una clasificación y comprobar su edición. |
| **E07** | La tabla y el apartado de cilindros del pilar distinguen **EN 1303:2026** de **UNE-EN 1303:2016**, correspondiente a **EN 1303:2015**. Se indica que la edición respaldada es la que figura en la documentación del producto, sin inventar una adopción UNE 2026 ni invalidar certificados anteriores. |

### Límites técnicos conservados

- El pilar mantiene la explicación de RC, alcance de UNE 85160, ensayo frente a certificado, configuración del conjunto, instalación y consecuencias de modificar una puerta certificada.
- La elección de clase se relaciona con exposición, acceso e instalación; no se deduce automáticamente de que sea un piso o un chalet.
- Bombines conserva atribuciones a fabricante, condiciones de la versión reforzada de expert plus, límites de configuración y lectura de la documentación del TK100.
- Cerrojos conserva íntegra la explicación concreta de batería del Supratronik y que la escala comercial de ABUS no equivale a una clasificación normativa de la puerta.
- Amaestramiento conserva planificación y consecuencias de pérdida/devolución. No se insinúa que recuperar la llave revoque otras copias.
- Inteligentes conserva conectividad, continuidad, cuentas, privacidad y soporte, sin recortarlo para igualar extensiones.

### Trazabilidad de E07

Se contrastaron las fichas públicas de AENOR: [UNE-EN 1303:2016](https://tienda.aenor.com/p/norma-une-en-1303-2016-n0056682), que figura en vigor y equivalente a EN 1303:2015, y [EN 1303:2026](https://tienda.aenor.com/es/p/norma-cen-en-1303-2026-74200), publicada como edición europea. La consulta verifica los datos de catálogo; no se atribuye una lectura del texto normativo de pago.

Este informe deja constancia de la actualización respecto al dossier original `blog-new-article-door-security.md`, que se conserva como documento histórico de investigación. No se reescriben los dossiers ni la auditoría original.

## Reordenación y recuentos

Orden de H2 del pilar antes:

1. Blindada y acorazada: qué describe cada nombre.
2. Las piezas que trabajan juntas.
3. Qué dicen las normas y qué no dicen.
4. Cómo comprobar una certificación sin ser especialista.
5. Cómo leer el marketing de seguridad.
6. Qué mejorar según la puerta que ya tienes.
7. Resistencia física y control de quién entra.
8. Checklist antes de gastar dinero.

Orden después: **1 → 2 → 6 → 3 → 4 → 5 → 7 → 8**. Los escenarios pasan de tener **2.067 palabras delante (73,4 % del cuerpo)** a **568 (22,3 %)**. No se elimina ninguno de los cinco escenarios.

| Artículo | Palabras antes | Después | Diferencia |
| --- | ---: | ---: | ---: |
| mejores-bombines | 1.545 | 1.528 | −17 |
| mejores-cerrojos | 1.481 | 1.378 | −103 |
| amaestramiento-de-llaves | 1.750 | 1.700 | −50 |
| cerraduras-inteligentes-guia | 2.436 | 2.436 | 0 |
| puerta-blindada-acorazada-seguridad | 2.817 | 2.543 | −274 |
| **Total** | **10.029** | **9.585** | **−444** |

Método: recuento homogéneo del HTML renderizado dentro de `.article-prose`, separando bloques y decodificando entidades; palabras con letras/números Unicode y guiones o apóstrofos internos. Incluye encabezados del cuerpo, tablas, comparativas, callouts y CTA. Excluye H1, entradilla del layout, índice, relacionados y footer. Estas cifras no son directamente comparables con las aproximaciones sobre MDX de la auditoría anterior; ambos estados se han medido ahora con el mismo procedimiento.

La reducción procede de reiteraciones concretas, no de un objetivo de longitud. La lista de documentación del conjunto sigue siendo el lugar donde se desarrollan las comprobaciones; no se vuelve a enumerar completa al hablar de cada norma, del marketing y del checklist final.

## Decisiones deliberadas de no actuación

- **L01–L08 siguen siendo un plan futuro**, documentado en el apartado 7 de la auditoría. No se añade ninguno. Antes habrá que resolver convivencia con legacy, destinos definitivos y autorización de publicación.
- Se conservan los **19 enlaces comerciales internos y los seis enlaces externos de fabricante**, incluidos sus destinos y orden. No se modifican enlaces cruzados ni relacionados.
- No se aplica la sugerencia opcional de retocar la description de cerrojos: la metadata está expresamente fuera de esta revisión.
- No se cambian fechas provisionales ni se añade `updatedDate`.
- No se impone la misma longitud, estructura, número de FAQ o tipo de cierre a las cinco piezas.
- No se eliminan cautelas que añaden una condición concreta ni se cambian modelos.
- No se migran los tres artículos legacy restantes, no se publica ningún borrador y no se despliega.

## Render temporal y revisión visual

Se construyeron dos copias temporales aisladas fuera del proyecto, con el contenido anterior y posterior. Solo en esas copias se permitió renderizar los cinco borradores, obteniendo **63 páginas temporales**. El proyecto principal conservó `draft: true` durante toda la tarea. Las copias no contienen archivos de variables de entorno del proyecto y no se publicaron.

Los cinco HTML temporales se compararon: metadata de cabecera y JSON-LD idénticos antes/después, un H1 por documento, TOC con destinos existentes y ningún ID duplicado. Los encabezados mantienen sus identificadores; el índice del pilar refleja el nuevo orden.

Se utilizó el navegador real integrado, con capturas visibles de encabezados, comparativas, tablas, escenarios, FAQ y cierre, además de medición del DOM. Viewports: **1440 × 900**, **390 × 844** y **320 × 568**.

| Artículo | 1440 px | 390 px | 320 px | H1 / entradas de TOC | IDs/anclas |
| --- | --- | --- | --- | --- | --- |
| Bombines | Revisado | Revisado | Revisado | 1 / 10 | Correctos |
| Cerrojos | Revisado | Revisado | Revisado | 1 / 11 | Correctos |
| Amaestramiento | Revisado | Revisado | Revisado | 1 / 20 | Correctos |
| Inteligentes | Revisado | Revisado | Revisado | 1 / 21 | Correctos |
| Pilar de puertas | Revisado | Revisado | Revisado | 1 / 21 | Correctos |

En las 15 combinaciones, el ancho desplazable del documento coincide con su ancho útil: **1.425 / 375 / 305 px**, respectivamente (el navegador reserva espacio para la barra vertical). No aparece scroll horizontal de página. Las tablas anchas mantienen su desplazamiento interno existente; se comprobó visualmente el extremo derecho de la tabla normativa a 320 px mediante desplazamiento horizontal. No se presenta como una auditoría completa de accesibilidad o de navegación de tablas por teclado.

Las comparativas se apilan, el texto permanece dentro del contenedor y el CTA de cerrojos conserva una sola invitación final legible en móvil estrecho. No se detectaron regresiones de layout por estos cambios editoriales. No se modificó ningún estilo o componente. Al terminar se restauró el viewport y se cerró la pestaña temporal.

## Validación pública y comparación antes/después

Ejecución nueva de **`npm run validate`: PASS**. Incluye tests, Astro check, build público, validación de HTML/rutas/metadata y la integración aislada del blog.

| Comprobación | Resultado |
| --- | --- |
| Suite completa | **147/147** |
| Builds negativos esperados | **8/8** |
| Astro check | **0 errores, 0 warnings, 0 hints** |
| Build público | **58 páginas** |
| JSON-LD públicos | **53**, todos parseables |
| Archivos públicos antes/después | **74/74 byte a byte idénticos** |
| Archivos públicos añadidos/eliminados/modificados | **0 / 0 / 0** |
| Drafts reales | **5/5** con `draft: true` y slugs distintos |
| HTML público de los cinco artículos | **Ninguno** |
| Índice del blog / LatestPosts / RSS | **Ningún borrador incluido** |
| Sitemap del blog / sitemap global | **Ningún borrador incluido** |

Los ocho negativos siguen bloqueando fecha de publicación vacía, fecha YAML imposible, actualización vacía, H1 Markdown, H1 HTML, H1 producido por MDX, IDs explícitos duplicados y colisión entre headings Markdown/HTML.

Además de la validación estructural, se buscó cada uno de los cinco slugs en todos los archivos del build público: no aparece ninguno. La comparación completa del artefacto confirma que tampoco cambian índice, LatestPosts, RSS, sitemaps, estilos o scripts públicos.

La evidencia temporal se conserva en `/var/folders/zq/glq29lc57v500j0p4h98s8bh0000gn/T/tcl-blog-cross-fixes-7pqso2k1`: originales, diffs, hashes, builds temporales antes/después y resultados de comparación. El log de la validación principal está en `/tmp/tcl-blog-cross-fixes-validate.log`. Estas rutas son evidencia local, no recursos del sitio público.

**Resultado:** E01–E07 aplicados dentro de su alcance; cinco artículos revisados, cuatro cuerpos ajustados, inteligentes intacto y ninguna publicación.
