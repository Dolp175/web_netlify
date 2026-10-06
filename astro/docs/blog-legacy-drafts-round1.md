# Primeros dos artículos legacy: inventario y migración editorial

Revisión documental: 4 de octubre de 2026. Solo `/blog/mejores-bombines` y `/blog/mejores-cerrojos`, ambos como **borradores**. No se autoriza publicación, redirección ni migración de otros artículos.

## 1. Lectura previa e inventario

Se han leído los dos HTML completos, las tres guías actuales del blog (`blog-architecture`, `blog-deployment-seo`, `blog-reference-audit`), la validación reproducible, colección/loader/reglas de publicación y fechas, ruta dinámica, layout y componentes editoriales. La situación actual del sitemap global se toma de la checklist actualizada y del código, no de los párrafos históricos de la arquitectura inicial que todavía lo describen como pendiente.

### Bombines

- Legacy: `blog/mejores-bombines.html`; URL y canonical: `https://tucerrajerolocal.com/blog/mejores-bombines`.
- Title: «Las mejores cerraduras en 2023»; description: «Mejores bombines 2023»; H1: «Los mejores bombines de 2023».
- H2/H3 repetían cinco productos: CISA RS3 S, Mul-T-Lock MTL800, Kaba Expert Plus Extreme, KESO 8000 Omega 2 Premium y TESA TK100.
- No fecha de publicación verificable ni FAQ. JSON-LD antiguo de negocio con domicilio obsoleto, no `Article`. No se incorpora ese schema al MDX; el layout actual controla los datos estructurados.
- Enlaces estáticos útiles: home, contacto, teléfono y WhatsApp. El artículo no tenía un enlazado contextual de servicios que hubiera que preservar. Header/footer se cargaban parcialmente por jQuery.

| Material | Decisión previa a la redacción |
| --- | --- |
| Intención de comparar bombines y mejorar una puerta | Conservar junto con el slug exacto, importante por el backlink comunicado por el usuario |
| Protección física, control de copias, diferencias entre versiones | Conservar el tema, verificar y explicar para un propietario |
| TESA TK100 y familia expert plus | Mantener como ejemplos comprobados, sin heredar todas las especificaciones del legacy |
| Ranking por experiencia de instalaciones propias | Eliminar: no hay evidencia autorizada de ensayos, experiencia comparativa ni método de clasificación |
| «Llave incopiable», seguridad absoluta, obstáculo insuperable, protección total | Eliminar por absolutos insostenibles |
| 40 % más resistencia, número de pitones como prueba de superioridad, herramienta que se destruye | No trasladar: faltan condiciones y verificación útil; no se necesitan para elegir |
| Patente que garantiza seguridad hasta 2033/2034/2040 | Sustituir por distinción entre protección de copia, versión y resistencia física; no publicar fechas de patente sin confirmar alcance |
| «Máximo en todos los apartados», superior al resto, compatibilidad electrónica total | Sustituir por prestaciones concretas y límites de configuración |
| CISA, MTL800 y KESO del listado antiguo | No afirmar que estén retirados: se omiten de la selección reducida porque no es un inventario de marcas |
| Fotografías de producto y cerrajera con trofeo | No migrar: no aportan evidencia comparativa ni hay licencia/pertinencia acreditada |

### Cerrojos

- Legacy: `blog/mejores-cerrojos.html`; URL/canonical: `https://tucerrajerolocal.com/blog/mejores-cerrojos`.
- Title defectuoso: «Las mejores cerrojos en 2023»; description: «Mejores cerrojos 2023»; H1: «Los mejores cerrojos de 2023».
- Categorías antiguas: convencional, doble cilindro, antibumping y electrónico, que no son mutuamente excluyentes.
- Modelos citados: ABUS 2130; Lince 3930/2930, 7932E, 7930R y 4940TK; FAC 300-R/80, 301L/80 y 946 RP/80 UVE; SAG CSI-DB/CSI/EP40/EP50; BTV Guardian; Remock Pro. Un H3 decía FAC 301-R y el texto 300-R/80.
- Sin fecha editorial verificable ni FAQ. Schema comercial histórico y navegación compartida con el mismo problema de antigüedad; no se trasladan.

