# Artículo de otoño y publicación local — 13 de octubre de 2026

## Alcance

Se parte de `9a8ba6ee22ba868833de302868be7d7900f9287d`, con Git limpio. El build previo contiene 65 páginas y sus 81 archivos son byte a byte idénticos a la RC del 9 de octubre.

Se crea únicamente el octavo artículo, se incorpora su URL al contrato SEO y se documenta su integración. No se editan los siete artículos anteriores, layouts, componentes, CSS, scripts cliente, tracking, consentimiento, formulario, Apache ni dependencias. No hay assets nuevos. El empaquetado posterior al commit utiliza exclusivamente `npm run release:pack`; no incluye despliegue ni acceso a Raiola.

## Lectura previa y decisiones editoriales

Se han leído los siete artículos publicados y la arquitectura de la colección: frontmatter, categorías, reglas de publicación y fechas, ArticleLayout, TOC, relacionados, LatestPosts, índice, RSS, sitemaps y contrato de rutas. Los artículos existentes tienen aproximadamente 1.400–2.700 palabras y ninguno necesita una imagen para publicarse.

La nueva entrada usa la categoría existente `Consejos`. Su enfoque es preparar la salida de casa y revisar los cierres en un cambio de rutina. Halloween y Todos los Santos aportan contexto, sin atribuirles estadísticas de robos ni un riesgo estacional demostrado. No se fija una fecha anual de cambio de hora ni se incluyen productos, precios, plazos de llegada o promesas de seguridad absoluta.

Se distingue entre dejar una puerta encajada, echar la llave y el bloqueo automático cuando exista. También entre recuperar el acceso con una copia y dejar sin uso las llaves perdidas. La antigüedad no se presenta como motivo suficiente para cambiar toda la cerradura.

La revisión editorial final corrigió una explicación dirigida al proceso de redacción, «persona conocida» por «persona de confianza», una frase burocrática sobre el servicio de cambio y la formulación ambigua sobre las llaves anteriores. Las FAQ resumen condiciones prácticas, sin reproducir párrafos completos.

## Metadata e integración

- H1/title: **Halloween y Todos los Santos: cómo proteger tu casa este otoño**.
- seoTitle: **Halloween y Todos los Santos: seguridad en casa**.
- Description: **Qué revisar en puertas, bombines y accesos secundarios antes de salir en otoño, y cómo actuar si pierdes las llaves en Halloween o Todos los Santos.**
- Slug: `halloween-todos-los-santos-proteger-casa`.
- URL: `/blog/halloween-todos-los-santos-proteger-casa`.
- Canonical generado: `https://tucerrajerolocal.com/blog/halloween-todos-los-santos-proteger-casa`.
- `publishDate: 2026-10-13`; `draft: false`; `toc: true`; `related: true`.
- Sin `updatedDate`, imagen ni canonical manual.
- **1.471 palabras** renderizadas en `.article-prose`, incluidos headings y CTA; excluye H1, description, TOC duplicado, relacionados y navegación. Recuento de palabras Unicode con guiones/apóstrofos internos.
- Diez H2, cinco H3 de FAQ y quince destinos del TOC. Un H1, generado por el layout.
- Se reutilizan `EditorialCallout` y `EditorialCta`. Las FAQ son texto H3/párrafo, como en los artículos existentes; no se introduce FAQPage ni otro schema nuevo.
- ArticleLayout genera un bloque JSON-LD con `BlogPosting` y `BreadcrumbList`, siguiendo el sistema existente.

Se añade expresamente la URL a `scripts/data/published-routes.json`, manteniendo las 65 rutas previas y sin excepciones. La fecha y el commit de origen del inventario inicial se conservan como historia; esta ampliación queda fechada y documentada aquí. Las validaciones existentes comprueban presencia, indexabilidad y sitemap por ruta, no por un total de páginas.

## Enlaces editoriales

| Anchor | Destino |
| --- | --- |
| reparación de cerraduras | `/servicios/reparacion_de_cerraduras` |
| elegir un bombín de seguridad | `/blog/mejores-bombines` |
| apertura de puertas | `/servicios/apertura_de_puerta` |
| cambio de cerraduras y bombillos | `/servicios/cambio_de_cerradura` |
| Consultar tu caso | `/presupuesto/contacto` |

No existe una landing específica de «cerrajero urgente» en el proyecto. No se inventa esa ruta ni se fuerza un enlace local sin utilidad. Breadcrumb, vuelta al índice y relacionados proceden del layout existente.

## Comprobación de fuentes

Fuentes primarias consultadas el 13 de octubre de 2026. Son apoyo para la comprobación editorial; no se añaden enlaces visibles únicamente para acreditarlas.

