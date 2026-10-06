# Migración editorial: mejores marcas de cerraduras

Fecha de preparación: **05/10/2026**. Estado: **borrador, sin publicación ni despliegue**.

## Origen y estrategia SEO

- Legacy leído completo: `web_netlify/blog/mejores-marcas-cerraduras.html`.
- URL histórica y futura ruta Astro: **`/blog/mejores-marcas-cerraduras`**, sin extensión ni barra final.
- Canonical histórico conservado por la arquitectura: `https://tucerrajerolocal.com/blog/mejores-marcas-cerraduras`.
- Archivo nuevo: `src/content/blog/mejores-marcas-cerraduras.mdx`.
- Fuente editorial: texto aprobado adjunto a la petición. No se reconstruye el artículo a partir del copy antiguo.

El legacy tenía title «Top 10 marcas cerraduras 2023», description «Mejores 10 marcas de cerraduras», H1 «Las 10 marcas de cerraduras más seguras 2023», un H2 de listado y diez H3 de fabricantes. Su JSON-LD era `ProfessionalService` con dirección antigua, no un schema editorial. Incluía una imagen de candado con laureles y abundante historia corporativa, superlativos y afirmaciones generales de seguridad. No se traslada ninguno de esos recursos, claims, scripts, estilos o schemas.

Los enlaces legacy conducían a inicio, contacto, teléfono, WhatsApp y cookies; no había un mapa editorial de enlaces entre artículos que fuese necesario conservar. La nueva pieza mantiene contacto contextual y utiliza servicios vigentes cuando el texto los justifica. No se crea ningún redirect ni se toca el archivo legacy.

Se conserva la intención «mejores marcas de cerraduras», explicando en la introducción que no existe una clasificación de seguridad del primero al décimo y que la marca no determina por sí sola las prestaciones de la puerta.

### Frontmatter

| Campo | Valor |
| --- | --- |
| title | Mejores marcas de cerraduras: 10 fabricantes que merece la pena conocer |
| seoTitle | Mejores marcas de cerraduras: 10 opciones a comparar |
| description | Comparamos 10 marcas de cerraduras y cilindros con presencia actual en España, sus puntos fuertes y qué comprobar antes de elegir. |
| slug | mejores-marcas-cerraduras |
| category | Cerraduras |
| draft | true |
| publishDate | 2026-10-05, **provisional**, pendiente de confirmar al publicar |
| toc | true |

No se declara `updatedDate`, imagen, autor nuevo ni schema manual. `ArticleLayout` sigue siendo el responsable del H1, canonical y metadata. No se añade un año al title o al slug. Los cinco borradores anteriores no se modifican.

## Estructura y presentación

1. Introducción y callout «La marca es solo el punto de partida».
2. Qué mirar además de la marca: piezas y diferencia entre clasificaciones.
3. Diez fabricantes, en el orden del texto recibido: **TESA ASSA ABLOY, Lince, FAC Seguridad, CISA, dormakaba, Mul-T-Lock, DOM-MCM, ABUS, Yale y Fichet**.
4. «¿Cuál es la mejor marca de cerraduras?»: comparativa orientativa por necesidad y checklist de siete comprobaciones.
5. CVL y EVVA como alternativas fuera de la selección, sin ampliar el listado a doce marcas clasificadas.
6. Un solo CTA editorial final hacia contacto.

Los trece H2 Markdown alimentan el TOC. No se numeran las marcas ni se convierten en diez tarjetas. Se introducen listas breves donde el texto ya enumera usos o gamas (TESA, DOM-MCM y ABUS), un destacado de la condición de instalación en FAC y énfasis en el conjunto completo de Fichet. La variación sirve para escanear decisiones distintas, sin imponer un componente a cada fabricante.

### Componentes inspeccionados y elegidos

Se revisaron los cinco componentes de `src/components/blog/editorial`, `ArticleLayout`, los estilos del artículo y la documentación actual del blog.

- **EditorialCallout:** tres usos con información ya presente: idea inicial, soporte del segundo cierre y checklist final.
- **EditorialComparison:** cuatro grupos orientativos —cilindros/sistemas mecánicos, cerraduras/cerrojos, control inteligente y puerta completa—, extraídos del párrafo de síntesis original. El componente los distribuye en dos columnas en escritorio y una en móvil. No son categorías excluyentes ni puntuaciones.
- **EditorialCta:** una invitación discreta final a consultar opciones y presupuesto previo sin compromiso.
- **EditorialSteps:** inspeccionado y descartado; las siete comprobaciones no son un proceso de instalación y no necesitan descripciones nuevas para rellenar pasos.
- **EditorialImage:** inspeccionado y descartado; no hay imagen necesaria ni se reutilizan laureles, logos o imágenes generadas.

No se crean componentes, estilos ni dependencias. El repertorio actual resuelve la presentación; por ello no fue necesario volver a inspeccionar `paginasamedida`. Se consultó `blog-reference-audit.md`, sin modificar el proyecto de referencia.

## Ajustes menores sobre el texto recibido

