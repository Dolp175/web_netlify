# Blog: arquitectura y guía de publicación

Esta fase construye el sistema del blog. **No migra, actualiza, elimina ni redirige los cinco artículos legacy.** La comparación con el proyecto de referencia y el inventario histórico están en [blog-reference-audit.md](./blog-reference-audit.md).

## Decisiones principales

Se conserva de `paginasamedida` la separación entre contenido, consulta y presentación: colección tipada, MDX, orden cronológico compartido, slugs editoriales y componentes para enriquecer la lectura. Se sustituyen su API antigua de colecciones, las tarjetas duplicadas para móvil/escritorio, las miniaturas manuales y la metadata social desconectada del artículo. No se copian su estética, tracking, estadísticas, autor ni direcciones.

El proyecto usa Astro 7.3.3, `@astrojs/mdx` 8 y `@astrojs/rss` 4, TypeScript estricto, Tailwind 4 y generación estática. El mínimo declarado del proyecto es Node 22.19; la validación completa y la integración del blog requieren Node 24 o posterior. La ronda técnica se ha ejecutado con Node 24.21.0, sin modificar dependencias. No es necesario un framework de cliente ni un CMS.

La colección utiliza `defineCollection` y `render` de `astro:content`, `glob` de `astro/loaders` y Zod de `astro/zod`. Es el flujo actual de colecciones de build, no la compatibilidad anterior de `type: 'content'`/`post.render()`. [Documentación oficial de colecciones](https://docs.astro.build/en/guides/content-collections/).

## Estructura y flujo de datos

```text
src/content.config.ts                 Schema y loader de blog
src/content/blog/                     Artículos .md o .mdx y recursos locales
src/lib/blogRules.ts                  Publicación, rutas, fechas y validación
src/lib/blog.ts                       Consultas tipadas y relacionados
src/pages/blog/indice.astro           Índice histórico
src/pages/blog/[...slug].astro        Artículos estáticos
src/pages/blog/rss.xml.ts             Feed de publicados
src/pages/blog/sitemap.xml.ts         Sitemap parcial del blog
src/layouts/ArticleLayout.astro       Lectura y SEO del artículo
src/styles/article.css               Tipografía del cuerpo
src/components/blog/PostCard.astro    Presentación común de una publicación
src/components/blog/LatestPosts.astro Últimos artículos
src/components/blog/ArticleToc.astro  Índice de encabezados
src/components/blog/editorial/       Cinco componentes optativos para MDX
tests/fixtures/blog/                 Demostración MDX e imagen fuera de la colección
```

La fuente única son los archivos de la colección. `getPublishedPosts()` sirve al índice, LatestPosts, RSS, sitemap y relacionados. No hay listas manuales de artículos en la home ni en otros archivos.

`getRoutablePosts()` proporciona las rutas individuales: en producción solo devuelve publicaciones válidas; en desarrollo también permite visitar borradores. `render(post)` entrega el cuerpo MDX y sus encabezados al layout.

## Schema

| Campo | Requisito y comportamiento |
| --- | --- |
| `title` | Obligatorio y no vacío. H1 y título editorial. |
| `description` | Obligatoria y no vacía. Meta description, introducción y extracto de las tarjetas. |
| `slug` | Obligatorio y explícito. Determina `/blog/{slug}`. |
| `seoTitle` | Opcional. `<title>` exacto cuando sea necesario conservar metadata histórica; por defecto se añade la marca a `title`. |
| `publishDate` | Fecha obligatoria. Orden y condición de publicación. |
| `updatedDate` | Opcional; no puede preceder a la publicación. No se inventa ni se actualiza automáticamente. |
| `image` | Imagen local opcional, validada mediante `image()` de Astro. |
| `imageAlt` | Obligatorio y no vacío cuando hay imagen principal. |
| `category` | Una de `Cerraduras`, `Consejos`, `Accesos y comunidades`. |
| `draft` | Por defecto `true`. Publicar exige indicar `false` expresamente. |
| `toc` | Por defecto `false`. Activa el índice si hay más de un H2/H3. |
| `related` | Por defecto `true`. Permite mostrar hasta dos artículos publicados de la misma categoría. |

No se añade un campo `summary` duplicado, tiempo de lectura manual, autores ficticios ni tags. Las tres categorías sirven para orientar al lector y filtrar contenido; no generan archivos de categorías.

Ejemplo de frontmatter para **un borrador**, no para publicar una demostración:

```yaml
---
title: 'Título editorial pendiente de revisión'
description: 'Descripción propia del artículo que se está preparando.'
slug: titulo-editorial-pendiente
publishDate: 2026-10-01
category: Consejos
draft: true
toc: true
related: true
---
```

Si se utiliza una imagen principal, añadir `image: ./assets/imagen.webp` e `imageAlt` descriptivo. No es necesario introducir una imagen para rellenar un hueco.

## URL histórica y publicación

El archivo puede cambiar de nombre sin cambiar su `slug`. Por ejemplo, `mejores-bombines.mdx` declara `slug: mejores-bombines` y conserva `/blog/mejores-bombines`, sin extensión ni barra final.

**Decisión editorial del 05/10/2026:** la variante histórica `mejores-bombines-2024` no tendrá artículo propio: sus tres variantes de URL se consolidarán mediante 301 en `/blog/mejores-bombines`. Sustituye el ejemplo anterior que contemplaba conservarla. El fragmento Apache, el inventario de las cinco URLs y las condiciones de activación pendientes de F02 están en [blog-legacy-redirects.md](./blog-legacy-redirects.md). No se publica ningún borrador por esta decisión.

El schema admite letras minúsculas ASCII, números, guiones y guiones bajos, con grupos no vacíos. Rechaza rutas completas, segmentos adicionales, espacios, extensiones y los nombres reservados `indice`, `page`, `rss` y `sitemap`. Dos archivos no pueden compartir slug, aunque uno sea borrador. El inventario actualizado distingue las cuatro URLs conservadas de la quinta, retirada mediante el redirect aprobado; las auditorías iniciales se conservan como historia.

Un artículo es publicable cuando `draft` es `false` y su fecha de publicación no es futura. Se ordena de más reciente a más antiguo y, si las fechas coinciden, por slug. La validación de slugs se aplica antes de filtrar, también a los borradores.

**La publicación es estática:** cambiar un archivo o alcanzar una fecha programada no modifica por sí solo el sitio desplegado. Hace falta reconstruir y publicar el resultado por el flujo de despliegue que se apruebe posteriormente. No se han creado automatizaciones ni infraestructura para hacerlo.

Las fechas visibles se formatean en español y UTC para evitar cambios de día según el entorno de build. Para fechas editoriales sin hora, utilizar `YYYY-MM-DD`. Si se incluye hora, usar ISO con segundos y zona explícita (`2026-10-01T10:00:00Z` o un desplazamiento como `+02:00`). El loader valida el calendario en el YAML original antes de su conversión: valores vacíos, numéricos o imposibles hacen fallar la carga. Si no hay actualización, omitir `updatedDate`; no dejar `updatedDate:` vacío.

### Flujo para un artículo nuevo

1. Crear un `.md` o `.mdx` dentro de `src/content/blog/`, en la subcarpeta que tenga sentido para organizar sus recursos.
2. Completar frontmatter válido con un slug único y **`draft: true`**; escribir el contenido y añadir componentes editoriales únicamente si aportan valor.
3. Revisar el borrador con `npm run dev`: redacción, datos, enlaces, SEO, imágenes y lectura en escritorio/móvil. No añadir un H1 al cuerpo.
4. Tras aprobarlo, cambiar a **`draft: false`** y confirmar la fecha real de publicación. Una fecha futura seguirá excluida hasta un build posterior a esa fecha.
5. Ejecutar `npm run validate` y desplegar mediante el procedimiento autorizado para el sitio.

No hay que editar la home, el índice, RSS, sitemap parcial, relacionados ni listas de publicaciones: todos consultan la misma colección. El alias descrito más abajo también evita ajustar imports de componentes al mover el artículo. No se ha creado un agente de contenido ni una automatización de publicación.

## Borradores y demostración local

Con `npm run dev`, un borrador se puede visitar en su ruta `/blog/{slug}`. Muestra una advertencia editorial y `noindex, nofollow`; no incorpora BlogPosting ni relacionados. No aparece en índice, LatestPosts, RSS ni sitemap, tampoco durante desarrollo.

`src/content/blog/borrador-de-ejemplo.md` es un borrador mínimo sin imágenes ni imports. Su ruta local es `/blog/borrador-de-ejemplo`; conserva siempre `draft: true`. Permite comprobar la previsualización y evita una colección vacía antes del primer artículo real. Su página **no se genera** en el build de producción.

La demostración completa está en `tests/fixtures/blog/editorial-preview.mdx`, con su imagen en `tests/fixtures/blog/preview-assets/diagram.png`. Incluye listas, tabla y los cinco componentes, pero queda **fuera de la colección de producción**. El runner de integración copia estos recursos únicamente al proyecto temporal. Esta separación también evita que Astro emita imágenes o recursos de la demostración al procesar un MDX excluido de las rutas públicas.

No se debe convertir el borrador mínimo en un artículo publicado para probar tarjetas. La previsualización de desarrollo no es un espacio privado para secretos: no almacenar datos sensibles en un borrador del repositorio ni exponer el servidor de desarrollo como un servicio público.

## Índice, LatestPosts y home

La URL única del índice sigue siendo `/blog/indice`. No se crea `/blog/` como duplicado. Muestra tarjetas editoriales en una, dos o tres columnas según el ancho, con imagen si existe, título, categoría, fecha y description. Toda la tarjeta enlaza al artículo.

Como aún no hay publicaciones reales, el índice muestra un estado vacío breve con enlaces útiles a contacto y servicios. No aparecen tarjetas vacías ni artículos legacy incorporados automáticamente.

`LatestPosts` obtiene por defecto los tres publicados más recientes. Su API es pequeña:

```astro
<LatestPosts />
<LatestPosts limit={2} title="Sobre cerraduras" category="Cerraduras" id="articulos-cerraduras" />
```

El `id` debe ser único si hay varias instancias en una página. Sin artículos coincidentes, el componente no renderiza sección ni espacio reservado visible. Utiliza **una sola copia del DOM**: grid en escritorio, lista desplazable horizontalmente con scroll snap en móvil, indicación de uso y foco para teclado. El desplazamiento queda contenido en la lista.

La home incorpora el componente en el lugar previsto: **Zonas → Artículos de interés → FAQ**. No cambia el resto de su composición. La sección aparecerá automáticamente al publicar el primer artículo tras reconstruir el sitio.

## Layout y SEO

`ArticleLayout` conserva header y footer del sitio mediante `ServiceLayout`, con un único `<main>`. Presenta breadcrumbs, un H1, categoría, descripción, fechas reales e imagen principal opcional. El cuerpo tiene un ancho máximo de lectura de 740 px, estilos de H2/H3, listas, enlaces, citas, tablas, imágenes y código. Las tablas y bloques de código amplios se desplazan dentro de su contenedor.

El canonical se calcula desde el dominio de producción configurado y el slug público. `seoTitle` permite conservar un title legacy exacto sin duplicar la marca. Se generan Open Graph de tipo `article`, Twitter, fechas e imagen social cuando hay imagen; no se reutiliza una imagen global ajena al artículo.

Los artículos publicados incluyen `BlogPosting` y `BreadcrumbList`. La autoría y edición se atribuyen a la organización Tu Cerrajero Local, sin inventar personas, credenciales ni cargos. `dateModified` solo existe si se ha declarado `updatedDate`. El schema omite la imagen cuando no existe.

Los relacionados son una selección simple: hasta dos publicados de la misma categoría, por fecha, excluyendo el artículo actual. No hay recomendaciones complejas ni selección editorial manual; `related: false` desactiva el bloque.

## TOC y encabezados

Con `toc: true`, el índice se genera de los H2 y H3 entregados por `render(post)`. Es un único `<nav>` con `<details>/<summary>`, utilizable en móvil y fijo dentro de su columna en escritorio. No aparece con cero o un encabezado relevante.

Escribir los títulos de sección como Markdown (`##` y `###`). Los componentes editoriales utilizan rótulos internos y no crean encabezados artificiales que queden fuera del índice. No añadir otro H1 dentro del cuerpo.

Las anclas generadas son reproducibles mientras se mantengan los títulos y su contexto. **Cambiar el texto de un encabezado puede cambiar su ID**, especialmente si hay títulos repetidos. Revisar entonces los enlaces a ese fragmento; no asumir estabilidad independiente del texto ni mantener un TOC manual paralelo.

Desde la ronda técnica del 04/10/2026, los IDs del cuerpo llevan el prefijo `articulo-`, coordinado con el TOC y las referencias internas del cuerpo (enlaces, ARIA y SVG). Por ejemplo, `## Contenido` genera `articulo-contenido` y no colisiona con el `main`. En el Markdown puede mantenerse `[Contenido](#contenido)`; el layout adapta el enlace. Enlaces desde otra página deben usar el ID final. Se rechaza cualquier H1 o ID duplicado en el cuerpo renderizado, incluido HTML explícito o emitido por componentes MDX. El build comprueba también el documento completo, con header, footer y otros bloques compartidos. No hay artículos reales publicados cuyas anclas anteriores deban migrarse.

## Imágenes y MDX

MDX permite importar componentes Astro y recursos locales sin añadir un framework de cliente. Utilizarlo cuando haya destacados, comparativas o CTA; un artículo sencillo también puede ser Markdown. [Integración oficial de MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/).

**Convención estable:** importar los cinco componentes desde `@blog-editorial/Nombre.astro`. `tsconfig.json` declara una sola correspondencia, que Astro utiliza también al resolver MDX y TypeScript:

```json
"compilerOptions": {
  "paths": {
    "@blog-editorial/*": ["./src/components/blog/editorial/*"]
  }
}
```

No necesita `baseUrl`, otro plugin ni una copia del alias en Vite. El mismo import funciona en un artículo en la raíz de la colección o en subcarpetas, así como en `.astro` y `.ts`. [Aliases de Astro](https://docs.astro.build/en/guides/imports/#aliases).

La imagen principal utiliza metadata local, dimensiones conocidas y `<Picture>`. Se generan tamaños apropiados, AVIF/WebP cuando el formato lo permite y una imagen social mediante `getImage()`. La principal carga de forma prioritaria; las tarjetas y figuras del cuerpo utilizan carga diferida. SVG/GIF conservan su formato. No hay un directorio de miniaturas manuales. [Gestión de imágenes de Astro](https://docs.astro.build/en/guides/images/).

Para una figura dentro de MDX:

```mdx
import EditorialImage from '@blog-editorial/EditorialImage.astro';
import ilustracion from './assets/ilustracion.webp';

<EditorialImage
  src={ilustracion}
  alt="Descripción concreta de lo que muestra la imagen."
  caption="Pie opcional con contexto útil."
/>
```

Los imports de componentes no cambian según la carpeta del artículo. Las imágenes propias siguen usando rutas relativas al `.mdx`, tanto en `image` del frontmatter como en sus imports; moverlas junto al artículo conserva esa relación. El `alt` vacío se rechaza. No migrar automáticamente fotografías o imágenes IA antiguas; su pertinencia se revisará junto con cada artículo.

## Librería editorial: cinco componentes

Todos están en `src/components/blog/editorial/`. Son herramientas optativas, no una plantilla que obligue a utilizarlas en cada artículo.

| Componente | API | Uso |
| --- | --- | --- |
| `EditorialCallout` | `tone?: 'info' \| 'tip' \| 'caution'`, `title?`, contenido en slot | Aclaración breve o advertencia con SVG. |
| `EditorialSteps` | `title?`, `items: { title, description }[]` | Secuencia semántica `<ol>`; los títulos no deben incluir números. |
| `EditorialComparison` | `title?`, `columns: { title, items: string[] }[]` (mínimo dos) | Contrastar alternativas sin imponer “ventajas/desventajas”. |
| `EditorialImage` | `src: ImageMetadata`, `alt`, `caption?` | Figura optimizada con pie opcional. |
| `EditorialCta` | `title`, `description`, `href`, `label` | CTA contextual con ruta interna, elegido expresamente por el editor. |

Ejemplos mínimos:

```mdx
import EditorialCallout from '@blog-editorial/EditorialCallout.astro';
import EditorialSteps from '@blog-editorial/EditorialSteps.astro';
import EditorialComparison from '@blog-editorial/EditorialComparison.astro';
import EditorialCta from '@blog-editorial/EditorialCta.astro';

<EditorialCallout tone="info" title="Una aclaración">
  Texto propio del artículo, con **énfasis** o enlaces si aportan valor.
</EditorialCallout>

<EditorialSteps items={[
  { title: 'Primer paso', description: 'Explicación breve y concreta.' },
  { title: 'Segundo paso', description: 'Continuación de la secuencia.' },
]} />

<EditorialComparison columns={[
  { title: 'Alternativa A', items: ['Un aspecto que comparar.'] },
  { title: 'Alternativa B', items: ['El aspecto correspondiente.'] },
]} />

<EditorialCta
  title="¿Necesitas consultar tu caso?"
  description="Puedes plantearnos tu consulta sobre la cerradura."
  href="/presupuesto/contacto"
  label="Consultar presupuesto"
/>
```

`EditorialCta` comprueba que el destino sea una ruta interna que comience por una sola barra. Puede enlazar a contacto o a cualquiera de los servicios existentes cuando tenga sentido editorial. **El layout no inserta un CTA comercial común en todos los artículos.** Las comparativas y pasos escapan su texto; no requieren cadenas de HTML arbitrario.

## RSS, sitemap y paginación

`/blog/rss.xml` utiliza `@astrojs/rss`, comparte la consulta de publicaciones y contiene título, description, fecha, categoría y enlace, sin duplicar el cuerpo completo. Hay enlaces de descubrimiento RSS en el índice y los artículos. Se incorpora por su coste pequeño y porque no requiere un servicio externo. [Receta oficial de RSS](https://docs.astro.build/en/recipes/rss/).

`/blog/sitemap.xml` es **un sitemap parcial**, no el sitemap global del sitio. Incluye el índice y los artículos publicados; para cada artículo utiliza `updatedDate` o, en su defecto, `publishDate` como `lastmod`. Excluye borradores y fechas futuras.

Las URLs son absolutas bajo `https://tucerrajerolocal.com`, sin extensión ni barra final. El XML declara el namespace de sitemaps; el índice no inventa un `lastmod`. La prueba de integración analiza XML real y comprueba fechas con y sin `updatedDate`, URLs y exclusiones, además del RSS.

El sitemap raíz legacy y `robots.txt` permanecen intactos. **La integración global y el registro en Search Console siguen pendientes**, según la [checklist de despliegue y SEO del blog](./blog-deployment-seo.md). No se han enviado sitemaps, añadido redirects ni cambiado infraestructura o robots.

No se implementa paginación: solo hay cinco artículos legacy pendientes de revisión. Si el volumen crece, se podrá paginar la consulta ya ordenada y reutilizar `PostCard`, conservando `/blog/indice` como primera página; no hay que anticipar ahora páginas vacías de archivo.

## Compatibilidad y validación

`integrations/content-directive-compat.mjs` aplica una corrección localizada para Astro 7.3.3: su wrapper de contenido genera la directiva inerte `use astro:head-inject`, que Rolldown advierte al empaquetar. El plugin solo actúa en build, sobre módulos con `astroPropagatedAssets`, el wrapper esperado y la directiva al principio. Sustituye únicamente esa cadena por espacios, conservando posiciones, imports, metadata y propagación de estilos.

No modifica `node_modules`, no desactiva la propagación y **no oculta advertencias del bundler**: no instala filtros `onwarn`/`onLog`. El código instalado utiliza la query y `__astroPropagation` para ese comportamiento, no la cadena. [Emisor en el código oficial de Astro](https://github.com/withastro/astro/blob/main/packages/astro/src/content/vite-plugin-content-assets.ts).

**Deuda técnica temporal, necesaria en Astro 7.3.3.** En el refinado técnico se reprodujo, con Node 24.21.0 y `@astrojs/mdx` 8.0.2, este aviso al construir una copia aislada con MDX publicado y sin el plugin:

```text
[WARN] [vite] [MODULE_LEVEL_DIRECTIVE] The semantics of the module level directive "use astro:head-inject" in "src/content/blog/directive-recheck.mdx?astroPropagatedAssets" may not be preserved when bundling.
```

Con el ajuste activo desaparece ese aviso; los CSS e imágenes referenciados son idénticos por hash. Un segundo plugin de prueba que emite `this.warn('BLOG_UNRELATED_WARNING_PROBE')` conserva su aviso visible con la compatibilidad activa. Ambos experimentos se realizaron únicamente en un directorio temporal, sin actualizar dependencias ni introducir el plugin de prueba en el proyecto.

### Revisión y retirada después de actualizar Astro

1. Tras una actualización autorizada, ejecutar primero el comando de validación habitual indicado abajo.
2. Ejecutar `node scripts/test-blog-build.mjs --without-content-directive-compat`. Solo retira el import y el uso del plugin en **la copia temporal**, mantiene los fixtures MDX publicados y aplica las mismas comprobaciones de warnings, imágenes, CSS, metadata y sitemap. El log se guarda en `build-test.log` dentro del directorio temporal indicado.
3. En Astro 7.3.3 esa segunda ejecución **debe fallar por el warning conocido**; no es un comando de validación ordinaria. Un build normal sin artículos MDX publicados no basta para decidir la retirada.
4. Eliminar el workaround únicamente cuando esa ejecución termine sin errores, warnings ni hints y supere las comprobaciones de recursos y propagación de estilos. Retirar entonces el módulo, su import/uso en `astro.config.mjs`, `tests/contentDirectiveCompat.test.mjs` y la opción de revalidación ya innecesaria del runner. Actualizar estos comandos y la documentación.
5. Volver a ejecutar build, pruebas de reglas e integración con la configuración definitiva sin plugin. No sustituirlo por un filtro general de advertencias.

Desde `/astro`, con Node 24 para ejecutar también la prueba de integración:

```sh
npm run validate
```

La puerta de calidad ejecuta todas las pruebas unitarias, `astro check` y build, validación del HTML público y la integración aislada del blog. Rechaza errores y advertencias del build. Las pruebas unitarias cubren filtros de publicación, orden, categorías, calendario y YAML, rutas reservadas, slugs independientes del archivo, H1/IDs, colisiones y alcance del ajuste de compatibilidad. Véase [validación reproducible](./validation.md).

`test-blog-build.mjs` realiza una prueba de integración en un proyecto temporal aislado. Excluye completamente la colección real y utiliza tres publicaciones, un borrador y una publicación futura propios. Por tanto, los futuros artículos reales no alteran las expectativas de los fixtures; el build principal valida el contenido real por separado. Importa los cinco componentes mediante el alias desde MDX a tres profundidades de carpeta. Dos módulos auxiliares generados solo en ese directorio verifican también imports desde Astro y TypeScript con props tipadas; no añaden componentes a la librería editorial. Valida XML de RSS/sitemap con el parser que ya utiliza `@astrojs/rss`, sin instalar otra dependencia. Ocho builds negativos comprueban fechas inválidas, H1 en Markdown/HTML/MDX e IDs duplicados y deben fallar por la causa concreta esperada.

Comprueba el resultado construido sin convertir el borrador persistente en una página pública ni publicar contenido de prueba en el build normal. La prueba falla ante warnings o hints y verifica por hash que no haya modificado los archivos originales. Las comprobaciones visuales del índice, layout, LatestPosts, desplazamiento móvil, teclado, imágenes y home siguen siendo necesarias cuando se cambie su presentación; un build correcto no las sustituye.

## Antes de migrar el primer artículo

- Decidir si se conserva, actualiza o retira tras revisar Search Console, tráfico, backlinks y vigencia; no decidir por la antigüedad del año en el título.
- Confirmar URL histórica, metadata que convenga mantener, intención de búsqueda y enlaces útiles.
- Revisar datos técnicos y comerciales sin inventar prestaciones, precios, garantías o credenciales.
- Establecer fecha original y actualización real, categoría e imágenes pertinentes con sus textos alternativos.
- Elegir únicamente los componentes y CTA que ayuden a ese artículo.
- Mantener `draft: true` hasta completar la revisión editorial, SEO y responsive. Publicar mediante cambio explícito y nuevo build, dentro del flujo de despliegue que se autorice.

La arquitectura queda preparada para esa revisión artículo por artículo; esta fase no inicia la migración editorial.

## Resultado de la validación de la arquitectura inicial

- `npm run build` con Node 24: 55 páginas HTML, más RSS y sitemap del blog; cero errores, advertencias y hints.
- 12 pruebas unitarias del blog/compatibilidad y 8 de regresión del formulario de contacto: todas superadas, sin envíos reales.
- Build de integración aislado con tres publicaciones de prueba y una futura: orden, relacionados, slugs, metadata, schema, imágenes AVIF/WebP, anclas, CSS y exclusiones correctos. Los fixtures y sus imágenes no aparecen en el build normal.
- Índice y artículo revisados en escritorio y móvil; LatestPosts comprobado entre Zonas y FAQ, con tres tarjetas reales en un solo DOM. Desplazamiento horizontal nativo, navegación por teclado, foco y TOC verificados en el navegador. No se ha probado en un dispositivo táctil físico.
- Enlaces nuevos y anclas comprobados. Los tres enlaces legales compartidos siguen apuntando a rutas legacy existentes, todavía fuera de Astro; esta tarea no los migra.
- Solo se han modificado cuatro archivos preexistentes: configuración, manifiesto y lockfile, y la inserción de LatestPosts en la home. El resto son archivos nuevos del blog y sus pruebas/documentación. Las otras 53 páginas mantienen su HTML de contenido y metadata; pueden cambiar las huellas de archivos CSS generados al recompilar Tailwind.
- El build final contiene únicamente `/blog/indice`, `/blog/rss.xml` y `/blog/sitemap.xml` dentro del blog. No hay artículos reales publicados todavía, por lo que LatestPosts no deja un bloque vacío en la home.

## Resultado del refinado técnico final

- `npm run build`: 55 páginas, 0 errores, 0 warnings y 0 hints. Los 55 HTML resultantes, incluida la home y el índice del blog, son idénticos por SHA-256 a los anteriores al refinado.
- Las 15 pruebas de reglas y compatibilidad pasan. Cubren también coincidencias falsas en la URL del wrapper, BOM/CRLF, otras directivas y ausencia de filtros de diagnósticos.
- La integración aislada pasa con alias en MDX, Astro y TypeScript, tres profundidades de carpeta, XML válido, fechas `lastmod` con actualización y sin ella, exclusión de borradores/futuras, relacionados, imágenes y CSS.
- El modo de revalidación sin compatibilidad reproduce el warning conocido y falla como se espera en Astro 7.3.3. El ajuste continúa siendo necesario; no se ha ampliado ni modificado su lógica.
- El build normal sigue sin artículos de prueba, y el sitemap parcial contiene solo el índice hasta que haya publicaciones reales. No se han cambiado dependencias, páginas, componentes visuales, legacy, robots, sitemap raíz ni infraestructura. La integración global queda pendiente en la checklist de despliegue.
