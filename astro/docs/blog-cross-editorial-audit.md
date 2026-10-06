# Auditoría editorial cruzada de los cinco artículos del blog

Fecha: **05/10/2026**. Alcance: análisis de la colección integrada, sin cambios editoriales, publicación ni modificaciones de código.

## 1. Dictamen y alcance

**Las cinco piezas tienen una razón de existir y no necesitan fusionarse ni cambiar de slug.** No son cinco versiones de la misma guía. El principal solapamiento editorial está entre la elección de bombines y la explicación normativa del artículo pilar. El principal problema de lectura está en ese pilar: acumula normas, certificados y marketing antes de llegar a las decisiones sobre la puerta existente.

La colección comparte un tono prudente, adecuado para el tema. En algunos lugares esa prudencia se convierte en una sucesión de negaciones preventivas que ya no añade información. La mejora más útil sería repartir mejor la profundidad y eliminar esas reiteraciones, no sustituir palabras por sinónimos ni imponer cinco estructuras diferentes.

Resultado de la revisión:

- **7 recomendaciones editoriales:** 3 de prioridad media y 4 de prioridad baja. No se detectan errores técnicos de prioridad alta ni contradicciones materiales entre las piezas, dentro de la evidencia consultada.
- **Canibalización editorial leve** en pilar–bombines y, frente a las landings, en amaestramiento–servicio de amaestramiento. No se identifica canibalización relevante que justifique retirar una pieza.
- Ningún artículo parece una landing comercial disfrazada. Los 19 enlaces internos actuales tienen destinos pertinentes y existentes.
- Se propone un máximo inicial de **8 enlaces editoriales contextuales**, condicionado a la aprobación y publicación de los destinos. No se añade ninguno ahora.
- Los cinco archivos conservan `draft: true`, sus fechas, metadata, enlaces y contenido.

### Método y límites

Se leyeron completos los cinco MDX, `AGENTS.md`, la documentación del blog (`blog-architecture`, `blog-deployment-seo`, `blog-reference-audit`, `blog-worktree-integration`) y los cuatro documentos de investigación: `blog-legacy-drafts-round1`, `blog-new-article-amaestramiento`, `blog-new-article-smart-locks` y `blog-new-article-door-security`. También se revisaron la validación documentada, la consulta de relacionados y los contenidos de las seis páginas comerciales enlazadas, incluidos sus módulos de datos relevantes.

Se contrastaron conjuntamente intención, estructura, pasajes equivalentes, evidencia, metadata y enlaces. Los recuentos usan el mismo método para los cinco: texto del cuerpo MDX, sin frontmatter, imports, URLs ni sintaxis de componentes, incluyendo los textos de tablas, comparativas, callouts y CTA. Las cifras de palabras son aproximaciones homogéneas, no una medición nueva del HTML renderizado. Las medianas se refieren solo a párrafos corridos Markdown, no a listas, tablas o props de componentes.

La consulta externa se limitó a dos discrepancias concretas: contexto de EN 1303 y comportamiento de batería del Supratronik. No se repitió la investigación completa de productos o normas. No se dispone de Search Console, volúmenes, posiciones, pruebas de lectura con usuarios ni nueva inspección visual. **«Canibalización» describe aquí un riesgo editorial por solapamiento de respuesta, no una pérdida de posicionamiento demostrada.** Tampoco puede atribuirse la autoría de un texto a un modelo por sus giros o la longitud de sus párrafos.

El adjunto recibido termina con una viñeta vacía en el apartado 10. Se han cubierto todos los requisitos legibles; no se han supuesto instrucciones adicionales.

### Referencias abreviadas

Las líneas citadas corresponden a los archivos auditados, sin modificarlos:

| Sigla | Archivo |
| --- | --- |
| B | [mejores-bombines.mdx](/Users/jordi/Documents/web_netlify/astro/src/content/blog/mejores-bombines.mdx:1) |
| C | [mejores-cerrojos.mdx](/Users/jordi/Documents/web_netlify/astro/src/content/blog/mejores-cerrojos.mdx:1) |
| A | [amaestramiento-de-llaves.mdx](/Users/jordi/Documents/web_netlify/astro/src/content/blog/amaestramiento-de-llaves.mdx:1) |
| I | [cerraduras-inteligentes-guia.mdx](/Users/jordi/Documents/web_netlify/astro/src/content/blog/cerraduras-inteligentes-guia.mdx:1) |
| P | [puerta-blindada-acorazada-seguridad.mdx](/Users/jordi/Documents/web_netlify/astro/src/content/blog/puerta-blindada-acorazada-seguridad.mdx:1) |

## 2. Intención y territorio de cada artículo

«Territorio propio» significa dónde debe residir la explicación principal. No impide que otra pieza ofrezca el contexto mínimo necesario para comprender su decisión.

