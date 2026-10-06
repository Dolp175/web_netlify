# Migración editorial: precio de un cerrajero en Madrid

Preparado el **05/10/2026**. Estado: **borrador, sin publicación, redirect ni despliegue**.

## URL histórica y alcance

- Legacy analizado completo: `web_netlify/blog/porque-cerrajero-madrid-es-caro.html`.
- Ruta conservada: **`/blog/porque-cerrajero-madrid-es-caro`**.
- Canonical: `https://tucerrajerolocal.com/blog/porque-cerrajero-madrid-es-caro`, generado por la arquitectura actual.
- Nuevo archivo: `src/content/blog/porque-cerrajero-madrid-es-caro.mdx`.
- Fuente principal del cuerpo: texto editorial aprobado en el adjunto de esta tarea. No se reescribe desde cero.

Se preserva la intención histórica sobre por qué puede ser caro un cerrajero, qué factores influyen en el precio en Madrid y qué preguntar para evitar sorpresas en una urgencia. No se añaden keywords, enlaces locales ni un año al slug o al título.

### Metadata exacta

| Campo | Valor |
| --- | --- |
| title | ¿Por qué algunos cerrajeros en Madrid son tan caros? |
| seoTitle | ¿Por qué algunos cerrajeros en Madrid son tan caros? Claves del precio |
| description | Urgencia, horario, desplazamiento, materiales, intermediarios y publicidad pueden influir en el precio de un cerrajero en Madrid. Te explicamos qué preguntar antes de aceptar un servicio. |
| slug | porque-cerrajero-madrid-es-caro |
| category | Consejos |
| draft | true |
| publishDate | 2026-10-05, **provisional hasta la publicación real** |
| toc | true |

No se declara `updatedDate`, imagen ni schema manual. El H1 procede exclusivamente del layout. No se modifica la metadata o fecha de otros artículos.

## Diferencias respecto al legacy

El legacy tenía title «Precio Cerrajero Madrid», description «¿Por qué son caros los cerrajeros?» y el mismo H1 editorial. Sus cuatro H2 trataban intermediarios, servicio nocturno, publicidad y conclusión. No tenía FAQs ni enlaces editoriales de cuerpo: sus enlaces eran a inicio, contacto, teléfono, WhatsApp y cookies.

Su JSON-LD `ProfessionalService` incluía un domicilio antiguo y una imagen corporativa; no se copia. Tampoco se migran Bootstrap, jQuery, el banner de cookies, scripts o imágenes legacy. Se excluye expresamente `cerrajera_dinero.png` y su variante AVIF; no se genera otra imagen.

El texto aprobado sustituye estas afirmaciones antiguas:

- Cifras fijas de 16 euros por clic y 150 por cliente: se explica la variabilidad del coste publicitario sin dar CPCs nuevos.
- Negación de inversión en anuncios: se declara que Tu Cerrajero Local utiliza publicidad online.
- Promesa implícita de que quien atiende siempre ejecuta el trabajo: se mantiene la formulación de hablar directamente con el **responsable del servicio**, sin desarrollar la organización interna.
- Horario como garantía de ahorro: se mantiene **07:00–24:00 todos los días**, sin servicio durante toda la madrugada ni promesa automática de ser más barato.
- Generalizaciones sobre intermediación: el artículo explica el modelo sin afirmar que toda empresa intermediaria preste un mal servicio.
- Promesas de servicio económico/precios competitivos: se priorizan presupuesto previo y sin compromiso, alcance, conceptos e información antes de aceptar.

Se amplía la utilidad con desplazamiento, trabajo concreto, materiales, impuestos, posibles cambios de presupuesto y siete preguntas prácticas, todo ello ya presente en el texto aprobado.

## Verificación oficial de consumo

Se verificaron únicamente las afirmaciones regulatorias relevantes antes de integrar el MDX. No se realizó una investigación nueva de precios, CPCs o condiciones comerciales.

