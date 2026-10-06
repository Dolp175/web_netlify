# Nuevo artículo: amaestramiento de llaves

## Alcance y aislamiento

Trabajo realizado el 04/10/2026 en `/Users/jordi/.codex/worktrees/blog-amaestramiento/web_netlify`, worktree creado desde `7897494`. No se publica, integra, hace merge ni modifica el checkout principal.

El HEAD no contenía la arquitectura actual del blog: estaba entre los cambios sin confirmar del checkout principal. Se copió una instantánea de `astro/` al worktree, excluyendo dependencias, salida, caché y secretos `.env*`; después se copiaron las dependencias a un directorio propio, sin enlazarlas al checkout principal. Esa instantánea es la base de esta tarea, no trabajo nuevo atribuible al artículo. Se conservaron sus archivos sin cambios (comprobación SHA-256). Solo se añaden:

- `astro/src/content/blog/amaestramiento-de-llaves.mdx`
- `astro/docs/blog-new-article-amaestramiento.md`

Para una futura integración autorizada, revisar y trasladar únicamente esos dos archivos sobre la arquitectura vigente. No integrar indiscriminadamente la instantánea ni tratar los demás cambios frente a HEAD como parte de esta tarea.

## Lecturas previas

- `astro/AGENTS.md` vigente y versión de HEAD.
- `docs/blog-architecture.md`, `docs/blog-deployment-seo.md`, `docs/validation.md` y `docs/amaestramiento-de-bombillos.md`.
- `src/content.config.ts`, consultas y reglas de publicación del blog, rutas individuales, índice, LatestPosts, RSS y sitemap.
- `/servicios/amaestramiento_de_bombillos`: página Astro y sus datos `masterKeyGuide.ts`.
- Componente existente `EditorialCallout`: único componente MDX utilizado, para distinguir zonas comunes de viviendas privadas. Tabla comparativa y resto en Markdown; sin cambios en layouts, estilos ni componentes compartidos.

## Slug y metadata

- Slug: `amaestramiento-de-llaves`; ruta prevista `/blog/amaestramiento-de-llaves`.
- Title: «Qué es un amaestramiento de llaves y cuándo compensa».
- seoTitle: «Amaestramiento de llaves: qué es y cuándo compensa». Versión más corta y directa para el título SEO, sin repetir marca automáticamente.
- Description: «Diferencias entre igualamiento y amaestramiento, ejemplos de acceso por niveles y qué valorar sobre copias, pérdidas y gestión de llaves antes de decidir.»
- Categoría: `Accesos y comunidades`.
- `publishDate: 2026-10-04`, fecha editorial válida del borrador, no prueba de publicación. Revisarla antes de una publicación futura autorizada.
- `draft: true`, `toc: true`; sin fecha de actualización inventada.
- Recuento: **1.750 palabras** del texto renderizado de `.article-prose`, incluidos H2/H3, tabla y rótulo del callout; excluye H1, description, metadata, índice duplicado, navegación y footer. Tokens de palabras Unicode, sin numeración de listas.

La búsqueda contrastó «amaestramiento de llaves», «igualamiento» y terminología de fabricantes. El término elegido expresa la consulta del público general; bombines/cilindros se explican en el cuerpo. No hay motivo arquitectónico para otro slug ni conflicto en la colección o ruta legacy existente. No se añaden año, ciudad ni sufijos: el tema es estable, informativo y distinto de la intención comercial del servicio. No se infieren volúmenes de búsqueda ni se promete rendimiento SEO; no se ha consultado Search Console.

## Fuentes y afirmaciones sustentadas

Consulta: 04/10/2026. Fuentes primarias de fabricantes, usadas para conceptos y límites, no para recomendar marcas ni atribuir experiencia al negocio. Las páginas comerciales pueden contener afirmaciones promocionales: no se trasladan garantías absolutas, plazos ni cifras. Algunas páginas TESA entregan al lector web solo navegación; se contrastó su texto indexado con las páginas y documentación relacionadas. No se consultaron técnicas de vulneración.