- Adaptación a frontmatter, encabezados y Markdown/MDX, sin H1 adicional en el cuerpo.
- El segundo párrafo original pasa al callout inicial, sin ampliación técnica.
- Los tres usos de TESA y las distinciones de gamas DOM-MCM/ABUS pasan a listas.
- La condición sobre soporte, marco y cerradura principal se destaca dentro de FAC.
- El resumen por tipos de necesidad se convierte en comparativa; las siete comprobaciones finales se presentan como checklist. No se añaden modelos ni prestaciones.
- Se retiran las frases que hablaban del proceso de revisión del artículo antiguo en DOM-MCM, ABUS y Fichet. Se conserva la información útil dirigida al lector, incluida la diferencia entre fabricante y distribuidor.
- «Por eso la incluiría…» en Yale se convierte en una transición sin primera persona singular; mantiene la diferencia de enfoque con FAC y Lince.
- Se omite la invitación a leer la guía de puertas: ese destino continúa en draft y el enlazado entre artículos no está autorizado todavía.
- Se eliminan los rótulos de fuentes sueltos del pegado, como «Spain Store View», «DE - dormakaba Switzerland» o «Currículum Vitae Laboral». El adjunto no contenía sus URLs; se recuperaron enlaces oficiales comprobados y se integraron en términos existentes.
- Se añade únicamente el CTA comercial final autorizado. No se añaden precios, experiencias, estadísticas, certificaciones nuevas ni garantías.

El contraste con fuentes oficiales no detectó un problema factual importante que obligase a sustituir el texto aprobado. Se mantuvieron dos cautelas relevantes: Mul-T-Lock no atribuye la misma categoría de protección a todas sus plataformas; las certificaciones Fichet se describen **según configuración**, sin concretar estrellas de cerradura que la propia ficha Spheris HiS presenta de forma inconsistente. No se extrapolan prestaciones de variantes concretas a toda una marca.

## Fuentes y enlaces externos

Los enlaces se integran en nombres de productos o documentación, no en bibliografías repetidas al final de cada marca. Todos son oficiales y carecen de parámetros de tracking.