| Pieza | Intención principal y secundaria | Lector y pregunta central | Profundidad que debe pertenecer a esta pieza |
| --- | --- | --- | --- |
| **B** | Elegir un bombín; interpretar prestaciones, copias y documentación antes de sustituirlo. | Propietario que compara propuestas: «¿Qué bombín supone una mejora concreta para mi puerta?». | Protecciones del cilindro, tarjeta y patente, versiones y comparación de TK6, TK100 y expert plus. No convertirse en una guía de clases de puerta. |
| **C** | Decidir si añadir un segundo cierre; escoger funciones y valorar instalación y uso. | Propietario que ya tiene una cerradura principal: «¿Me compensa un cerrojo adicional y de qué tipo?». | Independencia del segundo cierre, soporte/cerradero, mecánico frente a electrónico y tres ejemplos con funciones distintas. No desarrollar ecosistemas digitales. |
| **A** | Entender y valorar permisos mecánicos; planificar copias, pérdidas y futuras ampliaciones. | Propietario, administrador o responsable de oficina: «¿Necesito igualamiento, permisos diferentes o control electrónico?». | Plan de cierre, niveles, accesos privados/comunes, custodia de maestras y consecuencias de perder o devolver una llave. |
| **I** | Decidir si el acceso digital encaja; prever continuidad, administración y mantenimiento. | Usuario doméstico o pequeño negocio: «¿Cómo entraré y qué dependerá de batería, conexión y soporte?». | Métodos de acceso, local/remoto/nube, respaldo, cuentas, actualizaciones, privacidad y baja de credenciales. No ser otro ranking de cilindros. |
| **P** | Evaluar la seguridad física de la puerta como conjunto; interpretar documentación y priorizar mejoras. | Propietario que compara un cambio o una mejora: «¿Qué acredita la seguridad de mi puerta y dónde tiene sentido intervenir?». | Hoja, marco, fijación, clases RC, UNE 85160, alcance del certificado y consecuencias de modificar una puerta certificada. |

P es un **pilar de seguridad física de puertas**, no una enciclopedia de todas las formas de controlar accesos. A e I forman, además, una relación lateral útil entre permisos mecánicos y electrónicos.

## 3. Comparación de solapamientos

Se han contrastado los diez pares posibles, no solo los que comparten más palabras.

| Par | Clasificación | Evidencia y decisión recomendada |
| --- | --- | --- |
| **P–B** | **Canibalización leve** | P:85–93 y B:56–66 repiten EN 1303, grado de llave, resistencia al ataque y distinción respecto a RC. P:134–142 y B:33–46 vuelven sobre marketing y referencia exacta. Conservar en P la relación componente/conjunto; dejar en B la lectura detallada del cilindro y sus variantes. Véase E02. |
| **P–C** | **Repetición aceptable** | P:34–50/172–176 y C:60–66/90–96 coinciden en soporte y alcance de una modificación. Son cautelas necesarias para dos decisiones diferentes. P no compara cerrojos; C no desarrolla las clases RC. |
| **P–A** | **Complementario** | P:178–186 distingue resistencia y permisos; A:91 hace el puente inverso. El breve apartado de P no sustituye la planificación de llaves de A. |
| **P–I** | **Repetición aceptable** | P:184 e I:16/48–56 explican que electrónica y resistencia física son cuestiones distintas. Mantener el recordatorio; conectividad, soporte y recuperación corresponden a I. |
| **B–C** | **Repetición aceptable** | B:21–30/113–117 y C:29–42/60–66/90–105 comparten compatibilidad y documentación, pero uno elige el cilindro principal y otro decide un cierre adicional. No fusionar ni forzar diferencias artificiales. |
| **B–A** | **Complementario** | B:48–54 trata autorización de duplicados como criterio de compra; A:108–122 trata custodia y pérdidas en un sistema con distintos permisos. No expandir B hacia jerarquías ni A hacia comparativas de cilindros. |
| **B–I** | **Complementario** | B:115 menciona función interior/doble embrague; I:50–56 explica su posible relevancia para una adaptación. Es contexto funcional distinto, no duplicación extensa. |
| **C–A** | **Complementario** | C resuelve un cierre adicional; A, quién abre qué. La incomodidad de añadir otra llave o mando en C:44 no equivale a diseñar permisos. |
| **C–I** | **Repetición aceptable** | C:48–58 distingue mando, móvil, acceso remoto y alimentación; I:58–112 desarrolla dependencias y respaldo. Mantener en C el comportamiento concreto del Supratronik, sin añadirle un segundo tratado de nube y cuentas. |
| **A–I** | **Complementario** | A:124–130 propone electrónica con rotación y horarios; I:146 propone amaestramiento con permisos estables. El puente sirve para escoger otra solución. No extender A con protocolos, ecosistemas o privacidad digital. |

### Frente a las páginas comerciales

| Artículo / destino | Clasificación y frontera |
| --- | --- |
| A / `/servicios/amaestramiento_de_bombillos` | **Canibalización editorial leve.** Se repiten definición/igualamiento, casos de vivienda/comunidad/oficina y preparación de puertas/usuarios: A:18–35, 53–73 y 93–106 frente a la [página de servicio](/Users/jordi/Documents/web_netlify/astro/src/pages/servicios/amaestramiento_de_bombillos.astro:32) y [masterKeyGuide](/Users/jordi/Documents/web_netlify/astro/src/data/masterKeyGuide.ts:3). El artículo se diferencia por custodia, pérdidas, ampliaciones y alternativas; el servicio, por implantación en Madrid y contratación. Mantener contexto compartido breve; no añadir al artículo el proceso comercial completo. No se propone recortar ahora la landing aprobada. |
| I / `/servicios/cerraduras_inteligentes` | **Repetición aceptable.** Comparten compatibilidad, batería y usos; I añade desconexiones, respaldo, nube, soporte, cuentas y datos. La [landing](/Users/jordi/Documents/web_netlify/astro/src/pages/servicios/cerraduras_inteligentes.astro:35) resuelve la solicitud de instalación. La guía mantiene un objetivo informativo propio. |
| B, C y P / cambio y reparación | **Complementario.** Las landings explican problemas e intervención; los artículos comparan criterios de selección y documentación. No hay catálogo técnico equivalente en los servicios ni repetición de cobertura local en las guías. |
| A / administradores; los cinco / contacto | **Complementario.** Coordinación del trabajo o solicitud concreta después de comprender la necesidad. No se replica la propuesta B2B ni el formulario en los artículos. |