1. [Ayuntamiento de Madrid: Código de Buenas Prácticas de cerrajería, edición 2025](https://www.madrid.es/UnidadesDescentralizadas/Consumo/EspecialInformativo/BuenasPracticas/Ficheros%20CBP/CodigosPDF/CBP_Cerrajeros_2025.pdf), apartado 6.1, páginas impresas 22–24. Documenta información de precios, mano de obra, desplazamiento, recargos, materiales, impuestos, presupuesto, renuncia expresa y aprobación de variaciones.
2. [Comunidad de Madrid: precios por reparaciones](https://www.comunidad.madrid/faq/precios-reparaciones-0). Confirma la consulta de precios por teléfono/internet, conceptos del servicio y presupuesto escrito aceptado. También explica el eventual coste de elaborar un presupuesto no aceptado.

No se encontró una contradicción importante con el texto aprobado. Se precisó una frase: cualquier cambio de presupuesto debe explicarse **y aceptarse** antes de continuar. No se añadieron plazos, garantías o nuevos derechos.

El código municipal distingue requisitos legales y compromisos voluntarios de empresas adheridas. El artículo no atribuye fuerza legal general a todo el código ni afirma que Tu Cerrajero Local esté adherido. «Presupuesto previo y sin compromiso» se mantiene como propuesta comercial confirmada del negocio, no como gratuidad universal impuesta a todos los prestadores.

Las subpáginas municipales de información previa/presupuesto no pudieron recuperarse íntegramente; no se enlazan ni se atribuye su lectura. Se utilizan las dos fuentes anteriores, verificadas. No hizo falta añadir OCU ni una tercera referencia.

## Presentación y componentes

Se revisaron los cinco componentes editoriales actuales, el schema, las reglas de publicación, el layout y la documentación del blog. No se crean ni modifican componentes compartidos, CSS, dependencias o arquitectura. El repertorio existente es suficiente; no fue necesario consultar de nuevo `paginasamedida`.

- **EditorialCallout, dos instancias:** tras la introducción, con la cita original sobre coste y transparencia; tras las preguntas, destacando la información de presupuesto y renuncia.
- **EditorialComparison, una instancia:** sustituye la lista de ocho factores por dos grupos compactos, con cuatro factores cada uno. No asigna importes ni importancia cuantitativa y evita seis tarjetas grandes.
- **EditorialSteps, una instancia:** convierte los siete H3 numerados originales en siete preguntas con su explicación. Utiliza la lista ordenada del componente; no duplica números ni crea un TOC paralelo.
- **EditorialCta, una instancia:** la invitación original al final pasa a un único CTA hacia contacto.
- **EditorialImage:** inspeccionado y descartado; no hay fotografía que aporte información.

### H2/H3 finales

El cuerpo tiene **11 H2 y 0 H3**. Las siete preguntas permanecen completas como títulos de los ítems del checklist; el componente utiliza párrafos destacados, no encabezados artificiales fuera del TOC.

1. La urgencia y el horario influyen en el precio.
2. El desplazamiento y la disponibilidad también forman parte del servicio.
3. Una apertura sencilla no cuesta lo mismo que una reparación.
4. Los materiales pueden cambiar mucho una factura.
5. Empresas intermediarias y centrales de avisos.
6. La publicidad también cuesta dinero.
7. Entonces, ¿qué hace que un cerrajero sea “caro”?
8. Qué preguntar antes de aceptar el servicio.
9. Un precio muy bajo tampoco cuenta toda la historia.
10. Cómo trabajamos en Tu Cerrajero Local.
11. La mejor protección frente a una factura inesperada es preguntar antes.

### Microajustes sobre el texto aprobado

- Frontmatter, imports y transformación de cita/listas/preguntas/invitación a componentes.
- Unión de cuatro parejas de párrafos breves consecutivos, conservando sus frases.
- Dos rótulos orientativos para agrupar los ocho factores del precio; no se elimina ninguno.
- Eliminación de la numeración escrita de los siete H3, porque el componente ya la genera. Se mantiene su texto y explicación; se elimina únicamente la sintaxis de negrita dentro de la prop de texto del paso sexto.
- Adición de «y se acepte» en ese paso, respaldada por la fuente oficial.
- Acortamiento mínimo de la reiteración «En Madrid… precisamente» al trasladarla al callout de presupuesto.
- Enlaces contextuales y títulos auxiliares de los destacados/CTA, sin nuevas promesas comerciales.

Una segunda lectura comparó el MDX con el texto recibido y confirmó que no se han recuperado los claims descartados del legacy ni introducido una reescritura general.

## Enlaces

Cuatro enlaces internos de cuerpo/CTA:

- `/servicios/apertura_de_puerta`, en la lista de trabajos.
- `/servicios/cambio_de_cerradura`, al sustituir una cerradura completa.
- `/servicios/reparacion_de_cerraduras`, al plantear reparación frente a sustitución.
- `/presupuesto/contacto`, único CTA final.

Dos enlaces externos de apoyo: el código municipal de 2025 y la página autonómica de precios por reparaciones indicados arriba. Son URLs oficiales sin parámetros de tracking. No se incorporan enlaces municipales para SEO, enlaces a otros borradores, redirects ni referencias comerciales externas.

## Extensión y render temporal

**1.665 palabras** en el cuerpo renderizado `.article-prose`, contando por espacios e incluyendo los rótulos de componentes y los siete números visibles del checklist. No incluye H1, descripción, fecha, TOC, navegación ni footer. Es una medida del contenido que lee el usuario, no del código/imports/frontmatter MDX.

La revisión utiliza una copia aislada fuera del repositorio, sin copiar variables de entorno privadas. Solo en esa copia se cambia este artículo a `draft: false`; los demás borradores permanecen intactos. La configuración de la copia resuelve sus dependencias locales sin modificar la configuración principal.

El render temporal produce 59 páginas y pasa el validador existente. Confirma:

- Un único H1 y un único `main`.
- 11 H2, 0 H3 y 11 enlaces del TOC con destinos válidos.
- Cero IDs duplicados.
- Metadata, canonical y `BlogPosting` generados por el sistema actual.
- 96 enlaces internos del documento completo comprobados contra archivos/anclas del build.
- Dos callouts, una comparativa, siete pasos y un único CTA editorial.
- Ninguna imagen añadida.

## Revisión visual real en navegador

Se inspeccionó el build temporal con el navegador integrado y capturas reales, no solo el DOM. Se comprobó la cabecera editorial, lectura de párrafos/listas, destacados, factores, checklist, TOC y CTA. La tabla recoge también medidas DOM de apoyo; el ancho útil excluye la barra de scroll vertical del navegador.

| Viewport | Ancho útil / scrollWidth | Revisión |
| --- | --- | --- |
| 1440 × 900 | 1425 / 1425 px | H1 y descripción legibles; índice lateral; factores en dos columnas; las siete preguntas tienen numeración y separación claras. |
| 390 × 844 | 375 / 375 px | Factores apilados; párrafos y callout inicial legibles; checklist sin recortes; índice desplegable comprobado abierto y cerrado. |
| 320 × 568 | 305 / 305 px | Bloques editoriales de 273 px, sin desbordamiento; preguntas largas, presupuesto y CTA se ajustan al ancho. |

Se siguieron anclas del índice y el enlace «Consultar presupuesto»: abre correctamente `/presupuesto/contacto`. No se envió ningún formulario. No se detectó un defecto nuevo que requiera modificar componentes o CSS.

Observación fuera del artículo: a 320 px la navegación global preexistente deja muy juntos «Contacto» y «Blog». No es un cambio introducido por este MDX y se mantiene intacta en esta tarea editorial. La comprobación no representa una auditoría global de accesibilidad ni una prueba en dispositivos físicos.

La pestaña de revisión y el servidor temporal se cerraron al finalizar; se restableció el viewport del navegador.

## Validación e integridad del proyecto

`npm run validate`: **PASS**, con Node 24.21.0.

- **147/147 tests** correctos.
- Astro check: **0 errores, 0 warnings, 0 hints**.
- Build público: **58 páginas**.
- Integración del blog aislada y **8/8 builds negativos** correctos.
- Comprobaciones de HTML, metadata, rutas, anclas, recursos, schema, sitemap y robots correctas.
- `draft: true`, slug histórico único y fecha válida; `publishDate` continúa siendo provisional.
- El artículo no genera HTML público ni aparece en índice, LatestPosts, RSS, sitemap del blog o sitemap global. Su slug no aparece en ningún archivo de `dist`.
- **74/74 archivos públicos byte a byte idénticos** a la instantánea anterior a esta tarea.
- **325 archivos preexistentes intactos** por SHA-256. Solo se añaden el MDX y este documento. No se han modificado los otros artículos, el legacy, componentes, configuración, tests, dependencias ni redirecciones.

Evidencia temporal local: `tcl-precio-migration-c65_6npj`, bajo el directorio temporal del sistema. Contiene las instantáneas, la comparación editorial y los informes `temporary-render-analysis.json`, `temporary-render-summary.json` y `final-integrity.json`. El log de validación se conserva en `/tmp/tcl-precio-validate.log`. Las capturas se inspeccionaron en la conversación y no se añadieron a `public/`.

El artículo queda preparado como borrador. **No se publica ni se despliega.**
