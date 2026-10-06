# Publicación local de los siete artículos para el release

Fecha de ejecución: **2026-10-05**. Estado: **PR02 resuelto en el código y en el build local**. Esta operación no incluye despliegue a Raiola, commit, tag ni generación de un paquete de release distinto.

## 1. Artículos incluidos y alcance

Se publican exactamente los siete artículos reales autorizados. En todos, `draft: false`, `publishDate: 2026-10-05` y ausencia de `updatedDate`.

| Origen | Archivo en `src/content/blog/` | URL canónica final |
| --- | --- | --- |
| Legacy reescrito | `mejores-bombines.mdx` | `https://tucerrajerolocal.com/blog/mejores-bombines` |
| Legacy reescrito | `mejores-cerrojos.mdx` | `https://tucerrajerolocal.com/blog/mejores-cerrojos` |
| Legacy reescrito | `mejores-marcas-cerraduras.mdx` | `https://tucerrajerolocal.com/blog/mejores-marcas-cerraduras` |
| Legacy reescrito | `porque-cerrajero-madrid-es-caro.mdx` | `https://tucerrajerolocal.com/blog/porque-cerrajero-madrid-es-caro` |
| Nuevo | `amaestramiento-de-llaves.mdx` | `https://tucerrajerolocal.com/blog/amaestramiento-de-llaves` |
| Nuevo | `cerraduras-inteligentes-guia.mdx` | `https://tucerrajerolocal.com/blog/cerraduras-inteligentes-guia` |
| Nuevo | `puerta-blindada-acorazada-seguridad.mdx` | `https://tucerrajerolocal.com/blog/puerta-blindada-acorazada-seguridad` |

Estas son las URLs que emitirá el artefacto al desplegarse; no se afirma que esta tarea haya actualizado la web remota.

`borrador-de-ejemplo.md` continúa siendo un borrador. Los fixtures permanecen aislados del contenido real. No se crea un artículo ni HTML para `mejores-bombines-2024`.

Se leyeron las reglas del proyecto, checklist pre-release, arquitectura/despliegue del blog, auditoría y correcciones editoriales, redirects, dossiers, siete MDX, `.htaccess` y auditoría Raiola. Se guardó el artefacto público previo y un manifiesto de hashes de las fuentes antes de editar. Se respetaron los cambios preexistentes del working tree.

## 2. Fecha editorial

Los siete artículos usan **5 de octubre de 2026**. El HTML muestra esa fecha; `BlogPosting.datePublished` la serializa como `2026-10-05T00:00:00.000Z` y RSS utiliza la misma fecha en su formato correspondiente.

Es la fecha editorial autorizada para las versiones actuales de esta migración. No se escalonaron fechas para seleccionar artículos en home. No se añadió `updatedDate` ni se emite `dateModified` inventado.

## 3. Tratamiento de los cuatro legacy

La fecha histórica de primera publicación de las cuatro URLs legacy se desconoce. **2026-10-05 corresponde a la publicación editorial de la versión revisada**, no reconstruye aquella cronología. No se dedujeron fechas de menciones a 2023/2024 ni se presentó una fecha de actualización sin evidencia.

Se mantiene la arquitectura existente de autor y publisher como organización. No se añadió autor personal. El contrato técnico de fechas permite la fecha autorizada y todos los metadatos derivados son consistentes; no fue necesario cambiar el schema ni sus reglas.

## 4. Enlaces L01–L08

Solo se añadieron los ocho enlaces contextuales aprobados. Los cambios de frase se limitan a integrarlos de forma natural; no se añadieron enlaces por simetría ni bloques «lee también».

| ID | Origen y ubicación | Anchor aplicado | Destino |
| --- | --- | --- | --- |
| L01 | Pilar, «Cómo leer la clasificación de un bombín», tras la explicación de EN 1303 | elegir un bombín de seguridad | `/blog/mejores-bombines` |
| L02 | Bombines, «Cómo leer normas y certificados sin confundirlos», distinción cilindro/EN 1627 | seguridad y certificación del conjunto de puerta | `/blog/puerta-blindada-acorazada-seguridad` |
| L03 | Pilar, escenario «Puerta certificada moderna que se quiere modificar» | si compensa añadir un cerrojo | `/blog/mejores-cerrojos` |
| L04 | Cerrojos, «La instalación empieza por la puerta y el marco» | alcance de la certificación de la puerta | `/blog/puerta-blindada-acorazada-seguridad` |
| L05 | Pilar, «Resistencia física y control de quién entra», diferencia entre copias y permisos | organizar permisos con un amaestramiento | `/blog/amaestramiento-de-llaves` |
| L06 | Pilar, mismo bloque, alternativas electrónicas | lo que conviene comprobar antes de instalar una cerradura inteligente | `/blog/cerraduras-inteligentes-guia` |
| L07 | Amaestramiento, «Cuándo valorar el control de accesos electrónico» | permisos temporales, horarios o cambios frecuentes de usuarios | `/blog/cerraduras-inteligentes-guia` |
| L08 | Inteligentes, introducción, distinción entre gestión de acceso y resistencia | qué determina la seguridad física de la puerta | `/blog/puerta-blindada-acorazada-seguridad` |

