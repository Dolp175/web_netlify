# Auditoría de referencia del blog

Auditoría de código en modo de consulta de `paginasamedida`. No se ha modificado ese proyecto ni migrado contenido de los artículos legacy de Tu Cerrajero Local.

## Arquitectura observada

El manifiesto de `paginasamedida` declara Astro `^5.12.0`, MDX `^4.3.3` y Tailwind 3. El proyecto actual declara Astro `^7.3.3`, MDX `^8.0.2`, Tailwind 4 y TypeScript estricto. La adaptación debe responder a estas versiones; no es una copia del sistema antiguo.

El blog de referencia contiene seis archivos MDX. Su colección utiliza la API anterior `type: 'content'`, en `src/content/config.ts`, y valida `title`, `description`, `summary`, `date`, `image`, `thumbnail`, `readingTime` y `tema` (cadena o lista). No incluye borradores ni fecha de actualización.

Los nombres de archivo son numéricos, pero el frontmatter **ya declara un `slug` explícito**. Es un campo reservado del sistema anterior: permite separar la URL pública del nombre del archivo aunque no aparezca en su schema. Por tanto, no sería correcto describir el blog antiguo como dependiente únicamente del nombre del archivo. Conviene conservar esta separación y validar expresamente las rutas del nuevo sistema.

`src/lib/posts.ts` consulta la colección, ordena por fecha descendente y ofrece un filtro por tema. El índice muestra seis artículos; la ruta de paginación calcula las páginas restantes manualmente. La ruta individual genera las URLs con `getStaticPaths()` y obtiene contenido y encabezados mediante `post.render()`.

`LatestPosts` reutiliza la ordenación y muestra tres publicaciones. Se integra directamente en la home antes del bloque de contacto. En escritorio presenta tres columnas; en móvil usa desplazamiento horizontal y scroll snap. No hay RSS, artículos relacionados ni archivos de categorías.

## Qué conservar

- Colección tipada, MDX en archivos y generación estática.
- Un helper compartido para ordenar artículos y alimentar índice y últimas publicaciones.
- URL pública independiente del nombre del archivo.
- Extracto editorial procedente de metadata, sin recortar arbitrariamente el cuerpo.
- Índice de contenido derivado de encabezados.
- Componentes Astro pequeños para enriquecer un artículo sin convertirlo en un constructor de páginas.
- Desplazamiento móvil nativo con CSS, sin una dependencia de carrusel.
- Semántica de figura y pie de imagen, carga diferida de imágenes secundarias y lectura de ancho contenido.

## Qué modernizar

- Utilizar el sistema de contenido soportado por Astro 7: configuración, loader y renderizado actuales, en lugar de trasladar `type: 'content'` y `post.render()`.
- Unificar el criterio de publicación para rutas, índice, LatestPosts, RSS y sitemap. La referencia consulta todos los artículos sin excluir borradores.
- Mantener un único extracto. `description` y `summary` se muestran en lugares distintos y obligan a mantener dos versiones similares.
- Validar ruta pública, fechas, categoría e imágenes; separar publicación de actualización y no inventar fechas.
- Usar imágenes con dimensiones conocidas y optimización de Astro. La referencia mantiene imagen y miniatura manualmente en `public`, usa el título como alt y no valida un texto alternativo propio. `BlogImage` tampoco fija dimensiones.
- Corregir el flujo de SEO social: la ruta de artículo genera `BlogPosting`, pero no pasa su imagen ni el tipo `article` al layout. Open Graph recibe la imagen global y el tipo `website` por defecto. `dateModified` siempre repite la fecha original.
- Evitar el `<main>` del artículo dentro del `<main>` del layout general.
- Compartir la presentación de artículos. LatestPosts duplica todos los artículos en el DOM para móvil y escritorio; el índice y la página 2 mantienen composiciones distintas mediante markup duplicado.
- Hacer opcional el TOC, etiquetar su navegación y utilizar clases CSS estáticas. La referencia duplica el índice por breakpoint y compone clases `ml-${depth - 2}` que Tailwind no puede descubrir de forma fiable.
- Distinguir los encabezados Markdown de los creados por componentes: estos últimos no incorporan automáticamente un ID ni necesariamente aparecen en los encabezados compilados. No prometer un índice completo sin resolverlo o documentarlo.
- Revisar las pruebas en lugar de copiarlas: `LatestPosts.test.ts` importa `@astrojs/test`, ausente del manifiesto, y espera tres elementos `article` aunque el componente renderiza seis.

La configuración antigua de Tailwind tampoco incluye `.mdx` en su glob de contenido, y `BlogCards` construye dinámicamente una variante `group-hover:`. Son detalles que pueden dejar estilos sin generar; no deben trasladarse al nuevo proyecto.

## Repertorio editorial evaluado

