# Integración editorial del worktree blog-amaestramiento

Fecha de cierre: **05/10/2026**. Integración selectiva de archivos nuevos; no publicación.

## Origen y método

- Principal: `/Users/jordi/Documents/web_netlify/astro`.
- Origen: `/Users/jordi/.codex/worktrees/blog-amaestramiento/web_netlify/astro`.
- Se inspeccionaron `git status --short` y el inventario completo con archivos sin seguimiento de ambos árboles antes de copiar. Ambos contienen trabajo previo no confirmado contra HEAD; ese diff no equivale al trabajo editorial del agente.
- Los tres documentos de investigación del worktree identifican expresamente sus respectivos dos archivos nuevos. La base del worktree procede de una instantánea de la arquitectura del principal, según esos documentos.
- Se compararon archivos mediante SHA-256, excluyendo dependencias, salida generada, cachés y metadatos de Git. Resultado previo: **309 archivos comunes idénticos**, **0 archivos comunes diferentes**, **6 exclusivos del worktree** y **5 exclusivos del principal**.
- Cada destino se comprobó como inexistente antes de copiar. La escritura utilizó creación exclusiva (`xb`), que falla si ya existe el destino. Se comprobó después la igualdad byte a byte con el origen.
- No se ejecutaron merge, reset, checkout, restore, rebase, commits, eliminación del worktree ni operaciones de despliegue.

## Archivos encontrados y copiados

Los únicos seis archivos exclusivos del trabajo editorial son los siguientes. Se copiaron **todos ellos y ningún otro archivo del worktree**:

| Archivo relativo a `astro/` | Resultado |
| --- | --- |
| `src/content/blog/amaestramiento-de-llaves.mdx` | Nuevo en principal; copia exacta |
| `docs/blog-new-article-amaestramiento.md` | Nuevo en principal; copia exacta |
| `src/content/blog/cerraduras-inteligentes-guia.mdx` | Nuevo en principal; copia exacta |
| `docs/blog-new-article-smart-locks.md` | Nuevo en principal; copia exacta |
| `src/content/blog/puerta-blindada-acorazada-seguridad.mdx` | Nuevo en principal; copia exacta |
| `docs/blog-new-article-door-security.md` | Nuevo en principal; copia exacta |

El tercer trabajo es **«Puerta blindada o acorazada: qué determina realmente su seguridad»**, con slug `puerta-blindada-acorazada-seguridad`.

Los documentos copiados conservan sus declaraciones históricas sobre el trabajo entonces aislado. No se reescribieron para fingir que la integración formaba parte de aquellas tareas; este informe registra la integración posterior autorizada.

## Archivos deliberadamente ignorados

No se copió ninguno de los **309 archivos comunes**, aunque muchos aparezcan modificados o sin seguimiento frente a HEAD. Incluyen layouts, componentes, CSS, scripts, configuración, tests, package files, documentación técnica previa y el borrador de ejemplo. Todos eran idénticos entre árboles; **no se encontró ningún archivo compartido divergente que requiriera decisión del usuario**.

No se trasladaron `node_modules`, `dist`, `.astro` ni metadatos de Git. Las dependencias y la configuración del principal permanecieron como autoridad.

Los cinco archivos exclusivos del principal se conservaron sin cambios:

- `.env`.
- `.env.example`.
- `docs/blog-legacy-drafts-round1.md`.
- `src/content/blog/mejores-bombines.mdx`.
- `src/content/blog/mejores-cerrojos.mdx`.

No se publican valores de entorno en este informe. No se ha cambiado contenido editorial, fechas, related posts, enlaces cruzados ni metadata de ningún artículo.

## Los cinco borradores reales presentes

Se leyó el frontmatter de toda la colección con el parser YAML existente, se aplicó `readBlogFrontmatterDates` y se validaron conjuntamente los slugs con `validateBlogSlugs`.

| Archivo en `src/content/blog/` | Slug y ruta prevista | `draft` | `publishDate` | Fecha/slug |
| --- | --- | --- | --- | --- |
| `mejores-bombines.mdx` | `/blog/mejores-bombines` | `true` | `2026-10-04` | Válido, único |
| `mejores-cerrojos.mdx` | `/blog/mejores-cerrojos` | `true` | `2026-10-04` | Válido, único |
| `amaestramiento-de-llaves.mdx` | `/blog/amaestramiento-de-llaves` | `true` | `2026-10-04` | Válido, único |
| `cerraduras-inteligentes-guia.mdx` | `/blog/cerraduras-inteligentes-guia` | `true` | `2026-10-04` | Válido, único |
| `puerta-blindada-acorazada-seguridad.mdx` | `/blog/puerta-blindada-acorazada-seguridad` | `true` | `2026-10-04` | Válido, único |