| Fabricante | Enlace conservado en el MDX y utilidad |
| --- | --- |
| TESA | [TK100](https://www.tesa.es/es/products/cilindros/cilindros-de-alta-seguridad/cilindro-tk100): tarjeta, protecciones y amaestramiento. |
| Lince | [Escudos](https://www.lince.com/es/protectores-y-escudos-antivandalicos): comprobar SQDO, Hoplon y Scutum. |
| FAC | [Cerraduras](https://fac-seguridad.es/cerraduras/): consultar las familias del catálogo. |
| CISA | [Comparativa oficial de cilindros](https://cisa.com/en/how-to-choose-the-right-cylinder/): sistemas, niveles y duplicación. |
| dormakaba | [expert plus](https://www.dormakaba.com/es-es/oferta/productos/sistemas-de-cilindros-mecanicos/sistemas-de-llave-reversible/expert-plus--ka_197993): configuraciones y opciones. |
| Mul-T-Lock | [Plataformas](https://www.mul-t-lock.com/global/en/products/key-platforms): referencias MTL y organización de llaves. |
| DOM-MCM | [Declaración de prestaciones oficial, PDF](https://dam.dom-security.com/api/wedia/dam/variation/c314izwf8w5dteprixso4rp3me/original): referencia institucional concreta documentada conforme a EN 12209. No acredita todo el catálogo. |
| ABUS | [Magtec](https://www.abus.com/es/Seguridad-comercial/Seguridad-de-puertas/Cilindros-de-puertas-y-sistemas-de-llaves/Sistemas-de-cierre/Magtec) y [cerraduras inteligentes](https://www.abus.com/es/Consumidores/Seguridad-de-puertas/Cerraduras-de-puertas-inteligentes): dos familias diferentes, sin confundir escala comercial con norma. |
| Yale | [Linus L2 España](https://yalehome.es/es/linus-smart-lock-l2/): conectividad y compatibilidad condicionada. |
| Fichet | [Puertas de piso](https://www.fichet-pointfort.com/es/es/products/puerta-acorazada/puerta-de-piso): consultar las gamas citadas y sus configuraciones. |
| CVL | [Catálogo oficial](https://www.cvl.es/): oferta actual de la alternativa mencionada. |
| EVVA | [Cartera oficial](https://www.evva.com/int-en/): sistemas mecánicos y electrónicos. |

Como contraste adicional, sin añadir más enlaces al artículo, se revisaron la gama de alta seguridad de TESA, la fabricación de Lince, la gama española de CISA, la ficha Spheris HiS de Fichet y las categorías de control de accesos de CVL/EVVA. La revisión confirma documentación del fabricante; no constituye ensayo propio ni una evaluación comparativa independiente de prestaciones.

### Enlaces internos

Cuatro destinos existentes:

- `/servicios/amaestramiento_de_bombillos`, en el uso para comunidades de TESA.
- `/servicios/cambio_de_cerradura`, en reposición o renovación de DOM-MCM.
- `/servicios/cerraduras_inteligentes`, en gestión de accesos de Yale.
- `/presupuesto/contacto`, único CTA final.

No se añade reparación por completar una lista ni ningún enlace a otros artículos en borrador.

## Recuento y revisión visual

**1.681 palabras** en el cuerpo renderizado `.article-prose`. Método: texto visible separado por límites de bloque y espacios; incluye H2, listas, comparativa, destacados y CTA, pero excluye H1, entradilla del layout, TOC, navegación y footer. No se ha ampliado el artículo para alcanzar una longitud objetivo.

Se construyó una copia temporal aislada, sin archivos privados de variables de entorno. Únicamente en esa copia el nuevo artículo tuvo `draft: false` para inspeccionar su HTML estático completo. Se obtuvieron **59 páginas temporales**; el proyecto principal mantuvo `draft: true` durante toda la tarea. Los otros borradores no se habilitaron ni siquiera en la copia.

Revisión en navegador real integrado, con capturas de viewport y medición del DOM:

| Viewport | Ancho útil / desplazable del documento | Bloques editoriales | Resultado |
| --- | --- | --- | --- |
| 1440 × 900 | 1.425 / 1.425 px | 740 px; comparativa 2 × 2 | Lectura e índice lateral correctos; listas, destacados y separación entre marcas revisados. |
| 390 × 844 | 375 / 375 px | 343 px; comparativa en una columna | Índice plegable probado, texto y enlaces ajustados al ancho. |
| 320 × 568 | 305 / 305 px | 273 px; comparativa en una columna | H1, listas, checklist y CTA contenidos y legibles; sin scroll horizontal de página. |

El navegador reserva 15 px para la barra vertical; por eso el ancho útil difiere del viewport solicitado. Ningún bloque editorial supera su contenedor. No hay tablas o imágenes que requieran desplazamiento adicional. Se verificaron las 13 anclas y se navegaron varios destinos del TOC, además de abrir/cerrar su desplegable móvil. El CTA final llevó correctamente a `/presupuesto/contacto`; no se envió ningún formulario.

Las diez marcas conservan encabezados reconocibles, pero no diez módulos idénticos: listas, destacado de FAC, prosa y énfasis del conjunto completo varían según el material. La síntesis por necesidad y el checklist cierran la lectura sin otro ranking. No hizo falta cambiar estilos o componentes compartidos.

La comprobación se hizo con viewport de navegador, no en dispositivos físicos; no se presenta como auditoría WCAG completa. Se restauró el viewport y se cerró la pestaña temporal al terminar.

## Validación técnica y exclusión del build público

Ejecución nueva de **`npm run validate`: PASS**, con Node **24.21.0**.

| Comprobación | Resultado |
| --- | --- |
| Suite completa | **147/147 tests** |
| Integración aislada del blog | **PASS** |
| Builds negativos esperados | **8/8** |
| Astro check y build | **0 errores, 0 warnings, 0 hints** |
| Build público principal | **58 páginas** |
| Comparación del artefacto público | **74/74 archivos byte a byte idénticos** |
| HTML público del nuevo artículo | **No se genera** |
| Índice, LatestPosts, RSS, sitemap del blog y global | **No incluyen el borrador** |
| Slug | **Único** en la colección, histórico y sin cambios |
| Estado principal | **draft: true** |

Comprobaciones específicas del HTML temporal:

- Un H1 y un main; 13 H2, de los cuales diez son las marcas seleccionadas.
- TOC 13/13 con IDs existentes y sin colisiones en el documento.
- Title, description, canonical y categoría coinciden con lo solicitado.
- Fecha válida; sin `updatedDate` inventado.
- Tres callouts, una comparativa, un CTA y siete puntos reales de lista en el checklist.
- Ninguna imagen en cuerpo, documento, metadata social o schema del artículo.
- 98 referencias internas del documento completo —incluidos navegación, anclas y footer— resuelven contra el artefacto temporal. Las cuatro salidas comerciales del cuerpo/CTA están incluidas en esa comprobación.
- No hay enlaces a los otros artículos draft ni parámetros `utm_*`.

La búsqueda del slug en todos los archivos del build público devuelve cero coincidencias. La identidad byte a byte del artefacto confirma que el nuevo MDX no altera home, índice, LatestPosts, feeds, sitemaps, estilos ni scripts públicos.

La instantánea inicial y la comparación de fuentes permiten comprobar que no se modifica ningún archivo preexistente. Se añaden únicamente el MDX y este documento; no se tocan dependencias, tests, componentes, landings, legacy ni otros artículos.

Evidencia local fuera del código público: `/var/folders/zq/glq29lc57v500j0p4h98s8bh0000gn/T/tcl-marcas-migration-jp50_f5t`, con hashes, texto recibido, transformaciones editoriales, comparación pública, build temporal y comprobaciones de HTML. Log de la validación principal: `/tmp/tcl-marcas-validate.log`.

Quedan pendientes únicamente decisiones de publicación: fecha definitiva y futura convivencia con legacy/enlazado entre artículos. No se publica ni se despliega nada en esta tarea.