No se identifica **canibalización relevante** entre estas cinco piezas o sus principales destinos comerciales. La variante legacy `mejores-bombines-2024`, ajena a esta colección, sigue siendo una decisión de convivencia pendiente según la documentación del blog. No hay base en esta auditoría para ordenar su redirección o fusión.

## 4. Hallazgos editoriales accionables

Las prioridades son editoriales, no fallos de build. Todas las actuaciones son propuestas para una futura revisión autorizada.

### E01 — MEDIA: el pilar posterga demasiado la decisión práctica

**Dónde:** P:52–142; los escenarios empiezan en P:144.

Normas, certificación y marketing ocupan unas **1.424 palabras, aproximadamente el 51 % del cuerpo**. Los escenarios llegan cuando ha transcurrido aproximadamente el 73 % del texto. El problema no es tener unas 2.770 palabras: es acumular tabla de seis normas, cinco subsecciones normativas, distinción de evidencias y otra lista de comprobación antes de responder qué mejorar.

**Recomendación:** dar acceso antes a los escenarios, conservar la tabla como consulta y agrupar las instrucciones repetidas de pedir modelo/norma/edición/alcance en P:121–128. Mantener RC, diferencia blindada/acorazada, ensayo frente a certificado y modificaciones posteriores. No añadir otra introducción o checklist.

**Impacto:** mejor recorrido para quien llega con una puerta concreta, manteniendo utilidad documental. **Riesgo:** un recorte indiscriminado eliminaría precisamente la profundidad que convierte P en pilar. Reordenar y compactar antes que borrar materia técnica.

### E02 — MEDIA: detalle del cilindro duplicado entre pilar y bombines

**Dónde:** B:56–66/80–82 frente a P:85–93; B:33–46 frente a P:134–142.

Ambos explican el código del cilindro, grado de llave, resistencia al ataque, RC, norma/edición y referencia exacta. Es el solapamiento más claro de la colección. La breve advertencia de que una pieza no clasifica toda la puerta es necesaria en B; la explicación especializada completa no necesita residir también en P.

**Recomendación:** P debe conservar la distinción entre escalas y una explicación corta del cilindro; B mantiene versiones, protecciones, lectura de su clasificación y ejemplos. P conserva la explicación general de certificados del conjunto. Los enlaces L01–L02 de la tabla de enlazado permiten repartir esa profundidad.

**Impacto:** decisiones más nítidas y menor sensación de volver a leer el mismo bloque. **Riesgo:** no obligar a seguir un enlace para comprender la advertencia básica ni trasladar texto automáticamente al pilar por ser «más general».

### E03 — MEDIA: cautelas genéricas reiteradas después de fijar el alcance

**Dónde:** B:19/70/80; C:70/76/80; P:14/48–50/71/152/182.

B ya explica que no hay ensayo propio ni ganador universal; junto al TK100 vuelve a negar superioridad frente a todos sus competidores. C fija el criterio de catálogo y atribución, pero varios modelos vuelven a descartar invulnerabilidad o superioridad genérica. P repite en varios lugares que una pieza no atribuye una clase al conjunto.

**Recomendación:** conservar una explicación clara del método y la atribución al fabricante; abreviar negaciones que no añaden una condición nueva. Mantener límites concretos: versión reforzada de expert plus, escala comercial ABUS, batería del Supratronik y prestaciones de una puerta certificada tras modificarla.

**Impacto:** voz menos defensiva y lectura más directa sin exagerar. **Riesgo:** eliminar la atribución o las condiciones concretas convertiría declaraciones de fabricante en aparentes conclusiones propias. No sustituir prudencia por promesas.

### E04 — BAJA: algunas FAQ de amaestramiento repiten respuestas ya desarrolladas

**Dónde:** A:134–140 repite compatibilidad/ampliación de A:89/100/104; A:150–152 retoma A:114 y pérdidas.

La repetición sirve para consulta rápida, pero aporta poco al lector continuo. Las preguntas sobre coste y cambio de puerta sí añaden decisiones distintas.

**Recomendación:** mantener las preguntas si facilitan consulta; abreviar tres respuestas redundantes o su desarrollo previo. Conservar completos planificación y pérdidas, que son parte del territorio propio de A. No retirar la FAQ por una regla genérica contra repeticiones.

**Impacto:** cierre más ágil. **Riesgo:** que una respuesta aislada pierda el matiz de compatibilidad o sugiera que devolver una llave basta para retirar un permiso.

### E05 — BAJA: invitación comercial duplicada en el cierre de cerrojos

**Dónde:** C:107 y CTA C:117–122; recapitulación en C:115.

La invitación con presupuesto previo y sin compromiso reaparece poco después en el CTA final. El párrafo de cierre vuelve además a la tesis inicial de revisar antes de elegir marca.

**Recomendación:** conservar la lista de lo que debe incluir la instalación y el CTA contextual final; abreviar la frase comercial de C:107. Revisar C:115 solo si sigue resultando repetitivo después.

**Impacto:** evita insistencia comercial innecesaria. **Riesgo:** bajo, siempre que se mantengan el destino de contacto y las condiciones reales; no requiere rediseñar el CTA.

### E06 — BAJA: pequeñas huellas de redacción y cambios de voz