Ninguno declara `updatedDate`. Se conservaron las fechas editoriales originales de los borradores, sin reinterpretarlas como publicación efectiva. La colección también conserva `borrador-de-ejemplo.md`, preexistente; no se cuenta como un sexto artículo real.

La comprobación adicional de colisión rechaza una segunda entrada con cualquiera de los cinco slugs, incluso manteniendo el original en borrador. `publishedPosts` devuelve cero artículos publicados.

Los nuevos MDX solo utilizan `EditorialCallout` o `EditorialComparison`, disponibles e idénticos en principal, y el alias editorial existente. Sus doce enlaces internos apuntan a seis destinos Astro existentes. No fue necesario adaptar arquitectura, imports ni contenido.

## Exclusión de las salidas públicas

Comprobación individual después del build:

| Slug | HTML individual | Índice | LatestPosts/home | RSS | Sitemap blog | Sitemap global |
| --- | --- | --- | --- | --- | --- | --- |
| `mejores-bombines` | Ausente | Ausente | Ausente | Ausente | Ausente | Ausente |
| `mejores-cerrojos` | Ausente | Ausente | Ausente | Ausente | Ausente | Ausente |
| `amaestramiento-de-llaves` | Ausente | Ausente | Ausente | Ausente | Ausente | Ausente |
| `cerraduras-inteligentes-guia` | Ausente | Ausente | Ausente | Ausente | Ausente | Ausente |
| `puerta-blindada-acorazada-seguridad` | Ausente | Ausente | Ausente | Ausente | Ausente | Ausente |

Además de comprobar las salidas concretas (`index.html`, `blog/indice.html`, `blog/rss.xml`, `blog/sitemap.xml` y `sitemap.xml`), se buscaron los cinco slugs en **todos los archivos de `dist`**: cero apariciones. Ninguno genera `dist/blog/<slug>.html`.

## Regresión y comparación del artefacto

Se ejecutó **`npm run validate` antes y después de la copia**, con Node **24.21.0**, sin cambiar dependencias ni suprimir advertencias. Las dos ejecuciones terminaron con código 0 y `VALIDACIÓN COMPLETA CORRECTA`.

| Comprobación | Antes | Después |
| --- | ---: | ---: |
| Suite completa | 147/147 PASS | 147/147 PASS |
| Builds negativos del blog | 8/8 correctos | 8/8 correctos |
| Páginas públicas | 58 | 58 |
| JSON-LD parseables | 53 | 53 |
| Archivos públicos | 74 | 74 |
| Astro check: errores / warnings / hints | 0 / 0 / 0 | 0 / 0 / 0 |
| Validación de HTML, rutas, anclas, assets, metadata, schema, sitemaps y robots | PASS | PASS |

Los ocho casos negativos siguen detectando fechas vacías/imposibles, H1 Markdown/HTML/MDX, IDs explícitos duplicados y colisiones entre headings Markdown y HTML. La integración de fixtures permanece aislada del contenido real.

Se conservó una copia completa de `dist` anterior y su manifiesto SHA-256 antes de integrar. Comparación final:

- **74/74 archivos idénticos byte a byte**.
- **0 archivos públicos modificados, añadidos o eliminados**.
- Misma lista de rutas, contenido, metadata, enlaces, CSS, JavaScript, RSS, sitemaps y robots.
- Los **53 bloques JSON-LD** se parsearon y compararon también estructuralmente: mismos datos, misma asociación a rutas.

No se ha realizado una nueva revisión editorial ni se han modificado decisiones de composición. No hay salida pública nueva que requiera cambios visuales; se conservan los artículos tal como llegaron del worktree.

## Integridad y evidencias

- Los **314 archivos preexistentes del principal** conservan sus hashes iniciales.
- Los **315 archivos inventariados del worktree** permanecen intactos. El worktree se conserva.
- Los seis archivos copiados son idénticos a sus respectivos originales.
- Además de esos seis archivos, solo se crea este informe: `docs/blog-worktree-integration.md`.

Evidencias locales de esta sesión (fuera de la salida pública):

`/var/folders/zq/glq29lc57v500j0p4h98s8bh0000gn/T/tcl-blog-worktree-integration-lcqj1pjh/`

Contiene los estados Git previos, inventarios de ambos árboles, comparación de fuentes, copia `dist-before`, manifiestos públicos antes/después, comparación de schemas, comprobaciones de los cinco borradores y logs de validación. Son artefactos temporales; los resultados quedan registrados en este documento.

**Conclusión:** principal contiene los cinco borradores reales solicitados, sin publicación, cambios editoriales, sobreescritura de archivos previos ni modificación del output público.