| Material | Decisión previa a la redacción |
| --- | --- |
| Segundo cierre, uso mecánico/electrónico, adaptación a la puerta | Conservar como intención y reorganizar para ayudar a decidir |
| ABUS 2130, Lince 7930R y Supratronik 4940TK | Conservar tras comprobar sus fichas oficiales actuales; tres funciones distintas, no ranking |
| Aumento de delitos/ocupaciones por crisis económica | Eliminar: alarmismo sin evidencia y ajeno a elegir un producto |
| «No puede forzarse desde fuera», mandos imposibles de duplicar, protección completa | Eliminar; explicar límites del soporte, uso y alimentación |
| «Cualquier puerta», «más económico» siempre, compatibilidad universal | Eliminar; cada instalación requiere comprobación |
| Doble llave como superioridad automática | Separar modo de uso y resistencia; no confundir europerfil con una categoría general de seguridad |
| Experiencia personal y frecuencia de instalación | Eliminar por falta de respaldo autorizado |
| Lista extensa y descripciones repetidas | Reducir a tres ejemplos y explicar cuándo otra mejora resulta más útil |

## 2. Estrategia, fechas y selección editorial

Bombines se convierte en una guía de elección del cilindro dentro del conjunto puerta/cerradura/escudo, con tres ejemplos: **TESA TK6, TESA TK100 y dormakaba expert plus**. Cerrojos ayuda a decidir si añadir un segundo cierre y cuál, con **Lince 7930R, ABUS 2130 y Lince Supratronik 4940TK**. Las características de fabricante se atribuyen como tales. No se presenta un ensayo propio ni un vencedor.

Se conserva cada slug sin año. Se redactan title, seoTitle y description propios; categoría `Cerraduras`, `toc: true`, `related: true`, **`draft: true`**. El cuerpo no contiene H1.

No se deduce una fecha exacta a partir de «2023». `publishDate: 2026-10-04` es la fecha editorial provisional de esta nueva redacción en borrador, **no la fecha histórica del artículo ni una afirmación de publicación realizada**. Se omite `updatedDate` para no fingir una cronología. Antes de publicar debe confirmarse la fecha que corresponda; la arquitectura no dispone de un campo separado de creación de borrador y no se modifica para esta tarea.

Se utilizan callouts para distinguir alcance/certificación, una comparativa breve cuando facilita la decisión y un CTA contextual por artículo. Sin imágenes nuevas, importación de imágenes externas ni tutoriales de manipulación o apertura.

## 3. Fuentes y trazabilidad

Fuentes consultadas el 04/10/2026. La presencia en catálogo acredita una referencia comercial actual, no stock de cada medida/acabado ni disponibilidad propia de Tu Cerrajero Local. Se consultaron fichas públicas y catálogos; no se compró ni reprodujo el texto completo de normas de pago.