| Pasaje | Problema concreto | Orientación para una futura corrección |
| --- | --- | --- |
| A:83, «mi primera opción» | Primera persona singular aislada frente a voz impersonal o plural y autoría del negocio. | Expresar el criterio sin introducir una persona nueva. |
| A:152, «cerrar la entrega registrada» | Giro administrativo poco claro para quien devuelve una llave. | Hablar directamente de dejar constancia de la devolución, conservando que ello no descarta copias. |
| B:111, «subir otro escalón de cilindro» | Metáfora poco natural. | Expresar gastar más en un bombín de gama superior, sin prometer una mejora automática. |
| C:44, «coste de comodidad» | Construcción abstracta para una tarea cotidiana. | Nombrar la incomodidad de utilizar otro cierre, llave o mando. |
| P:83, «Aquí no trasladamos las tablas… podríamos estar comparando…» | Explica decisiones de investigación al lector final. | Decir qué documento necesita comprobar el lector; reservar el límite de la investigación para el dossier. |
| P:75, «Este artículo no asigna…» | Otra explicación del alcance del redactor. | Mantener la cautela como criterio sobre la puerta concreta, sin hablar del propio artículo. |

No son motivos para reescribir las piezas. **Impacto:** voz más natural y coherente. **Riesgo:** bajo; preservar el contenido técnico y no borrar límites solo porque suenen prudentes.

### E07 — BAJA: contexto de EN 1303 desigual entre bombines y pilar

**Dónde:** B:60 frente a P:87 y `docs/blog-new-article-door-security.md:75`.