Los ocho destinos son artículos publicados, resuelven directamente y usan rutas internas sin `.html` ni slash final. Los enlaces comerciales anteriores permanecen intactos. No se cambiaron modelos, marcas, normas, titles, seoTitles, descriptions, categorías, componentes MDX, CTAs ni jerarquía H2/H3.

## 5. Índice del blog y orden

`/blog/indice` muestra **7 tarjetas**. Títulos, extractos, fechas y enlaces coinciden con el frontmatter. No aparecen el ejemplo, fixtures, previews ni la URL consolidada de 2024.

El orden existente es fecha descendente y, en empate, slug mediante `localeCompare`. Al compartir fecha, el resultado determinista es:

1. `amaestramiento-de-llaves`
2. `cerraduras-inteligentes-guia`
3. `mejores-bombines`
4. `mejores-cerrojos`
5. `mejores-marcas-cerraduras`
6. `porque-cerrajero-madrid-es-caro`
7. `puerta-blindada-acorazada-seguridad`

No se modificó el algoritmo ni se introdujo una selección editorial adicional.

## 6. LatestPosts

La home incorpora automáticamente el componente existente con **3 artículos**, en este orden:

1. Amaestramiento de llaves.
2. Cerraduras inteligentes.
3. Mejores bombines.

Se verificó el mismo `outerHTML` del listado entre escritorio y móvil. A 1440 px se muestra una cuadrícula de tres columnas; a 390 y 320 px, el mismo listado permite desplazamiento horizontal con snap. Se probó desplazamiento real y navegación con flecha del teclado, sin overflow horizontal del documento.

No se modificaron la home, el componente, CSS ni JavaScript para activar este comportamiento.

## 7. Artículos relacionados

Se conserva el algoritmo: publicados de la misma categoría, excluir el actual, orden estable, máximo dos. Resultado real:

| Artículo | Relacionados, en orden |
| --- | --- |
| Amaestramiento de llaves | Ninguno: única publicación de Accesos y comunidades |
| Cerraduras inteligentes | Mejores bombines; Mejores cerrojos |
| Mejores bombines | Cerraduras inteligentes; Mejores cerrojos |
| Mejores cerrojos | Cerraduras inteligentes; Mejores bombines |
| Mejores marcas de cerraduras | Cerraduras inteligentes; Mejores bombines |
| Por qué un cerrajero puede resultar caro | Ninguno: única publicación de Consejos |
| Pilar de seguridad de puertas | Cerraduras inteligentes; Mejores bombines |

Las cinco publicaciones restantes pertenecen a Cerraduras. No se alteraron categorías ni se forzaron relacionados para llenar espacio.

## 8. RSS

`/blog/rss.xml` contiene **7 items**, en el orden del índice. Se comprobaron título, URL, descripción y fecha de cada item frente al contenido fuente. Los datos del canal anterior permanecen intactos. No contiene drafts ni `mejores-bombines-2024`.

## 9. Sitemap del blog

`/blog/sitemap.xml` contiene **8 URLs**: `/blog/indice` y las siete URLs canónicas de la tabla inicial. La entrada anterior del índice permanece idéntica. Se excluyen borradores, previews, fixtures y la URL de 2024.

## 10. Sitemap global

`/sitemap.xml` pasa de **58 a 65 URLs**. Las 58 entradas anteriores permanecen idénticas y se añaden únicamente los siete artículos. `robots.txt` no cambia y sigue apuntando al sitemap global.

## 11. Redirect de bombines 2024

Con `dist/blog/mejores-bombines.html` presente, la condición de destino del redirect existente queda satisfecha. Apache real confirma:

| Solicitud | Respuesta | Destino final |
| --- | --- | --- |
| `/blog/mejores-bombines-2024` | 301, un solo salto | `/blog/mejores-bombines`, 200 |
| `/blog/mejores-bombines-2024.html` | 301, un solo salto | `/blog/mejores-bombines`, 200 |
| `/blog/mejores-bombines-2024/` | 301, un solo salto | `/blog/mejores-bombines`, 200 |
| `/blog/mejores-bombines.html` | 301 genérico, un solo salto | `/blog/mejores-bombines`, 200 |

El destino absoluto emitido es `https://tucerrajerolocal.com/blog/mejores-bombines`. No se modificó ninguna regla.

## 12. Pruebas Apache y enlaces

- `npm run test:routing-apache`: **239/239 PASS** sobre el build publicado.
- Matriz ampliada en una copia temporal del runner: **248/248 PASS**. Incluye las siete URLs limpias y sus variantes `.html` y slash, además del redirect 2024, HTTP/HTTPS y www/no-www del contrato existente.
- URLs limpias: 200 directo. Variantes `.html` y slash: 301 único a la URL limpia, seguido de 200. Sin loops ni cadenas innecesarias.
- 65 páginas y 15 recursos comprobados por el runner.
- El rastreo estático de todo el build valida rutas, anclas y recursos, incluidos los enlaces comerciales y L01–L08.
- `dist/.htaccess` es copia byte-idéntica de `public/.htaccess`; ambos mantienen SHA-256 `87f7124c3385bdd459237357e187cdc35fd3cbbdbe6b560964859b51ea5e5290`.

La ampliación de casos no se incorporó a scripts/tests del proyecto: fue una comprobación adicional temporal de esta publicación. Los servidores de prueba se cerraron. Estas pruebas son locales y no sustituyen las comprobaciones del hosting real tras un despliegue autorizado.

## 13. Revisión visual del build real

Se sirvió `dist` mediante un preview temporal en el puerto 4352 y se utilizó el navegador integrado real, capturas, árbol accesible, mediciones DOM de solo lectura, teclado y desplazamiento. Se restauró el viewport y se cerraron el tab y el servidor temporal al terminar.

| Página | 1440 × 900 | 390 × 844 | 320 × 568 | Resultado |
| --- | --- | --- | --- | --- |
| Home, LatestPosts | Visual + geometría | Visual + geometría | Visual + geometría | 3 tarjetas; grid/scroll adaptados; mismo DOM |
| Índice | Visual + geometría | Visual + geometría | Visual + geometría | 7 tarjetas, jerarquía y enlaces correctos |
| Amaestramiento | Geometría | Geometría + L07/TOC visual | Geometría | Sin overflow ni anclas rotas |
| Inteligentes | Geometría | Geometría + L08 visual | Geometría | Introducción y enlace legibles |
| Bombines | Geometría | Geometría + L02/callout visual | Geometría | Enlace y componente editorial correctos |
| Cerrojos | Geometría | Geometría | Geometría + L04/CTA/relacionados/footer visual | Sin recortes en el bloque revisado |
| Marcas | Geometría | Geometría | Geometría | Sin overflow ni IDs/anclas incorrectos |
| Precio | Geometría | Geometría | Geometría | Sin overflow ni IDs/anclas incorrectos |
| Pilar | Geometría + L05/L06/TOC visual | Geometría | Geometría + L01/L03/tabla visual | Tabla desplazable dentro de su ancho; documento estable |

**27 combinaciones página/viewport**, incluidas 21 de artículos: ninguna con overflow horizontal del documento. El ancho útil medido fue 1425/375/305 px, respectivamente, por la scrollbar vertical del navegador. Cada artículo e índice mantuvo un H1, IDs únicos y anclas existentes.

Se revisaron visualmente los ocho enlaces nuevos en su contexto. Se comprobó navegación por teclado desde L06 a su destino y un salto del TOC de amaestramiento. En el pilar a 320 px, la tabla tiene 273 px disponibles y 577 px de contenido, con scroll interno funcional hasta la última columna; el documento sigue en 305 px. Esto es el comportamiento responsive previsto, no desbordamiento global.

Se revisaron el TOC de escritorio, los callouts, CTA editorial, relacionados y transición al footer. No se detectó una regresión visual causada por la publicación; no se rediseñaron componentes. Esta revisión dirigida no se presenta como una nueva auditoría exhaustiva de todas las páginas ni como conformidad WCAG global.

## 14. Validación y SEO de los artículos