| ID | Fuente primaria | Uso y límite |
| --- | --- | --- |
| N1 | [AENOR: EN 1303:2026](https://tienda.aenor.com/es/p/norma-cen-en-1303-2026-74200) | Edición europea de mayo de 2026 y alcance de prestaciones; no atribuirla a certificados anteriores |
| N2 | [AENOR: UNE-EN 1303:2016](https://tienda.aenor.com/p/norma-une-en-1303-2016-n0056682) | Figura vigente en la ficha española, equivalente a EN 1303:2015; no inventar adopción UNE 2026 |
| N3 | [AENOR: UNE-EN 1627:2021](https://tienda.aenor.com/en/p/norma-une-en-1627-2021-n0067984) | La clasificación del cerramiento completo no se traslada al cilindro o cerrojo aislado |
| N4 | [AENOR: UNE-EN 12209:2025](https://tienda.aenor.com/norma-une-en-12209-2025-n0074978) | Cerraduras mecánicas/cerraderos, no certificación automática de todo cerrojo; no se atribuye grado a modelos sin documento |
| N5 | [DHF: TS 007](https://www.dhfonline.org.uk/pg/ts-007/335.htm) | Clasificación británica de cilindro y herraje; no obligación española ni estrellas universales |
| B1 | [TESA TK6](https://www.tesa.es/es/products/cilindros/cilindros-de-alta-seguridad/cilindro-tk6) | Fabricante: llave dentada, control de copias y protecciones declaradas; no extrapolar refuerzos del TK100 |
| B2 | [TESA TK100](https://www.tesa.es/es/products/cilindros/cilindros-de-alta-seguridad/cilindro-tk100) | Fabricante: barra reforzada, protecciones, tarjeta y función de embrague; omitir superlativos |
| B3 | [Ficha técnica TK100](https://www.tesa.es/es/es/external-pim-docs/pim-01/assets/D19000100124895.pdf?gw_id=671017&gw_pc=cilindros%2Fcilindros-de-alta-seguridad&gw_t=TESA_CYMEDTK100_Ficha_t%C3%A9cnica_1.pdf) | Clasificación publicada 1/6/0/B/0/C/6/D, sin edición junto a ella; no afirmar EN 1303:2026 ni certificación independiente propia |
| B4 | [dormakaba expert plus España](https://www.dormakaba.com/es-es/oferta/productos/sistemas-de-cilindros-mecanicos/sistemas-de-llave-reversible/expert-plus--ka_197993) | Familia y opciones del fabricante, no paquete único de prestaciones |
| B5 | [Ficha española expert plus](https://dormakaba-res.cloudinary.com/image/upload/v1750460957/dormakaba-prod/1750415532-fs-expert-plus-es.pdf) | Clase D declarada para versión reforzada con acero; doble embrague BSZ como función especial |
| B6 | [Registro VdS M106342](https://vds.de/en/certificates/certificate/801E6D46) | Certificador independiente: expert plus K83/VDSBZ en versiones de amaestramiento BZ. No demostraría BZ+ de cualquier expert plus |
| B7 | [TESA: revisión y sustitución de cerraduras y cilindros](https://www.tesa.es/es/news/news-2026/guia-mantenimiento-sustitucion-cerraduras-cilindros) | Relación entre avería, cilindro, alineación, escudo y puerta; síntesis editorial sin instrucciones de desmontaje |
| B8 | [ABUS: placas y escudos](https://www.abus.com/es/Consumidores/Seguridad-de-puertas/Placas-embellecedoras) | Protección exterior del cilindro y límites del saliente; sin promesas universales |
| B9 | [ABUS: sustitución y mantenimiento del cilindro](https://www.abus.com/es/Consumidores/Destacados/El-mundo-de-los-cilindros-para-puertas/Sustitucion-y-mantenimiento-del-cilindro-de-la-puerta) | Medida adecuada y combinación con herraje; no se reproduce el procedimiento ni se generalizan condiciones de seguros |
| C1 | [Mossos: seguridad en el domicilio](https://mossos.gencat.cat/es/consells_de_seguretat/habitatge/consells-de-seguretat-al-domicili/) | Principio de fijaciones sobre marcos firmes y protección del cilindro. Fuente pública antigua mantenida online, no estadísticas ni novedades de 2026; no se reproducen sus explicaciones de ataque |
| C2 | [Lince 7930R](https://www.lince.com/es/cerrojos-y-cerraduras-sobreponer/cerrojos/alta-seguridad-serie-7930r-reforzado-antibumping) | Protecciones declaradas por fabricante; sin ensayo comparativo independiente localizado |
| C3 | [ABUS 2130](https://www.abus.com/es/Consumidores/Seguridad-de-puertas/Cerraduras-adicionales-para-puertas/2130) | Llave exterior, pomo y retenedor; escala propia ABUS no equivale a certificado |
| C4 | [Manual ABUS 2110/2130](https://www.abus.com/var/ImagesPIM/abus_kg/WEB%20PDF%20Dateien/Montageanleitungen/HaSi/2110_2130_Montageanleitung.pdf) | Soporte estable, ajuste y compatibilidad de montaje. No se trasladan cotas de un modelo a todos |
| C5 | [Lince Supratronik 4940TK](https://www.lince.com/es/cerrojos-y-cerraduras-sobreponer/cerrojos/Cerrojo_Invisible_4940TK) | Mando, disposición interior, alarma y alimentación declarados; no se extrapola app/PIN/huella |
| C6 | [Lince: consejos de instalación del invisible](https://www.lince.com/publico/upload/pdf/consejos_instalacion_cerrojo_invisible.pdf) | Comprobación de señal en la puerta real; metal puede reducir alcance; sin detalles de interferencia provocada |
| C7 | [Lince: FAQ](https://www.lince.com/es/faq) | Comportamiento con batería baja; no asumir que todo cerrojo electrónico mantiene el cierre al agotarse |
| C8 | [ISO: ISO 9001](https://www.iso.org/es/norma/9001?browse=tc) | Gestión de calidad, no resistencia antirrobo de un cerrojo concreto |

Correspondencia editorial: conjunto/compatibilidad → B7–B9 y C1/C4; propiedades defensivas → B1–B5/C2; copias y patentes → B1/B2/B4; lectura de certificados → N1–N5/B3/B5/B6; ejemplos mecánicos/electrónicos → C2–C7. Las recomendaciones de prioridad de gasto son inferencias editoriales explícitas sobre esas diferencias, no conclusiones de ensayos comparativos.

### Investigación complementaria no trasladada como recomendación

- [EVVA 4KS oficial](https://www.evva.com/int-en/products/mechanical-locking-systems/4ks-locking-system/) y [SBSC 21-442](https://www.sbsc.se/en/productcertificate/21-442/mechanical-cylinder/4ks-ska-az37/evva-scandinavia-ab/): el certificado corresponde a SKA/AZ37, no autoriza generalizar al europerfil español. Omitido de la selección para mantenerla breve.
- [Lince 7932E](https://www.lince.com/es/cerrojos-y-cerraduras-sobreponer/cerrojos/europerfil-cilindro-grande-serie-7932E): sí existe una configuración llave/llave; no se califica ese dato legacy como falso. No trasladar «cualquier cilindro» sin comprobar engrane/configuración.
- [BSI EN 1303:2026](https://knowledge.bsigroup.com/products/building-hardware-cylinders-and-master-key-systems-mks-for-locks-requirements-and-test-methods): contraste de la edición europea y adopción británica.

## 4. Revisión humana antes de publicar

- Aprobar la selección editorial; no implica que el negocio tenga existencias, acuerdo de marca o experiencia declarada con esos productos.
- Confirmar fecha editorial de publicación. No se conoce la fecha histórica exacta.
- Pedir certificado y referencia exactos si se desea convertir una prestación de fabricante en afirmación de certificación independiente. No atribuir VdS BZ+ a toda la familia expert plus.
- No fijar caducidades de patente sin documentación de la llave concreta: la ficha española expert plus cita 2033, mientras [otro folleto oficial de expert](https://dormakaba-res.cloudinary.com/image/upload/v1742522404/dormakaba-production/1726754353.pdf) corresponde a otra generación con 2043. No se mezclan ni se publica ninguno de esos años como garantía.
- Comprobar manual/variante y comportamiento de alimentación de cualquier electrónico finalmente ofertado. El artículo no promete funciones universales ni detalla aperturas de emergencia.

## 5. Estructura final y recuentos

Recuento del cuerpo **renderizado** (`.article-prose.innerText`, separación por espacios), incluidos H2/H3, tablas, comparativas, callouts y CTA. Excluye frontmatter, imports, H1/entradilla del layout, fecha, índice lateral y navegación compartida. No es un objetivo de longitud.

| Artículo | Palabras | H2 | H3 | Estado |
| --- | ---: | ---: | ---: | --- |
| `/blog/mejores-bombines` | 1.536 | 7 | 3 | `draft: true` |
| `/blog/mejores-cerrojos` | 1.480 | 8 | 3 | `draft: true` |

### Bombines

1. **H2:** Antes del modelo, revisa el conjunto de la puerta.
2. **H2:** Qué protecciones conviene comparar.
3. **H2:** Tarjeta de propiedad y llave patentada: qué aportan.
4. **H2:** Cómo leer normas y certificados sin confundirlos.
5. **H2:** Tres modelos que permiten comparar diferencias reales.
   - **H3:** TESA TK6: control de copias sin juzgar la llave por su forma.
   - **H3:** TESA TK100: refuerzo físico y control de llaves.
   - **H3:** dormakaba expert plus: importa la configuración ofertada.
6. **H2:** Cuándo merece la pena pagar más.
7. **H2:** Qué debe quedar claro antes de aceptar el cambio.

Se actualiza la explicación de normas y versiones; se separan protección física, control de duplicados y funciones de uso. La comparación de gasto se basa en prestaciones identificables, sin precios ni ganador absoluto. Dos callouts, una tabla breve, una comparativa y un CTA editorial.

Enlaces internos del cuerpo, todos existentes y comprobados:

- `/servicios/reparacion_de_cerraduras`: cuando una avería requiere revisar el mecanismo.
- `/servicios/cambio_de_cerradura`: sustitución para dejar de utilizar las llaves anteriores.
- `/presupuesto/contacto`: consulta de la puerta mediante CTA.

### Cerrojos

1. **H2:** Qué añade realmente un cerrojo adicional.
2. **H2:** Cuándo compensa y cuándo conviene otra mejora.
3. **H2:** Mecánico o electrónico: compara cómo lo vas a usar.
4. **H2:** La instalación empieza por la puerta y el marco.
5. **H2:** Tres opciones para comparar funciones.
   - **H3:** Lince 7930R: un segundo cierre mecánico.
   - **H3:** ABUS 2130: con retenedor de apertura.
   - **H3:** Lince Supratronik 4940TK: accionamiento mediante mando.
6. **H2:** Qué documentación conviene pedir.
7. **H2:** Qué debe incluir la propuesta de instalación.
8. **H2:** Alternativas si el problema está en otro punto.

Se sustituyen categorías solapadas por decisiones de uso, soporte, compatibilidad y documentación. El apartado electrónico explica límites del mando, alimentación y comportamiento con batería baja atribuido a Lince; no promete apertura por móvil ni permanencia del cierre sin alimentación. Una comparativa, un callout y un CTA editorial.

Enlaces internos del cuerpo, todos existentes y comprobados:

- `/servicios/reparacion_de_cerraduras`: avería del mecanismo principal.
- `/servicios/cambio_de_cerradura`: cambio de llaves/cilindro y revisión del escudo.
- `/servicios/cerraduras_inteligentes`: alternativa cuando la finalidad es gestionar accesos.
- `/presupuesto/contacto`: consulta de instalación mediante CTA.

Los tres enlaces externos de cada artículo llevan a fichas oficiales concretas, útiles para comprobar variantes y funciones antes de elegir. La bibliografía completa queda en este documento. No se enlazan otros artículos en borrador ni las antiguas listas de productos por inercia.

## 6. Validación técnica y revisión visual

**Resultado final: PASS**, sobre el contenido definitivo, con Node 24.21.0 y el comando existente `npm run validate`.

| Comprobación | Resultado |
| --- | --- |
| Tests actuales | **147/147** correctos; no se modifican tests ni infraestructura |
| Astro check + build | **58 páginas**, 0 errores, 0 warnings, 0 hints |
| Validador del artefacto público | HTML, rutas, recursos, anclas, metadata, schemas, sitemap y robots correctos |
| Integración del blog | PASS; fixtures aislados del contenido real |
| Builds negativos existentes | **8/8** fallan como se espera: fechas vacías/imposible, H1 Markdown/HTML/MDX, IDs duplicados y colisión de headings |
| Fechas de los dos borradores | Aceptadas por el esquema estricto de Content Collections |
| Slugs | Exactos, válidos y únicos; añadir otra entrada con cualquiera de ellos es rechazado por `validateBlogSlugs`, aunque el original sea borrador |
| Publicación | `publishedPosts` excluye ambos; no existe ninguno de sus HTML en `dist/blog/` |
| Índice, LatestPosts y feeds | Ninguno de los dos slugs aparece en home, `/blog/indice`, RSS, sitemap del blog ni sitemap global |
| Preview de desarrollo | Ambos muestran aviso de borrador y `noindex, nofollow`; mantienen canonical histórico de producción |
| Documento completo renderizado | Un único H1 por página; ningún ID duplicado; 10/10 y 11/11 destinos del TOC válidos |
| Enlaces internos | Todos los destinos del cuerpo existen; comprobación del HTML completo con el validador actual |
| URLs locales en contenido fuente | Ninguna |

El build público no renderiza las rutas de borradores. Para comprobar además **el cuerpo real completo**, se creó una copia temporal fuera del repositorio, con cachés aisladas y las mismas dependencias. Solo en esa copia se cambió el estado de estas dos entradas para forzar su renderizado durante la prueba. Su check/build generó 60 páginas sin errores, warnings ni hints; `validateBuiltSite` verificó el resultado utilizando la infraestructura existente del proyecto. Se comprobaron los canonicals exactos, el H1 único, los IDs y el JSON-LD de artículo generado por el layout. **No se publicó ni desplegó esa copia**, y los dos archivos originales nunca dejaron de ser `draft: true`.

Pruebas locales de esta sesión, fuera del proyecto:

- `/tmp/tcl-blog-drafts-validate-final.log`: validación pública completa.
- `/tmp/tcl-real-blog-drafts-build-final.log`: check/build de los cuerpos reales y ejecución del validador original con el directorio de salida temporal; 60 páginas y 60 URLs válidas.
- `/tmp/tcl-real-blog-drafts-path.txt`: ubicación de la copia temporal, conservada solo como artefacto local de prueba.

### Lectura en navegador

Inspección real en el navegador integrado, con capturas de pantalla y comprobaciones del DOM, a **1440 × 900, 390 × 844 y 320 × 568**. Se revisaron jerarquía, cuerpo, callouts, comparativas, tabla, TOC y CTA.

- Sin desbordamiento horizontal del documento en ninguno de esos tamaños.
- Comparativas en dos columnas en escritorio y apiladas en móvil; textos y enlaces legibles.
- TOC navega a los headings correctos. Se conserva su comportamiento compartido, sin cambios.
- La tabla de bombines conserva el scroll interno previsto por el CSS existente a 320 px (289 px de contenido en 273 px disponibles); no desborda la página. Se acortaron sus etiquetas, sin tocar estilos compartidos.
- Canonicals correctos y previews explícitamente no indexables. No se enviaron formularios.

### Alcance comprobado

Comparación SHA-256 con la instantánea tomada antes de la tarea: **311 archivos preexistentes idénticos**. Solo se añadieron:

1. `src/content/blog/mejores-bombines.mdx`.
2. `src/content/blog/mejores-cerrojos.mdx`.
3. `docs/blog-legacy-drafts-round1.md`.

Sin cambios en layouts, componentes, configuración, canonicals, redirecciones, dependencias, scripts, tests ni contenido legacy. No se migraron los otros tres artículos. Ambos borradores quedan pendientes de revisión editorial humana y decisión expresa de publicación.
