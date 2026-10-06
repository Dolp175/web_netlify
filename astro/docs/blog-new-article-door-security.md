# Artículo pilar: seguridad del conjunto de puerta

## Alcance y estado

Trabajo realizado el 4 de octubre de 2026 en el worktree aislado `blog-amaestramiento`, dentro de `astro`. Tercer artículo independiente. No se modifica el repositorio principal, los dos artículos anteriores, sus documentos, layouts, componentes, arquitectura, dependencias ni legacy. No hay publicación, merge, push ni despliegue. No se inicia un cuarto artículo.

Archivos nuevos de esta tarea:

- `src/content/blog/puerta-blindada-acorazada-seguridad.mdx`
- `docs/blog-new-article-door-security.md`

La instantánea inicial del worktree contiene trabajo previo de arquitectura que no forma parte de esta tarea. No atribuir todo el diff contra HEAD a este artículo ni integrarlo indiscriminadamente.

## Intención, slug y metadata

Guía informativa para interpretar seguridad física y documentación del conjunto antes de comprar componentes o cambiar una puerta. No es una comparativa de marcas ni una landing de instalación.

- Slug: `puerta-blindada-acorazada-seguridad`.
- Title: `Puerta blindada o acorazada: qué determina realmente su seguridad`.
- seoTitle: `Puerta blindada o acorazada: seguridad y certificaciones`.
- Description: `Qué aportan la puerta, la cerradura, el bombín y el escudo; cómo interpretar las clases RC y qué comprobar antes de invertir en seguridad.`
- Categoría: `Cerraduras`.
- publishDate: `2026-10-04`, fecha válida. No programa publicación porque `draft: true`.
- `draft: true`; `toc: true`.
- **2.771 palabras**: texto visible de `.article-prose`, incluidos H2/H3, tabla, callout y checklist. Excluye frontmatter, imports, título del layout, extracto, TOC repetido, navegación y footer. Conteo por palabras con letras Unicode y sus posibles números/guiones internos.

### Búsqueda e intención SEO

Consultas cualitativas: «puerta blindada acorazada seguridad RC3 bombin certificado diferencia», además de búsquedas por norma en AENOR, UNE, DIN y laboratorios. Los resultados mezclan comparación constructiva, decisión de compra y explicación de grados. No se ha usado una herramienta de volúmenes ni se afirma tráfico, dificultad o posición esperada.

Se elige el primer slug propuesto: reconoce la comparación familiar «blindada/acorazada» y la matiza con «seguridad». `seguridad-puerta-cerradura-bombin` resulta más enumerativo y menos reconocible. Ninguna necesidad arquitectónica obliga a otro. Sin año, sin localidad y sin prometer «la mejor».