B explica la coexistencia documental de EN 1303:2026 y la ficha UNE-EN 1303:2016, equivalente a EN 1303:2015. P explica correctamente esta última equivalencia, pero no menciona la nueva edición europea. No es una afirmación falsa: la [ficha UNE de AENOR](https://tienda.aenor.com/p/norma-une-en-1303-2016-n0056682) sigue indicando vigencia, mientras la [edición EN de 2026](https://tienda.aenor.com/es/p/norma-cen-en-1303-2026-74200) está publicada y sustituye a EN 1303:2015.

**Recomendación:** armonizar una vez el contexto EN/UNE al revisar el pilar y actualizar su trazabilidad documental. Después derivar el detalle del cilindro a B, sin duplicar todo el párrafo.

**Impacto:** evita que el pilar parezca menos actualizado que la pieza especializada. **Riesgo:** no inventar una adopción UNE 2026 ni declarar inválidos productos/certificados anteriores por el simple cambio de edición.

## 5. Voz, vocabulario y estructura transversal

### Frecuencia contextual

Conteos literales, sin distinguir mayúsculas, en el cuerpo limpio incluidos encabezados y textos de componentes. **Excluyen H1, `description` y `seoTitle`**, para no contar varias veces la metadata. Por ello «qué debes» del título de I y «realmente» del título de P se comentan aparte.

| Expresión exacta | B | C | A | I | P |
| --- | ---: | ---: | ---: | ---: | ---: |
| realmente | 0 | 1 | 0 | 1 | 1 |
| conviene | 7 | 8 | 6 | 4 | 6 |
| antes de | 3 | 6 | 5 | 14 | 5 |
| qué debes | 0 | 0 | 0 | 0 | 0 |
| no basta con | 1 | 0 | 1 | 0 | 2 |
| depende | 0 | 0 | 3 | 4 | 2 |
| el conjunto | 1 | 0 | 3 | 1 | 1 |
| merece la pena | 1 | 1 | 1 | 0 | 0 |
| en la práctica | 0 | 0 | 0 | 0 | 0 |
| puede aportar | 0 | 2 | 0 | 0 | 0 |
| no significa que | 0 | 1 | 0 | 1 | 1 |
| por sí solo | 3 | 0 | 3 | 3 | 1 |
| no equivale | 1 | 1 | 0 | 1 | 0 |
| no implica | 0 | 0 | 3 | 2 | 0 |
| automáticamente | 2 | 0 | 0 | 2 | 4 |

No se suman variantes gramaticales como si fueran coincidencias literales: «por sí sola», «puede merecer», «no basta» o «conjunto de puerta» también se leyeron en contexto. La tabla no es una lista de palabras prohibidas.

- **Sin acción transversal:** «realmente», «qué debes», «merece la pena», «en la práctica», «puede aportar» y «no significa que» no muestran saturación.
- **Conservar cuando especifica la acción:** «conviene», «depende» y «antes de» introducen comprobaciones reales. I usa «antes de» catorce veces, en decisiones diferentes —comprar, elegir integración, usar, gestionar registros—; solo interesa revisar las recomendaciones vagas, no rebajar una cuota.
- **El tic significativo es conceptual:** afirmación seguida de negación preventiva. «No demuestra», «no equivale», «no implica», «por sí solo» o «no permite dar por…» son útiles cuando aclaran una confusión nueva. Pierden utilidad cuando descartan de nuevo el mismo absoluto, como en E03.
- «El conjunto» no siempre significa lo mismo: también puede aludir a permisos o llaves. Su presencia por sí sola no prueba duplicación de la explicación de puerta/cilindro/escudo.

### Arquitectura narrativa y extensión

| Pieza | Palabras aprox. del cuerpo | H2 / H3 | Mediana de palabras por párrafo corrido | Recorrido y recursos |
| --- | ---: | ---: | ---: | --- |
| B | 1.530 | 7 / 3 | 44 | Conjunto → protecciones → copias → normas → tres modelos → gasto → propuesta. Tabla, dos callouts, comparativa de criterios y CTA. Sin FAQ. |
| C | 1.470 | 8 / 3 | 42 | Segundo cierre → cuándo compensa → uso → soporte → tres modelos → documentación → instalación → alternativas. Comparativa, callout y CTA. Sin FAQ. |
| A | 1.750 | 11 / 9 | 38 | Escenario de permisos → conceptos/niveles → cuatro casos → decisión → planificación → copias/pérdidas → alternativa electrónica → cinco FAQ. Tabla y callout; contacto en el texto. |
| I | 2.430 | 9 / 12 | 43 | Qué se cambia → compatibilidad → formas de entrar → conexión → fallos → mantenimiento digital → usos → checklist → cuatro FAQ. Comparativa y enlaces comerciales integrados. |
| P | 2.770 | 8 / 13 | 40 | Construcción → piezas → normas → evidencia → marketing → cinco escenarios → permisos → checklist. Tabla y callout; cierre comercial breve. Sin FAQ. |

Las medianas próximas —38 a 44 palabras— describen párrafos breves de lectura web, no una anomalía. Hay diferencias de función reales: A abre con un ejemplo de personas y permisos; I, con la posibilidad de quedarse sin teléfono/batería/conexión; P, con la relación entre componentes y clase de puerta. B y C comparten una apertura que frena la compra automática y una selección de tres productos. Es razonable por su intención comparativa y no exige cambiar el número de modelos para aparentar diversidad.

Los H2 usan preguntas implícitas («qué», «cómo», «cuándo») porque guían decisiones. No hay H2 idénticos en cadena ni FAQs clonadas entre A e I. La FAQ de I sobre accionar desde la aplicación frente a comprobar el cierre y la de revocación de credenciales aportan preguntas operativas propias; no necesitan sustituirse por preguntas genéricas de presupuesto u horario.

Las comparativas tampoco son intercambiables: B separa razones de gasto de argumentos vacíos; C compara añadir un cierre frente a resolver otro problema; I compara adaptaciones e incorpora una tercera posibilidad en el texto. A ya tiene su tabla de igualamiento frente a amaestramiento. No hay que imponer el componente `EditorialComparison` a A o P por uniformidad.

**Profundidad:** ninguna pieza queda superficial para su intención. No se detecta una sección nueva imprescindible. I tiene longitud justificada por dependencias diferentes; A, por permisos y pérdidas. B y C mantienen una selección acotada sin convertirla en inventario de catálogo. P necesita redistribuir el peso, no alcanzar menos palabras como objetivo. Los checklists finales sirven a tareas distintas, aunque P repite parte de su comprobación documental y A algunas respuestas al llegar a las FAQ.

## 6. Repetición factual: dónde debe vivir la profundidad

| Concepto y localización | Decisión |
| --- | --- |
| Puerta + cilindro + escudo: B:21–31, C:60–66, I:48–56, P:28–50 | **Mantener contexto en todos; profundidad del conjunto en P.** B necesita el encaje de su componente; C el soporte del segundo cierre; I la compatibilidad de la adaptación. Abreviar recordatorios idénticos posteriores, no suprimir estas comprobaciones. |
| Código del cilindro, grados 6/D y clase RC: B:56–66/82 y P:85–91 | **Abreviar en P y enlazar B para detalle del cilindro.** P conserva qué clasifica cada norma y desarrolla RC. La dirección de la derivación depende del tema, no de que una pieza se llame pilar. |
| Qué acredita un certificado: B:64–66, C:90–96, P:109–132 | **Profundidad en P; resumen en B/C.** Mantener los límites particulares de cada producto. Centralizar en P la lista documental evita reiterarla en normas, marketing y checklist. |
| Marco, fijación y modificaciones: B:117, C:60–66, P:32–38/172–176 | **Mantener en ambos niveles.** La aplicación al cerrojo es propia de C; P explica el conjunto y alcance de una configuración certificada. Enlazar cuando el lector necesite ese contexto. |
| Tarjeta, patentes y copias: B:48–54/92, A:108–122 | **Mantener en ambos con preguntas distintas.** B: qué compra y cómo obtiene una copia. A: quién autoriza, registra y custodia llaves y qué ocurre al perderlas. No trasladar la gestión completa a B. |
| Compatibilidad y ampliación: A:89/104/134–140, I:48–56, B:25/115 | **Mantener por sistema, compactar dentro de A.** Compatibilidad física de un cilindro, ampliación de un plan de llaves y adaptación electrónica no son equivalentes. |
| Alimentación: C:84–88 e I:96–112 | **Mantener el caso de producto en C y la guía de comprobación en I.** El comportamiento del Supratronik es específico; la guía no debe convertirlo en regla universal ni viceversa. |
| Permisos mecánicos frente a electrónicos: A:124–130 e I:146 | **Puente corto en A, profundidad digital en I.** La pérdida de llave y la imposibilidad de anularla mediante una nueva copia pertenecen a A; sincronización, cuentas y credenciales, a I. |
| Resistencia física frente a gestión de entrada: A:91, I:16/54, P:178–186 | **Mantener la distinción, no desarrollarla tres veces.** P introduce y deriva; A e I no necesitan otra explicación extensa de clases RC. |
| Listas antes de comprar/instalar: B:113–117, C:98–105, A:93–106, I:151–161, P:188–199 | **Mantener listas específicas.** No son el mismo proceso: cilindro, segundo cierre, permisos, dependencias digitales y conjunto. En P, evitar que el checklist final vuelva a desarrollar los seis puntos del certificado. |

## 7. Función del pilar y enlazado editorial futuro

P debe explicar **construcción, conjunto, evidencia y prioridad de mejora**. Debe introducir y derivar selección de bombines, elección de cerrojos, planificación de llaves y electrónica. Debe evitar un catálogo de modelos, una guía completa de EN 1303, tablas normativas no consultadas o un segundo manual de conectividad.

No necesita FAQ por simetría, más CTAs ni un H2 por cada pieza del blog. Sus escenarios existentes son una buena conexión entre la documentación y la situación del propietario.

### Propuesta limitada: hasta ocho enlaces contextuales

Los identificadores L01–L08 son propuestas de enlace, no cambios ejecutados.

| ID | Origen y contexto | Destino futuro | Anchor orientativo | Utilidad |
| --- | --- | --- | --- | --- |
| L01 | P:91, después de resumir qué clasifica EN 1303 | `/blog/mejores-bombines` | «cómo elegir un bombín de seguridad» | Delega prestaciones y versiones; permite compactar P sin perder profundidad disponible. |
| L02 | B:62, al distinguir EN 1627 de un cilindro | `/blog/puerta-blindada-acorazada-seguridad` | «seguridad y certificación del conjunto de puerta» | Ofrece el contexto de construcción y RC que B no debe desarrollar. |
| L03 | P:174, caso de añadir un cerrojo a una puerta certificada | `/blog/mejores-cerrojos` | «cuándo compensa añadir un cerrojo» | Responde a una decisión ya planteada en ese escenario. |
| L04 | C:66, comprobación de una modificación en puerta certificada | `/blog/puerta-blindada-acorazada-seguridad` | «alcance de la certificación de la puerta» | Amplía el contexto documental sin duplicarlo en C. |
| L05 | P:93, al distinguir control de copias y organización de permisos | `/blog/amaestramiento-de-llaves` | «organizar permisos con un amaestramiento» | Deriva el caso de varias puertas/usuarios; no sugiere que una tarjeta implique amaestramiento. La salida comercial de P:182 puede conservar su función posterior. |
| L06 | P:184, al mencionar compatibilidad y alternativas electrónicas | `/blog/cerraduras-inteligentes-guia` | «qué comprobar antes de instalar una cerradura inteligente» | Batería, conexión y soporte corresponden a la guía especializada. Integrar en la redacción, sin añadir dos llamadas comerciales consecutivas. |
| L07 | A:126, al plantear horarios y permisos temporales | `/blog/cerraduras-inteligentes-guia` | «permisos temporales y gestión electrónica del acceso» | El lector puede descubrir que necesita otra solución; puente lateral justificado. |
| L08 | I:54, distinción entre gestionar entradas y reforzar físicamente la puerta | `/blog/puerta-blindada-acorazada-seguridad` | «qué determina la seguridad física de la puerta» | Contextualiza el conjunto sin ampliar la guía digital. Evitar apilarlo con el enlace comercial actual: repartir las dos funciones dentro del contexto. |

Priorizar L01–L04 al revisar los bloques solapados; incorporar el resto cuando la redacción lo permita de forma natural. No se recomienda B–C, C–A o B–I por mera proximidad temática, ni reciprocidad obligatoria en cada pareja. Tampoco hace falta otro enlace I→A si la alternativa ya cuenta con la salida comercial pertinente.

**Condición de activación:** todos los destinos siguen en borrador. No añadir ahora estos enlaces a texto público. Para los dos slugs históricos, una respuesta HTTP correcta podría seguir mostrando la versión legacy: hay que confirmar que el destino sea el artículo revisado y aprobado, no solo que la URL exista.

Los relacionados automáticos no sustituyen este mapa. La [consulta actual](/Users/jordi/Documents/web_netlify/astro/src/lib/blog.ts:16) ofrece hasta dos publicados de la misma categoría. A está en `Accesos y comunidades`; los otros cuatro, en `Cerraduras`. La omisión de `related` en los tres nuevos usa el valor por defecto `true`; no es una inconsistencia editorial que deba corregirse. No se propone cambiar categorías o el algoritmo en esta tarea.

## 8. Enlaces comerciales actuales

Se han contado **19 enlaces internos de cuerpo/CTA hacia seis destinos diferentes**. Todos corresponden a páginas Astro existentes; no se detectan enlaces rotos en estas rutas. Ninguno de los cinco enlaza todavía a otro borrador.

| Pieza | Rutas y líneas | Valoración |
| --- | --- | --- |
| B | `/servicios/reparacion_de_cerraduras` (27); `/servicios/cambio_de_cerradura` (54); `/presupuesto/contacto` (124) | Avería, pérdida de llaves y consulta de cilindro: cada salida sigue a una necesidad distinta. Mantener. |
| C | Reparación y cambio, mismas rutas anteriores (111); `/servicios/cerraduras_inteligentes` (113); contacto (120) | Alternativas pertinentes cuando el problema no se resuelve con otro cerrojo. Mantener enlaces y corregir solo la invitación comercial duplicada de E05. |
| A | `/servicios/cerrajero_administradores_de_fincas` (65); `/servicios/amaestramiento_de_bombillos` (95); contacto (106) | Encajan con coordinación, planificación y consulta. El anchor «administradores de fincas» puede precisar que lleva al servicio de cerrajería para administradores; mejora opcional, no enlace erróneo. |
| I | Cambio (54); amaestramiento (146); inteligentes y contacto (163) | Solución física alternativa, permisos estables e instalación del sistema elegido. No necesita otra llamada comercial en cada capítulo. |
| P | Reparación y cambio (164); amaestramiento (182); inteligentes (184); contacto (201) | Salidas por problema tras explicación informativa. Mantener esa intención al añadir futuras lecturas, evitando dos enlaces que parezcan responder exactamente a la misma pregunta. |

En A:65 el administrador organiza las entregas/autorizaciones; la página enlazada ofrece coordinación de cerrajería. El texto no afirma que Tu Cerrajero Local administre por defecto el inventario de llaves de cada comunidad. Conviene conservar esa separación si se ajusta el anchor.

Los seis enlaces externos de B/C llevan a fichas oficiales de los modelos, útiles para comprobar configuración. No son citas decorativas. A/I/P conservan su bibliografía en los documentos de investigación; no es necesario insertar una lista de fuentes visible por uniformidad.

**Oportunidades comerciales faltantes:** no hay un destino adicional claramente imprescindible. La oportunidad real es el enlace informativo entre especialistas y pilar. Añadir apertura de puertas, cobertura municipal o teléfono en más párrafos no resolvería una carencia de estas guías.

## 9. Metadata conjunta

| Pieza / slug | `title` | `seoTitle` | Evaluación |
| --- | --- | --- | --- |
| B / `mejores-bombines` | Bombines de seguridad: cómo elegir uno que mejore tu puerta | Bombines de seguridad: cómo elegir y qué modelos valorar | Elección del componente y comparación reconocibles. «Mejores» permanece en el slug histórico; el contenido explica el criterio y no finge un ganador. |
| C / `mejores-cerrojos` | Cerrojos de seguridad: cuándo ayudan y cómo elegirlos | Cerrojos de seguridad: tipos, límites y cómo elegir | La decisión de añadir otro cierre lo distingue de B. Slug histórico inmutable. |
| A / `amaestramiento-de-llaves` | Qué es un amaestramiento de llaves y cuándo compensa | Amaestramiento de llaves: qué es y cuándo compensa | Intención informativa clara, distinta de la contratación local del servicio de bombillos. |
| I / `cerraduras-inteligentes-guia` | Cerraduras inteligentes: qué debes saber antes de instalar una | Cerraduras inteligentes: guía antes de instalar una | Preparación y dependencias, no catálogo ni instalación en Madrid. El sufijo «guía» cumple una función. |
| P / `puerta-blindada-acorazada-seguridad` | Puerta blindada o acorazada: qué determina realmente su seguridad | Puerta blindada o acorazada: seguridad y certificaciones | Comparación constructiva reconocible y promesa explícita de comprender la seguridad. Conservar visible la respuesta inicial antes del desarrollo normativo. |

Descriptions actuales:

- **B:** «Qué revisar al elegir un bombín: resistencia, control de copias, certificaciones y compatibilidad con la puerta. Tres modelos para comparar con criterio.»
- **C:** «Cuándo merece la pena añadir un cerrojo, qué revisar en la puerta y el marco y cómo comparar opciones mecánicas y electrónicas sin promesas de seguridad absoluta.»
- **A:** «Diferencias entre igualamiento y amaestramiento, ejemplos de acceso por niveles y qué valorar sobre copias, pérdidas y gestión de llaves antes de decidir.»
- **I:** «Qué comprobar en tu puerta, qué funciones necesitan Internet y cómo prever fallos de batería, permisos y soporte antes de elegir una cerradura inteligente.»
- **P:** «Qué aportan la puerta, la cerradura, el bombín y el escudo; cómo interpretar las clases RC y qué comprobar antes de invertir en seguridad.»

**No son intercambiables.** Comparten tono de orientación, pero anticipan decisiones diferentes. No se recomienda retitular ni cambiar ningún slug. En C, «sin promesas de seguridad absoluta» es la única coletilla que describe más la postura del redactor que la utilidad del artículo; puede revisarse opcionalmente junto a E03, sin convertirlo en una urgencia SEO.

No hay años en títulos o slugs. Las referencias a octubre de 2026 en el cuerpo sirven para fechar catálogo/normativa y tienen una razón de mantenimiento; no convierten la intención en un ranking anual. Los cinco `publishDate: 2026-10-04` son fechas editoriales provisionales documentadas, no evidencia de publicación efectiva. Revisarlas al autorizar publicación, no inventar `updatedDate` ni cambiarlas durante esta auditoría.

La arquitectura reutiliza `description` como entradilla y extracto además de metadescripción. Una futura mejora de ese campo debe leerse también en la página y en las tarjetas; no es un texto aislado para buscadores.

## 10. Rigor, atribución y consistencia de fuentes

La revisión conjunta no detecta una pieza sustancialmente menos rigurosa que las otras. Los dossiers distinguen fuente primaria, inferencia editorial y limitaciones de acceso a normas. No equivalen a ensayos propios ni acreditan experiencias comerciales del negocio.

| Materia | Resultado del contraste |
| --- | --- |
| Bombines y cerrojos de catálogo | Prestaciones atribuidas a TESA, dormakaba, Lince y ABUS. Se evita ordenar por un ensayo propio inexistente, afirmar disponibilidad del negocio o extrapolar una variante a toda la familia. Mantener la atribución al abreviar E03. |
| expert plus / TK100 | El refuerzo y doble embrague se limitan a configuración o documentación concreta; no se universaliza VdS ni se atribuye edición 2026 al código del TK100. No se publican años de patente incompatibles entre generaciones. |
| Tarjeta, pérdida y devolución | B:50–54 y A:108–122 distinguen duplicado autorizado, llave perdida y retirada efectiva de acceso. Recuperar una llave no prueba que no se copiara. No hay promesa de revocación mecánica remota. |
| Baja electrónica | A:128 e I:76/179–181 conservan que la baja debe llegar al sistema/dispositivo. Cambiar contraseña no se presenta como eliminación automática de toda credencial. |
| Batería del Supratronik | C:88 coincide con la [ficha oficial 4940TK](https://www.lince.com/es/cerrojos-y-cerraduras-sobreponer/cerrojos/Cerrojo_Invisible_4940TK): modo de seguridad y energía para una última apertura. I:104 evita asumir un comportamiento universal. Son niveles de explicación compatibles, no una contradicción. |
| RC, grados de cilindro y gestión de accesos | Las cinco piezas separan resistencia física, permisos y comodidad. El refuerzo de un componente no se convierte en certificación de toda la puerta. E02/E03 afectan repetición y ritmo, no una falsedad de ese principio. |
| EN 1303 | Único matiz documental identificado: E07. Mantener separadas edición europea y adopción UNE; no declarar caducados productos por inferencia. |
| Otras normas del pilar | La documentación respalda referencias y límites de UNE 85160:2025, coexistencia de 12209, multipunto 15685 y alcance acotado de 1906. No se reconstruyen tablas de normas de pago ni se convierten en obligaciones legales generales. No se ha realizado una certificación técnica independiente. |
| Conectividad y privacidad | I distingue posibilidades de productos, comunicación local/remota y funciones dependientes de accesorios o cuenta. No promete Matter universal, respaldo mecánico en todos los modelos ni almacenamiento local de todos los datos. Las fuentes de soporte no se presentan como recomendaciones de compra. |
| Recomendaciones y escenarios | La prioridad de gasto, casos de vivienda/oficina y elección mecánica/electrónica son criterios orientativos, no estadísticas ni trabajos reales. Ninguna pieza necesita añadir testimonios, precios o garantías para ganar autoridad. |

El dossier de inteligentes documenta que la guía de INCIBE no pudo leerse íntegramente y utiliza NCSC accesible como soporte alternativo; no se atribuye una lectura que no ocurrió. Los documentos normativos reconocen el acceso limitado a extractos y catálogos. Conviene mantener esa trazabilidad interna, pero no repetir todo el proceso de investigación en el cuerpo público, como ocurre en P:83.

## 11. Orden de una futura revisión y decisiones de no actuación

1. **P:** reorganizar el acceso a los escenarios y compactar reiteraciones documentales (E01); delimitar profundidad con B (E02); armonizar el contexto EN/UNE (E07).
2. **B y C:** reducir cautelas genéricas repetidas conservando atribución y límites de modelo (E03). En C, dejar una sola invitación final de presupuesto (E05).
3. **A:** abreviar la repetición de compatibilidad/ampliación/devolución en FAQ (E04) y corregir las dos expresiones de voz señaladas (E06). No convertir el artículo en otra explicación de contratación del servicio.
4. **I:** conservar su recorrido. Revisar únicamente posibles puentes redundantes al activar enlaces; no reducir conectividad, continuidad o privacidad para igualar su longitud a B/C.
5. **Colección:** aplicar los ajustes puntuales de E06 y activar solo enlaces cuyos destinos estén aprobados y publicados. Confirmar las fechas de publicación y la convivencia con legacy como decisión separada.

Dejar deliberadamente intactos:

- Los cinco slugs, categorías y la separación de intenciones; ningún dato de tráfico justifica redirecciones.
- La selección de tres modelos en B y C, salvo una decisión editorial o documental nueva.
- La diferencia entre finales con CTA visual y finales con contacto en texto.
- La ausencia de FAQ en B/C/P y la presencia de FAQ en A/I.
- Las comprobaciones de compatibilidad y los límites concretos que previenen promesas falsas.
- Las diferencias de extensión y recursos. No imponer una plantilla editorial ni una cuota de palabras, párrafos o «conviene».
- Las landings comerciales, componentes, relacionados automáticos, tracking y arquitectura del blog.

## 12. Estado final e integridad

Esta tarea solo añade este informe. No se modifican artículos, dossiers existentes, fechas, enlaces, metadata, componentes ni configuración. No hay publicación, despliegue ni integración adicional desde el worktree.

Comprobaciones de solo lectura realizadas en esta auditoría:

- Cinco MDX reales presentes; cinco slugs distintos; todos conservan `draft: true` y una fecha ISO válida `2026-10-04`.
- Los 19 enlaces internos del cuerpo/CTA corresponden a seis páginas Astro existentes.
- El artefacto disponible contiene 74 archivos y 58 HTML; ninguno de los cinco slugs aparece en sus archivos. No se ha generado un build nuevo.
- Comparación SHA-256 con la instantánea inicial de esta tarea: los **321 archivos preexistentes** permanecen idénticos. Único archivo añadido: `docs/blog-cross-editorial-audit.md`.

La última ejecución documentada de `npm run validate` pertenece a la integración previa: 147/147 pruebas, 8/8 builds negativos, 58 páginas, 53 JSON-LD y 0 errores/warnings/hints; 74/74 archivos públicos idénticos. **No se presenta como una ejecución nueva de esta auditoría.** No se repite build ni validación técnica al no cambiar código o contenido; tampoco se pretende que una suite técnica valide estas conclusiones editoriales.

La instantánea inicial, el estado Git y los recuentos homogéneos se guardaron fuera del código público, en el directorio temporal `tcl-blog-cross-audit-tbe3u6j4`. Este documento conserva las conclusiones necesarias aunque esa evidencia temporal se elimine.