| Componente de referencia | Patrón aprovechable | Adaptación aconsejada |
| --- | --- | --- |
| `BlogCallout.astro` | Nota, consejo o advertencia con contenido en un slot | SVG y colores del sitio; eliminar `children?: any`, innecesario en Astro. |
| `BlogCards.astro` | Grupo compacto de explicaciones | Evitar grandes secciones anidadas, múltiples paletas y HTML sin escapar en cadenas; usar datos tipados o slots. |
| `BlogComparison.astro` | Comparación de dos listas | Etiquetas flexibles, jerarquía semántica y lectura vertical en móvil. |
| `BlogSteps.astro` | Secuencia de pasos | Lista ordenada real, sin numeración duplicada en títulos ni sombras innecesarias. |
| `BlogImage.astro` | Imagen con pie | Optimización, dimensiones y alt propio. |
| `BlogTOC.astro` | Navegación a encabezados | Opcional, accesible, sin duplicar DOM ni forzarlo en artículos cortos. |
| `BlogStat.astro` | Dato destacado | No trasladarlo por defecto: un callout suele bastar y no incentiva cifras sin respaldo. |
| `BlogHeader.astro` | Título, fecha e imagen principal | Imagen opcional, categoría e información real de actualización. |
| `BlogFooter.astro` | Regreso al índice | No imponer el bloque social de Facebook/Twitter; priorizar navegación editorial útil. |

## Qué no copiar

No copiar la estética morada, los degradados, las animaciones de tarjetas, los iconos emoji ni la ocultación de la scrollbar sin otra indicación de desplazamiento. Tampoco el sistema de tracking, consentimiento, Alpine, autor, dirección, schema del negocio o credenciales de `paginasamedida`.

No trasladar el contenido de sus artículos, sus estadísticas ni sus imágenes. La referencia es arquitectónica. No imponer paginación, taxonomías complejas, un CTA idéntico en todos los artículos ni componentes que no tengan un uso editorial concreto.

## Inventario del blog legacy de Tu Cerrajero Local

El índice histórico es `/blog/indice`, desde `blog/indice.html`, con canonical `https://tucerrajerolocal.com/blog/indice`. No requiere una segunda URL `/blog/`.

| Campo del índice | Valor legacy |
| --- | --- |
| `<title>` | `Índice del Blog` |
| Meta description | `Indice ` (incluye un espacio final) |
| Meta `name="title"` | `Articulos de interes\| Tu Cerrajero Local` |
| H1 | `Artículos de interés` |

La description es poco informativa y puede sustituirse con criterio. La meta `name="title"` no sustituye al `<title>`. El JSON-LD del índice es `ProfessionalService` con datos comerciales; no es un schema de artículos ni justifica reutilizar direcciones sin comprobar la fuente actual del negocio.

Hay **cinco artículos**, todos con canonical histórico igual al dominio `https://tucerrajerolocal.com` más la ruta pública de esta tabla, sin extensión ni barra final:

| Archivo legacy | URL pública | Title | Meta description |
| --- | --- | --- | --- |
| `blog/mejores-bombines-2024.html` | `/blog/mejores-bombines-2024` | `Las mejores cerraduras en 2024` | `Mejores bombines 2024` |
| `blog/mejores-cerrojos.html` | `/blog/mejores-cerrojos` | `Las mejores cerrojos en 2023` | `Mejores cerrojos 2023` |
| `blog/porque-cerrajero-madrid-es-caro.html` | `/blog/porque-cerrajero-madrid-es-caro` | `Precio Cerrajero Madrid` | `¿Por qué son caros los cerrajeros?` |
| `blog/mejores-marcas-cerraduras.html` | `/blog/mejores-marcas-cerraduras` | `Top 10 marcas cerraduras 2023` | `Mejores 10 marcas de cerraduras` |
| `blog/mejores-bombines.html` | `/blog/mejores-bombines` | `Las mejores cerraduras en 2023` | `Mejores bombines 2023` |

Se conservan aquí las erratas y referencias temporales para documentar el estado de origen, no como recomendación editorial. La arquitectura debe permitir utilizar exactamente estas rutas cuando cada artículo se revise. Cinco artículos no justifican por sí solos implementar paginación ahora.

**No se migra, actualiza, elimina ni redirige ninguno de estos artículos en esta fase.** Antes de decidir su tratamiento se revisarán Search Console, tráfico, backlinks, vigencia técnica, intención de búsqueda y calidad del contenido. Las fechas, imágenes y posibles fotografías o imágenes IA antiguas requieren una decisión por artículo; no se heredan automáticamente.

## Archivos de referencia inspeccionados

Rutas relativas a `/Users/jordi/Documents/paginasamedida`:

- `package.json`, `astro.config.mjs`, `tsconfig.json`, `tailwind.config.js`.
- `src/content/config.ts`, `src/lib/posts.ts`.
- `src/content/blog/250803.mdx`, `250805.mdx`, `250808.mdx`, `250817.mdx`, `250825.mdx`, `250909.mdx` (frontmatter, slugs e integración de componentes; lectura completa de los ejemplos `250803` y `250909`).
- `src/pages/blog/index.astro`, `src/pages/blog/page/[page].astro`, `src/pages/blog/[slug].astro`.
- `src/layouts/Layout.astro`, `src/components/Head.astro`, `src/styles/global.css`.
- `src/components/LatestPosts.astro`, `src/components/LatestPosts.test.ts` y su integración en `src/pages/index.astro`.
- `src/components/BlogHeader.astro`, `BlogFooter.astro`, `BlogTOC.astro`, `BlogCallout.astro`, `BlogCards.astro`, `BlogComparison.astro`, `BlogSteps.astro`, `BlogStat.astro`, `BlogImage.astro`.

El inventario legacy se comprobó en `web_netlify/blog/indice.html` y en los cinco archivos de artículos enumerados arriba. La auditoría no ha ejecutado instalaciones, builds ni escrituras dentro del proyecto de referencia.