- [Policía Nacional: Proteja su hogar](https://www.policia.es/miscelanea/participacion_ciudadana/triptico_proteja_su_hogar.pdf): recomendaciones sobre cierres, ausencias y divulgación de viajes. No se utilizan estadísticas.
- [Policía Municipal de Móstoles: consejos policiales](https://www.mostoles.es/policia-municipal/en/consejos-policiales): custodia de llaves, portal y accesos secundarios. No se trasladan al artículo las afirmaciones generales de criminalidad presentes en esa página.
- [TESA ASSA ABLOY: ficha ST6](https://www.tesa.es/es/products/cilindros/cilindros-de-seguridad/cilindro-st6): diferencia entre protecciones antibumping, antiganzúa y antitaladro. No se recomienda el modelo ni se generalizan sus prestaciones a otros productos.

Se ha contrastado asimismo el contenido técnico con las guías ya publicadas de bombines y seguridad del conjunto de puerta. La entrada nueva no reproduce sus catálogos, clasificaciones o explicaciones especializadas.

## Diferencias públicas comprobadas

- Una página nueva: 66 páginas, ocho artículos y 62 bloques JSON-LD.
- Sitemap global: 66 rutas; sitemap del blog: nueve entradas (índice y ocho artículos); RSS: ocho artículos.
- Índice del blog: nueva tarjeta en primera posición.
- LatestPosts: nuevo artículo, amaestramiento y cerraduras inteligentes, por el orden de fechas existente.
- Relacionados: el artículo sobre precios incorpora automáticamente «Sigue leyendo» con esta entrada; la nueva entrada enlaza como relacionado al artículo de precios. No se edita ninguno de los textos anteriores.
- Comparación con el build inicial: **81 → 82 archivos**, uno añadido, ninguno eliminado y seis modificados. Los cambios se limitan al HTML nuevo, home, índice, artículo de precios y los tres XML.
- **75 archivos preexistentes byte-idénticos**. Todos los JS, CSS, robots y `.htaccess` son idénticos; no hay bundles ni hashes nuevos.
- Metadata completa de las 65 páginas anteriores y sus 61 bloques JSON-LD idénticos, incluida su serialización. Las entradas anteriores de ambos sitemaps y RSS permanecen intactas.
- Comparación DOM: home idéntica fuera de LatestPosts; índice idéntico fuera del grid, con sus siete tarjetas anteriores intactas; artículo de precios idéntico salvo la sección automática de relacionados. No se han encontrado diferencias inesperadas.

## Validación

Ejecutados antes del commit, con Node **24.21.0**:

- `npm run build`: **PASS**, 66 páginas, cero errores, warnings o hints.
- `npm run validate`: **PASS**, 202/202 tests unitarios, 8/8 builds negativos editoriales, 2/2 regresiones SEO, integración aislada del blog y validación completa del artefacto.
- Apache/routing: **240/240**, incluidos redirects, 404, recursos y las 66 rutas públicas. Se añade una comprobación respecto a la baseline por la nueva página, sin modificar la suite ni sus expectativas.
- Navegador de la suite existente: **108/108**.
- Revisión adicional del artículo en Chrome real: **10/10 combinaciones** en 1440×900, 390×844, 320×568 y 1440×568. Banner visible y rechazado en los cuatro tamaños; también aceptado en los dos tamaños de escritorio.
- En escritorio, Tab y Shift+Tab recorren los quince enlaces del TOC sin ocultar el foco bajo el banner. Al aceptar/rechazar se recupera la altura normal. Las anclas y las cinco FAQ funcionan con los componentes existentes.
- H1 único, IDs únicos, cero overflow horizontal, **CLS 0**, cero errores de consola/JavaScript y cero recursos 404 en las diez combinaciones.
- Los cinco destinos editoriales se comprobaron mediante HTTP local: 200 sin redirect y canonical correcto.
- Inspección visual real de capturas de cabecera, párrafos/listas, FAQ y TOC en escritorio y móvil, sin defectos que requieran cambios.
- Las pruebas interceptan proveedores externos y sirven el build local. No se envían formularios ni se valida producción.

No ha sido necesario cambiar tests ni hardcodear totales: todas las comprobaciones de producción usan el inventario y el contenido real. La protección de la nueva ruta reutiliza el mismo contrato que bloquea retirada/draft, noindex y desaparición del sitemap.

Tras el único commit se ejecutará el empaquetador versionado, que obliga a repetir `validate`. Su resultado final, el commit, el SHA-256 y la verificación byte a byte se conservarán junto al artefacto en `releases/`, excluidos del código fuente y del propio paquete. Las evidencias de comparación y navegador se conservarán como informes de release, fuera del contenido desplegable.