| Fuente | Qué sustenta y dónde se aplica | Límites editoriales |
| --- | --- | --- |
| [TESA ASSA ABLOY: Igualamientos](https://www.tesa.es/es/products/amaestramientos/igualamientos) | Una misma llave para varios cilindros; comparación y caso de vivienda con permisos iguales. | No se trasladan promesas de seguridad idéntica, ampliación ilimitada ni plazos comerciales. |
| [TESA ASSA ABLOY: Amaestramiento](https://www.tesa.es/es/products/amaestramientos/amaestramiento) | Accesos comunes y privados en comunidades: la llave de un usuario no tiene por qué abrir los espacios privados ajenos. | No se presupone una maestra de administrador que abra viviendas. |
| [TESA ASSA ABLOY: cilindros patentados, artículo de 2026](https://www.tesa.es/es/news/news-2026/seguridad-negocios-viviendas-cilindros-patentados) | Plan de cierre, jerarquías, distinción respecto al igualamiento y ejemplos de oficinas y comercio. Diferencia entre organización de accesos y protección física. | No se nombran gamas, certificaciones o marcas recomendadas; no se reproducen detalles de ataques. |
| [EVVA: Master Key System](https://www.evva.com/int-en/products/masterkeysystems/) | Sistemas de llave central, maestra general y combinación mecánica/electrónica; planificación según estructura de permisos. | Los niveles del artículo son ejemplos conceptuales propios; no prometen capacidades universales. |
| [dormakaba: Mechanical locking systems, guía de llaves perdidas](https://www.dormakaba.com/ch-en/kabastar) | Necesidad de avisar al responsable y valorar alcance de una pérdida; pueden verse afectados algunos o todos los cilindros. Diferencia respecto a desactivar medios electrónicos. | No se trasladan condiciones de seguros ni reglas suizas. No se afirma que toda pérdida obligue a cambiar todo ni que ninguna lo requiera. |
| [dormakaba: Register and manage locking system](https://www.dormakaba.com/ch-en/registration-lockingsystem) | Existencia de procedimientos de duplicado mediante tarjeta y canal autorizado; importancia de la custodia y autorización. | Ejemplo de control disponible en ciertos sistemas, no característica automática de cualquier amaestramiento. |
| [EVVA: AirKey](https://www.evva.com/int-en/products/electronic-locking-systems-accesscontrol-systems/airkey/) | Permisos temporales, gestión de credenciales, registros y mantenimiento; la baja de un medio perdido debe llegar al dispositivo correspondiente. | No se promete revocación instantánea universal ni se dan pasos de programación. |

Criterios propios de decisión, derivados de esas diferencias: suele compensar con permisos distintos y uso estable; puede bastar igualamiento si todos acceden a lo mismo; conviene comparar electrónica con rotación y horarios. Son criterios orientativos, no umbrales económicos comprobados. La lista de planificación y los cuatro escenarios son síntesis editorial, no casos reales.

Matiz contrastado: un resultado de TESA sobre comunidades emplea una formulación genérica sobre «anular» una llave perdida. No se adopta como promesa para sistemas mecánicos: se explica que hacer otra copia no invalida la anterior y que el alcance debe evaluarse. Recuperar una llave tampoco demuestra ausencia de duplicados.

## Estructura H2/H3

```text
H2 Qué significa amaestrar cilindros o bombines
H2 Igualamiento y amaestramiento: la diferencia práctica
H2 Qué es una llave maestra y cómo se organizan los niveles
H2 Ejemplos en vivienda, comunidad, oficinas y locales
  H3 Vivienda con varios accesos
  H3 Comunidad de propietarios
  H3 Oficinas con varias áreas
  H3 Local con almacén y despacho
H2 Cuándo compensa y cuándo probablemente no
H2 Ventajas e inconvenientes que conviene sopesar
H2 Qué planificar antes de instalarlo
H2 Por qué importa el control de copias
H2 Qué ocurre si se pierde una llave
H2 Cuándo valorar el control de accesos electrónico
H2 Preguntas frecuentes
  H3 ¿Se pueden amaestrar los bombines que ya tengo?
  H3 ¿Puedo añadir más puertas en el futuro?
  H3 ¿Tendré que cambiar la puerta completa?
  H3 ¿Cuánto cuesta un amaestramiento?
  H3 ¿Puede una persona dejar de tener acceso devolviendo su llave?
```

## Enlaces internos

- `/servicios/amaestramiento_de_bombillos`: dentro de la planificación del servicio.
- `/servicios/cerrajero_administradores_de_fincas`: gestión de entregas e incidencias en comunidades.
- `/presupuesto/contacto`: consulta de viabilidad con la lista de accesos preparada.

Los tres destinos existen en el artefacto construido. No se fuerzan enlaces externos en el artículo: las fuentes se conservan aquí conforme a AGENTS.md.

## Verificación del artículo

- MDX renderizado en desarrollo en su ruta real, manteniendo siempre `draft: true`; aviso editorial y `noindex, nofollow` presentes. Un único H1 e IDs sin duplicados.
- TOC automático con H2/H3; enlace a la comparación probado en navegador.
- Revisión visual en escritorio y móvil de 390 px; página sin desbordamiento horizontal. La tabla utiliza el desplazamiento interno previsto por los estilos existentes. No se cambia el sistema de presentación.
- Comprobación directa de `dist/blog/indice.html`, `dist/index.html` (LatestPosts), `dist/blog/rss.xml`, `dist/blog/sitemap.xml` y `dist/sitemap.xml`: no contienen el slug del borrador.
- No existe `dist/blog/amaestramiento-de-llaves.html`. Su exclusión no se apoya solo en noindex: la ruta no se genera en producción.
- El filtro compartido `getPublishedPosts()` excluye borradores en índice, LatestPosts, RSS y sitemap; `getRoutablePosts()` solo permite el borrador en desarrollo.
- No se despliega, no se envía un sitemap y no se integra en la rama principal. La comprobación se refiere al artefacto local, no a una modificación de producción.

## Resultado de npm run validate

Validación final con Node **24.19.0** y dependencias copiadas, sin cambios de versiones:

```sh
PATH=/Users/jordi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run validate
```

- Código de salida 0: `VALIDACIÓN COMPLETA CORRECTA`.
- 147 pruebas unitarias superadas; 0 fallos.
- Astro check y build: 0 errores, 0 warnings y 0 hints; 58 páginas públicas.
- Artefacto público: HTML, metadata, rutas, anclas, recursos, schema, sitemap global de 58 URLs y robots correctos.
- Integración aislada: índice, artículos, LatestPosts, RSS/sitemap XML, fechas, borradores, metadata, TOC, imágenes, CSS y alias correctos; ocho casos negativos fallan por el motivo esperado.
- Log final local: `/tmp/amaestramiento-validate-node24.log`.
- Una primera ejecución con Node 24.1.0 también pasó, pero emitió avisos experimentales de Type Stripping propios de ese runtime. Se repitió con Node 24.19.0 ya disponible, sin suprimir advertencias ni modificar código; la ejecución final no los emite.
- Comprobación adicional en móvil de 320 px: ancho del documento 305 px (barra de scroll excluida), sin desbordamiento de página. En 390 px, 375 px. La tabla desplaza su contenido dentro del contenedor, según la arquitectura existente.

Confirmación final: el artículo compila y se renderiza, conserva `draft: true`, está fuera del índice, LatestPosts, RSS, sitemap parcial y sitemap público global, y no tiene HTML individual en producción. Los dos archivos propios permanecen solo en el worktree; no se ha publicado ni integrado nada.