Ejemplos de SERP observados solo para intención, no como autoridad técnica: [AcoraDoor](https://www.acoradoor.com/es/puerta-blindada-vs-acorazada), [Selectra](https://selectra.es/alarmas/medidas-seguridad/puerta-blindada-o-acorazada). No se trasladan sus recomendaciones, equivalencias comerciales o afirmaciones sobre seguros.

### Canibalización y relaciones futuras

Revisados inventario legacy y colección actual. La pieza se centra en conjunto, alcance documental y decisiones de mejora. No clasifica bombines o cerrojos, no enumera marcas ni compara modelos: mantiene diferenciación con `mejores-bombines`, `mejores-bombines-2024` y `mejores-cerrojos`. La relación con amaestramiento y electrónica ocupa un apartado breve y conceptual.

Los dos nuevos artículos relacionados siguen en borrador. La arquitectura solo ofrece sus rutas en desarrollo; por tanto no se insertan enlaces a ellos. Tras una publicación autorizada podrían enlazarse desde el apartado de control de accesos: `amaestramiento-de-llaves` y `cerraduras-inteligentes-guia`. También podría enlazarse la futura versión revisada de bombines para profundizar en componentes. No se anticipan rutas migradas ni redirects.

## Estructura H2/H3

- H2 Blindada y acorazada: qué describe cada nombre.
- H2 Las piezas que trabajan juntas.
  - H3 Hoja, marco, anclaje y pared.
  - H3 Cerradura, puntos de cierre, bombín y escudo.
- H2 Qué dicen las normas y qué no dicen.
  - H3 UNE-EN 1627 y las clases RC.
  - H3 Qué añade UNE 85160.
  - H3 Cómo leer la clasificación de un bombín.
  - H3 Cerraduras mecánicas y multipunto.
  - H3 Qué comprobar en escudos y herrajes.
- H2 Cómo comprobar una certificación sin ser especialista.
  - H3 Los datos que deberían coincidir.
- H2 Cómo leer el marketing de seguridad.
- H2 Qué mejorar según la puerta que ya tienes.
  - H3 Puerta razonablemente sólida con cilindro antiguo.
  - H3 Buen cilindro con protección exterior deficiente.
  - H3 Cerradura antigua, dañada o que funciona mal.
  - H3 Puerta estructuralmente débil.
  - H3 Puerta certificada moderna que se quiere modificar.
- H2 Resistencia física y control de quién entra.
- H2 Checklist antes de gastar dinero.

Se reutiliza únicamente `EditorialCallout`, además de tabla Markdown y listas semánticas. Sin imágenes, componentes nuevos ni CTA comercial destacado.

## Investigación normativa y fuentes

Consulta de metadatos, estado y resúmenes públicos a fecha 2026-10-04. Los textos íntegros de varias normas son de pago: **no se han comprado ni consultado completos**. No se presentan como leídas cláusulas inaccesibles. Se han contrastado catálogo de AENOR, información de otros organismos nacionales, documentos públicos de certificación y fabricantes. Los resúmenes de la tienda NSAI están servidos por la plataforma de distribución de estándares; se usan para alcance público, no como si fueran un nuevo dictamen del organismo.

| Referencia y nombre exacto | Estado encontrado / equivalencia | Fuente y afirmaciones sustentadas |
| --- | --- | --- |
| UNE-EN 1627:2021. Puertas peatonales, ventanas, fachadas ligeras, rejas y persianas. Resistencia a la efracción. Requisitos y clasificación. | En vigor. Edición 29/12/2021; versión corregida 02/02/2022. Idéntica a EN 1627:2021; sustituye 2011. | [AENOR](https://tienda.aenor.com/en/p/norma-une-en-1627-2021-n0067984) y [DIN Media](https://www.dinmedia.de/en/standard/une-en-1627/349816394): referencia vigente. [ift Rosenheim](https://www.ift-rosenheim.de/en/quo-vadis-burglar-resistance): revisión de clases/componentes y relevancia del montaje; [esquema QM 301](https://www.ift-rosenheim.de/qm-301): certificación basada en EN 1627. Sustentan el apartado RC y la distinción conjunto/componente. |
| UNE 85160:2025. Puertas y herrajes de seguridad. Requisitos mínimos relacionados con la protección y clase de resistencia. Criterios de selección, aplicación e instalación. | En vigor desde 30/07/2025. Anula UNE 85160:2017 y UNE 85160:2017/1M:2022. Norma española, no otra designación de EN 1627. | [AENOR](https://tienda.aenor.com/p/norma-une-85160-2025-n0074777); [BOE de normas aprobadas](https://www.boe.es/buscar/doc.php?id=BOE-A-2025-16587); [resumen NSAI](https://shop.standards.ie/en-ie/standards/une-85160-2025-26796_saig_une_une_3648675/). Sustentan nueva edición, alcance desde RC3, cierre, parámetros adicionales y recomendaciones de instalación/mantenimiento. |
| UNE-EN 1303:2016. Herrajes para la edificación. Cilindros para cerraduras. Requisitos y métodos de ensayo. | En vigor; edición 01/06/2016, confirmación 07/12/2020. Idéntica a EN 1303:2015. | [AENOR](https://tienda.aenor.com/p/norma-une-en-1303-2016-n0056682). Código de prestaciones y ejemplo real corroborados con documentación de cilindros indicada debajo. Sustenta que clasifica el componente, no una puerta. |
| UNE-EN 12209:2025. Herrajes para edificación. Cerraduras y cerraderos mecánicos. Requisitos y métodos de ensayo. | En vigor; 01/10/2025; idéntica a EN 12209:2024. AENOR muestra UNE-EN 12209:2017 como «Conjunta» en otras versiones vigentes. | [AENOR](https://tienda.aenor.com/p/norma-une-en-12209-2025-n0074978), [BOE](https://www.boe.es/buscar/doc.php?id=BOE-A-2025-22919), [resumen NSAI](https://shop.standards.ie/en-ie/standards/une-en-12209-2025-7643_saig_une_une_3736390/). Sustenta alcance de cerraduras mecánicas, prestaciones y exclusión de multipunto. No inferimos una fecha final de coexistencia. |
| UNE-EN 15685:2025. Herrajes para edificación. Requisitos y métodos de ensayo. Cerraduras multipunto, resbalones y cerraderos. Características y métodos de ensayo. | En vigor; 01/10/2025; idéntica a EN 15685:2024. | [AENOR](https://tienda.aenor.com/p/norma-une-en-15685-2025-n0074983); [DIN Media, adopción de EN 15685:2024](https://www.dinmedia.de/en/standard/din-en-15685/386117572). Sustenta referencia específica para multipunto. |
| UNE-EN 1906:2015. Herrajes para la edificación. Manillas y pomos de puertas. Requisitos y métodos de ensayo. | En vigor; 01/04/2015; confirmación 01/01/2018. Idéntica a EN 1906:2012. | [AENOR](https://tienda.aenor.com/web/tienda/p/norma-une-en-1906-2015-n0054675); [extracto público de EN 1906:2012, adopción SIST](https://cdn.standards.iteh.ai/samples/36033/f8d6c3e53beb400cb613b8820aa2fa6a/SIST-EN-1906-2012.pdf), prólogo y alcance. Sustentan tratamiento limitado a conjuntos de herrajes y requisitos adicionales de seguridad; no un sello genérico para escudos. |

### Complementos que sustentan afirmaciones concretas

- [dormakaba entro](https://int.dormakaba.com/es-es/oferta/productos/sistemas-de-cilindros-mecanicos/sistemas-de-llave-reversible/entro--dk_315): distingue seguridad de la llave 6 y resistencia al ataque B. [Quattro, código EN 1303:2015](https://www.dormakaba.com/at-de/angebot/produkte/mechanische-schliesssysteme/wendeschluesselsysteme/quattro--ka_71899): muestra ocho posiciones. [Expert plus](https://int.dormakaba.com/ie-en/offering/products/mechanical-key-systems/cylinder-locks-with-reversible-keys/expert-plus--ka_197993): grado D condicionado a configuración/protección. Ejemplos documentales, **no recomendaciones de marca ni experiencia del negocio**.
- [ENAC, servicios de ensayo](https://www.enac.es/que-hacemos/servicios-de-acreditacion/ensayo) y [actividades acreditadas](https://www.enac.es/que-hacemos/servicios-de-acreditacion): competencia técnica del evaluador y distinción de actividades. [Alcances de acreditación](https://www.enac.es/documents/7020/5a6a7b08-9115-464f-b570-4a527ea4f88f): actividades/productos concretos. Sustentan comprobación del alcance, sin confundir acreditación con certificado de producto.
- [AENOR, certificación de seguridad física Marca N](https://www.aenor.com/certificacion/producto/seguridad-y-proteccion/fisica): existencia de certificación de producto y emisión de certificado/licencia. [Certificado público ift](https://www.ift-rosenheim.de/download-certificate?dokumentId=586): ejemplo de identificación de producto, clasificación, fabricante y esquema. Consultado como ejemplo documental, sin recomendar ese producto ni afirmar vigencia actual de ese certificado concreto.
- [Catálogo TESA de puertas acorazadas](https://www.tesa.es/es/es/documents/cat%C3%A1logo/TESA%20Puertas%20Acorazadas.pdf) y [modelo Automática](https://www.tesa.es/es/products/puertas-acorazadas/puertas-acorazadas-de-reposicion/puerta-acorazada-automatica): uso constructivo habitual y estructura metálica. No se convierten descripciones de un fabricante en definición legal universal.
- [Catálogo Acoranor](https://acoranor.com/wp-content/uploads/2023/11/AAFF-Acoranor-LowRes.pdf): su uso de ambos términos como equivalentes muestra discrepancia comercial con la distinción anterior. Solo sustenta la prudencia terminológica; no se adoptan sus afirmaciones generales sobre cilindros.

## Discrepancias, límites y decisiones críticas

1. **UNE 85160 actualizada:** numerosas explicaciones se apoyan en 2017/2022. La fuente primaria muestra 2025. Se descartan códigos históricos A/B/C y cualquier tabla de equivalencia no comprobada para 2025. El resumen confirma clasificación adicional; no basta para reconstruir todos sus niveles. El intento de acceder al extracto de AENOR no proporcionó el documento. El artículo explica qué pedir sin inventarlo.
2. **12209 no es «todas las cerraduras»:** el resumen excluye multipunto y conserva una referencia de proyecto a 15685, coherente con la cronología de redacción. El catálogo confirma que 15685 ya está publicada. Se cita su edición definitiva española de 2025.
3. **Coexistencia de 12209:** la segunda lectura de la ficha AENOR reveló la edición 2017 vigente conjunta. Incorporado expresamente al artículo. No se afirma cancelación, ilegalidad ni obsolescencia automática de productos anteriores.
4. **Años EN/UNE-EN distintos:** se explican como adopciones, evitando confundir EN 1303:2015 con UNE-EN 1303:2016 o EN 12209:2024 con UNE-EN 12209:2025.
5. **1906 y escudos:** alcance público limitado a manillas/pomos y conjuntos. Se verificaron existencia de requisitos adicionales de seguridad y contexto del anexo; no se atribuye certificación general a protectores sueltos. No se detallan ensayos ni grados de escudos no demostrados. Otras referencias británicas encontradas no se incorporan para no mezclar escalas ni inflar la tabla.
6. **Blindada/acorazada:** no se ha localizado evidencia pública suficiente de una definición normativa actual única que permita asignar clase por nombre. Tampoco se afirma categóricamente que jamás hayan tenido definición normativa. Se emplean «suele», «uso comercial habitual» y verificación del producto concreto.
7. **Certificado vs informe:** se distingue evidencia, alcance y emisor. No se promete que la expresión «fabricado conforme» sea falsa, ni que todo ensayo sea independiente, ni que cualquier certificación incluya idéntica vigilancia. Las condiciones dependen del esquema.
8. **Modificaciones:** no se afirma que cualquier cambio anule automáticamente todo certificado. Se requiere confirmar cobertura de la configuración resultante. Tampoco se declara que poner una pieza superior conserve necesariamente todas las prestaciones.
9. **Norma vigente no equivale a obligación legal:** no se convierten referencias voluntarias en exigencias universales para viviendas, ni se dan consejos legales o promesas sobre seguros.

### Afirmaciones deliberadamente excluidas

- RC3 = un grado de cilindro; sumar grados; «acorazada implica RC3»; blindada necesariamente inferior a cualquier acorazada.
- «Grado 6 = máximo en todo», «anti todo», «impenetrable», número de puntos de cierre como medida suficiente de seguridad.
- Tiempos, herramientas, secuencias o procedimientos de ataque/apertura, incluso cuando aparecen en fuentes técnicas o comerciales.
- Tablas de clasificación UNE 85160:2025 no accesibles; equivalencias con ediciones anteriores; atribución de un certificado específico a Tu Cerrajero Local.
- Precios, porcentajes, plazos de instalación, trabajos reales, garantías comerciales o recomendaciones de marcas basadas en una experiencia no aportada.

En legacy, `blog/mejores-bombines.html` contiene referencias a EN 1303:2005 y formulaciones que vinculan cilindros con puertas clasificadas 4–6; `blog/mejores-bombines-2024.html` usa «grado 6» y expresiones de máximo nivel junto a referencias de distintas ediciones. No se reutilizan como prueba actual. Se mantienen **intactos**, porque la tarea no autoriza su revisión. La pieza nueva aclara las escalas sin atacar marcas.

## Enlaces internos

Cinco enlaces en el cuerpo, con contexto y rutas históricas exactas:

- `/servicios/reparacion_de_cerraduras`: diagnóstico de funcionamiento y averías.
- `/servicios/cambio_de_cerradura`: sustitución cuando proceda.
- `/servicios/amaestramiento_de_bombillos`: organización de permisos.
- `/servicios/cerraduras_inteligentes`: gestión electrónica y compatibilidad.
- `/presupuesto/contacto`: consulta con datos de la puerta y objetivo.

Las cinco rutas se verifican en el artefacto real generado. No hay enlaces a borradores ni URLs locales persistentes en el MDX. Las fuentes externas se conservan aquí, según AGENTS.md, evitando enlaces visibles cuya única utilidad sea citar.

## Segunda pasada crítica

Revisado el texto completo después de redactar, contrastando tabla y párrafos con los alcances documentados. Se retuvo el matiz de coexistencia 12209, se limitaron afirmaciones sobre 1906, se separaron claramente código del cilindro y clase RC, y se evitó reconstruir grados de UNE 85160 sin acceso suficiente. Los cinco escenarios se identifican como ficticios, sin diagnóstico remoto categórico. Las recomendaciones de inspección son inferencias editoriales prudentes a partir de la distinción de componentes y conjunto, no supuestas cláusulas normativas.

Se revisaron absolutos, reiteraciones y alcance SEO: no hay ranking de productos, introducción genérica, conclusión repetida, cifras comerciales ni duplicación extensa de los otros artículos. La advertencia sobre conjunto/componentes reaparece solo donde resuelve una confusión distinta: RC, código de cilindro y modificación de puerta certificada. No hay instrucciones operativas sensibles.

## Validación

Ejecutado desde este worktree con Node 24.19.0, sin alterar dependencias:

```sh
PATH=/Users/jordi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run validate
```

**Resultado: exit 0 — VALIDACIÓN COMPLETA CORRECTA.**

- 147 pruebas superadas, 0 fallos.
- Astro check: 0 errores, 0 warnings, 0 hints. Build: 58 páginas públicas.
- Artefacto: HTML, metadata, rutas, anclas, assets, schema, sitemap de 58 URLs y robots correctos.
- Integración aislada del blog: MDX, alias, índice, LatestPosts, RSS/sitemap, fechas, drafts, metadata, TOC, imágenes y CSS correctos.
- Ocho builds negativos verificados: publishDate vacío, fecha YAML imposible, updatedDate vacío, H1 Markdown, H1 HTML, H1 MDX, IDs explícitos duplicados y colisión Markdown/HTML. Todos fallan por el motivo esperado.
- Nuevo artículo renderizado realmente en desarrollo manteniendo `draft: true`: aviso editorial y `noindex, nofollow`, un H1, 21 H2/H3, 21 destinos de TOC válidos y ningún ID duplicado. Navegación de ancla comprobada.
- Revisión visual en escritorio y móvil de 390 px; sin desbordamiento horizontal de página. La tabla utiliza el desplazamiento interior del estilo existente, sin modificar CSS compartido.
- Comparación SHA-256 con el punto de partida: **los 74 archivos de dist son idénticos**, sin adiciones ni eliminaciones. Esto incluye home/LatestPosts, índice, RSS, sitemap global y parcial, CSS y robots.
- El nuevo slug no figura en ningún archivo de dist y no genera HTML público. Los tres artículos siguen siendo borradores.
- Los 313 archivos fuente preexistentes mantienen sus hashes; los dos artículos anteriores y sus documentos están intactos.
- Log: `/tmp/door-security-validate.log`. Manifiestos iniciales: `/tmp/door-security-before-source.json`, `/tmp/door-security-before-public.json`.

Antes de una eventual publicación autorizada, revalidar estado de normas, revisar fecha editorial y comprobar documentación del sistema finalmente utilizado como ejemplo si se incorporan productos. Esta tarea termina con el borrador y la documentación; no publica ni integra el worktree.