| Comprobación | Resultado |
| --- | --- |
| `npm run validate` | **PASS**, salida 0 |
| Suite completa | **160/160 tests**, sin fallos ni omitidos |
| Astro check | **210 archivos; 0 errores, 0 warnings, 0 hints** |
| Build público | **65 páginas**, **82 archivos** |
| Integración del blog | PASS, fixtures aislados del contenido real |
| Builds negativos | **8/8** rechazados por su causa prevista |
| JSON-LD | **61 bloques válidos**: 54 anteriores + 7 de artículos |
| HTML, metadata, rutas, anclas, assets, sitemap y robots | PASS |
| Contrato estructural y copia de `.htaccess` | PASS |
| Apache real | **239/239**; matriz ampliada **248/248** |

Los siete artículos tienen canonical exacto, title/description conservados, Open Graph/Twitter coherentes, `BlogPosting`, `BreadcrumbList`, fecha de publicación correcta, autor/publisher existentes y ausencia de `noindex`. No se inventó un autor ni se alteró F16.

TOC y headings: 20 entradas en amaestramiento, 21 en inteligentes, 10 en bombines, 11 en cerrojos, 13 en marcas, 11 en precio y 21 en el pilar. Todos los IDs son únicos y los destinos del TOC existen. Los ocho negativos mantienen la cobertura de fechas vacías/imposibles, H1 adicional en Markdown/HTML/MDX y colisiones de IDs.

## 15. Comparación del artefacto y archivos modificados

Baseline conservada antes de editar: **58 páginas y 75 archivos públicos**. Resultado: **65 páginas y 82 archivos**.

| Diferencia | Resultado |
| --- | --- |
| Añadidos | 7 HTML de artículos, exactamente los autorizados |
| Eliminados | 0 |
| Archivos anteriores byte-idénticos | **70/75** |
| Archivos anteriores modificados | **5**: `index.html`, `blog/indice.html`, `blog/rss.xml`, `blog/sitemap.xml`, `sitemap.xml` |
| Diferencias inesperadas | **0** |

Pruebas de equivalencia realizadas:

- Retirar únicamente el bloque LatestPosts nuevo devuelve la home anterior byte a byte.
- Sustituir únicamente el grid de siete tarjetas por el estado vacío devuelve el índice anterior byte a byte.
- Los **58 `<head>` anteriores** permanecen byte-idénticos.
- Los **54 JSON-LD previos** son idénticos; los 7 nuevos corresponden al blog.
- Los **56 HTML ajenos a home/índice** permanecen byte-idénticos, incluidos servicios, distritos, municipios, contacto y legales.
- Los **10 archivos JS/CSS** son byte-idénticos. No hay cambios de tracking, consentimiento, configuración de rutas conocidas ni hashes de bundles.
- RSS y ambos sitemaps mantienen sus cabeceras y nodos previos: únicamente incorporan los artículos.
- `.htaccess`, `robots.txt`, logo y restantes assets permanecen intactos.

Cambios de fuentes atribuibles a esta tarea: los siete MDX de la tabla inicial; este documento nuevo; nota fechada añadida a `docs/pre-release-checklist.md`. La comparación de los MDX confirma que el frontmatter solo cambia `draft` y la fecha donde aún era provisional; el cuerpo solo cambia para L01–L08. Encabezados, imports y CTAs no cambian. No se editaron componentes, scripts, tests, dependencias, landings, legales, tracking ni infraestructura.

Evidencia temporal de la ejecución:

- Baseline y manifiestos: directorio señalado por `/tmp/tcl-blog-release-current.txt`, en esta ejecución `/var/folders/zq/glq29lc57v500j0p4h98s8bh0000gn/T/tcl-blog-release-n_l2tnfy`.
- En ese directorio: `sources-before.json`, `dist-before.json`, copia `dist-before/`, originales `articles/`, `contract-audit.json`, `artifact-comparison.json`, `artifact-equivalence-proof.json` y cinco diffs del output.
- Validación: `/tmp/tcl-blog-release-validate.log`.
- Apache: `/tmp/tcl-blog-publish-routing.log` y `/tmp/tcl-blog-publish-routing-expanded.log`; matrices en los temporales `tcl-routing-apache-uOsEdy/run-fs658f` y `tcl-routing-apache-MeGAls/run-IxpBuc` bajo el mismo directorio temporal del sistema.

Este informe conserva los resultados aunque se eliminen los temporales. **PR02 queda cerrado para preparar el release candidate; los restantes pendientes del checklist conservan su estado. No se desplegó ni se hizo commit/tag.**
