# Auditoría técnica completa de `/astro`

Fecha: **4 de octubre de 2026**. Proyecto: `/Users/jordi/Documents/web_netlify/astro`.

## 1. Dictamen y alcance

La arquitectura estática es adecuada para este sitio y el proyecto compila limpiamente. No se ha encontrado un fallo crítico explotable demostrado. Sin embargo, **un build correcto no acredita que el proyecto esté listo para sustituir producción**: quedan dos asuntos de gravedad alta para esa publicación, problemas de SEO y navegación, riesgos de privacidad que requieren validación y defectos reproducibles en las protecciones del futuro blog.

Esta auditoría no aplica correcciones. El único archivo añadido al proyecto es este informe. Se ha respetado el trabajo previo sin confirmar, sin modificar legacy, `paginasamedida`, producción, proveedores ni configuración de cuentas externas. Se ha contrastado por SHA-256 el estado de los archivos originales.

La revisión comprende el árbol completo de código, configuración, datos, documentación y pruebas de Astro; análisis manual de la lógica compartida; inventario de dependencias; comparación entre familias de páginas; y recorrido automatizado de **todos los HTML del build**, sus enlaces, anclas, metadata y JSON-LD. No equivale a haber probado visualmente todas las páginas ni a una certificación jurídica o de las cuentas de terceros.

### Gravedades

| Gravedad | Hallazgos | Criterio aplicado |
| --- | ---: | --- |
| CRÍTICO | **0** | Compromiso grave demostrado o indisponibilidad general actual. |
| ALTO | **2** | Bloqueo relevante antes de publicar o sustituir el sitio actual. |
| MEDIO | **13** | Defecto funcional, privacidad, SEO o deuda con consecuencias concretas. |
| BAJO | **5** | Impacto acotado, accesibilidad puntual, código muerto o documentación incorrecta. |
| MEJORA OPCIONAL | **1** | Mejora de aislamiento con evidencia de acoplamiento, sin fallo actual demostrado. |
| **Total** | **21** | No se cuentan dos veces distintas manifestaciones de una misma causa. |

La gravedad contextual del informe no es la del registro npm: npm comunica **dos paquetes con severidad alta**; F05 los clasifica como MEDIO para este proyecto estático, explicando la exposición realmente encontrada.

## 2. Arquitectura observada

| Área | Implementación e inventario |
| --- | --- |
| Stack | Astro 7.3.3, TypeScript 6.0.3, Tailwind 4.3.3, MDX 8.0.2, RSS 4.0.19. Versiones instaladas contrastadas con el lockfile. |
| Generación | `output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'`. No adaptador SSR, base de datos, autenticación ni API propia de envío. |
| Rutas | 59 archivos `.astro` de página, incluida una ruta dinámica de artículos; dos endpoints XML estáticos. El contenido actual genera **58 páginas HTML**, RSS y sitemap parcial. |
| Familias públicas | Home, 6 servicios, 21 distritos, 25 municipios, contacto, 3 legales e índice del blog. Actualmente no hay artículos reales publicados. |
| Presentación | **53 componentes Astro**, **5 layouts**, 3 hojas CSS y estilos acotados en componentes/páginas. SVG propios; sin React, Vue, Svelte, Bootstrap ni jQuery. |
| Datos | 42 módulos en `src/data`; mezcla de datos editoriales, SEO y proveedores de schema. Las páginas municipales también contienen datos editoriales locales en su frontmatter. |
| Lógica | 7 módulos de `src/lib`, 2 utilidades, 2 scripts cliente. Consentimiento, persistencia y proveedores están separados de sus efectos de navegador. |
| Blog | Content Collection con slug explícito, Markdown/MDX, componentes editoriales, rutas de desarrollo para borradores y consultas comunes para publicaciones. |
| Integración especial | Plugin Vite acotado para eliminar una directiva obsoleta de wrappers de contenido generados por la versión instalada de Astro. Tiene pruebas. |
| Tests | 6 archivos de pruebas unitarias, 62 casos; runner de integración del blog con proyecto y fixtures temporales. |

`BaseLayout` aporta documento, metadata opcional y consentimiento. `ServiceLayout` añade cabecera, contenido principal y footer. `MunicipalLayout` compone SEO y estilos, pero deja que cada página decida su contenido: **no es un generador editorial rígido**. `ArticleLayout` resuelve artículos y `LegalLayout` las páginas legales.

La variedad municipal y la reutilización de secciones están justificadas. No se propone unificar las páginas mediante una plantilla monolítica ni extraer componentes de cada fragmento de HTML solo por reducir líneas.

## 3. Validación ejecutada y límites

### Ejecuciones

Para no reescribir `dist`, `.astro` ni cachés del proyecto original, el build principal se ejecutó sobre una **copia temporal**, reutilizando las dependencias instaladas y aislando cachés. Las únicas diferencias de configuración de esa copia son las rutas de caché. No se instalaron ni actualizaron paquetes.

| Comprobación | Resultado |
| --- | --- |
| `npm run build` sobre el estado original copiado | **58 páginas; 183 archivos comprobados; 0 errores, 0 warnings y 0 hints.** |
| `node --test tests/*.test.mjs`, Node 24.21.0 | **62/62 pasan**, ninguno omitido. |
| `node scripts/test-blog-build.mjs` | Pasa: alias MDX/Astro/TS a tres profundidades, colección, rutas, índice, home, RSS, sitemap, metadata, imágenes, TOC y CSS. El propio runner comprueba que no cambia los originales. |
| `tsc --noEmit --noUnusedLocals --noUnusedParameters` en la copia | Pasa. Complementa `astro check`; no sustituye el análisis de propiedades exportadas pero no utilizadas. |
| `npm audit --json`, consulta al registro | **2 paquetes vulnerables, ambos con nivel alto en npm**, 0 críticos; véase F05. El comando termina con código 1 por estos avisos. |
| Recorrido de los 58 HTML | Un H1 y un `main` por página; sin IDs duplicados ni saltos de nivel de encabezado; sin referencias ARIA/`for` inexistentes. |
| Enlaces y recursos | Ninguna ruta o ancla interna rota respecto del artefacto; ningún recurso JS/CSS/imagen referenciado desde el HTML falta. Los destinos absolutos del propio dominio se normalizaron **solo para comprobarlos**, sin ocultar F04. |
| Metadata | Títulos, descriptions existentes y canonicals existentes sin duplicados entre páginas. La home carece de description y canonical: F03. |
| JSON-LD | Todos los bloques emitidos son JSON parseable; cobertura y referencias de entidades revisadas. Sin domicilio antiguo, calle privada nueva, `streetAddress` ni `postalCode` en los schemas del artefacto. |
| Entornos e IDs | Sin `localhost`/`127.0.0.1` permanentes en HTML/JS/CSS/XML emitidos. Las 58 páginas contienen los tres IDs autorizados; no aparecen los IDs legacy descartados. |
| Prueba negativa del blog, exclusivamente temporal | Un artículo de prueba con fecha vacía, `## Contenido` y H1 HTML se publica con fecha de 1970, dos IDs `contenido` y dos H1. Su build también pasa sin advertencias: F12/F14. No forma parte del proyecto ni del build normal. |

Evidencia de ejecución conservada durante la sesión: `/tmp/full-audit-build.log`, `/tmp/full-audit-tests.log`, `/tmp/full-audit-blog-test.log`, `/tmp/full-audit-npm.json`, `/tmp/full-audit-crawl.json` y `/tmp/full-audit-probe.log`. Son archivos temporales, no artefactos que deban desplegarse.

### Qué no acredita esta auditoría

- **No hubo navegador operativo disponible en esta sesión.** No se atribuyen resultados de Network, cookies, capturas, lector de pantalla, Lighthouse ni Core Web Vitals a una revisión de código.
- Resolver una URL contra `dist` no demuestra su respuesta HTTP en Raiola. No se han cambiado ni probado los servidores de producción.
- No se han enviado formularios reales, llamadas, WhatsApp ni emails; tampoco se han descargado los SDK de medición para ejecutarlos.
- No se accedió a las cuentas GA4, Ads, Clarity, hosting o correo: no se acreditan destinos vinculados, redacción remota de datos, retención, contratos, entregabilidad ni permisos de esas cuentas.
- Los enlaces internos se verificaron íntegramente. No se hizo un rastreo indiscriminado de cada destino externo ni una nueva auditoría geográfica de todas las localidades.
- Las conclusiones de privacidad son una auditoría técnica y documental de implementación; los contratos y criterios jurídicos pendientes requieren revisión del responsable.

## 4. Hallazgos

### F01 · ALTO · Formulario operativo con el encargo de tratamiento de FormSubmit sin acreditar

**Archivos y líneas:** `src/data/contact.ts:10–11`; `src/utils/contactSubmission.ts:58–79`; `src/components/ContactForm.astro:45–49`; `docs/legal-audit.md:149–157`.

**Qué ocurre:** el formulario está conectado al endpoint real de FormSubmit. La auditoría legal previa y la confirmación del titular dicen que no hay un DPA acreditado; siguen pendientes identidad contractual, condiciones de encargo, países/subencargados y transferencias. La revisión actual de la [política oficial](https://formsubmit.co/privacy.pdf) y la [documentación](https://formsubmit.co/documentation) no resuelve esos extremos. No se afirma que el proveedor no pueda ofrecer un contrato por otro canal.

**Por qué importa e impacto:** al publicar, una consulta real enviaría nombre, medio de contacto y mensaje a ese proveedor. Informar al visitante de la incertidumbre o darle otro canal no acredita las condiciones necesarias para ese tratamiento. Es un **bloqueo documental antes de producción**, no un envío indebido observado durante las pruebas.

**Solución recomendada:** acreditar el contrato y las condiciones aplicables o decidir otro mecanismo de envío antes de habilitarlo en producción. Después, prueba controlada de activación y recepción. No resolverlo añadiendo una casilla de cookies o una aceptación genérica de privacidad.

**Riesgo de aplicar la solución:** medio; cambiar proveedor puede afectar validación, respuesta de éxito, entrega, antispam y textos legales. La decisión de proveedor/contrato corresponde al responsable.

### F02 · ALTO · Las URLs públicas dependen de reglas de hosting no incluidas en el artefacto Astro

> **Resolución de artefacto — 05/10/2026:** `public/.htaccess` se incorpora de forma exacta a `dist`, con contrato de URLs y regresiones verificados mediante tests y Apache local. Corregida la recursión de slash. La descripción original se conserva como historia. Solo queda el smoke test del entorno Raiola en un despliegue autorizado; detalles en [raiola-routing-audit.md](./raiola-routing-audit.md).

**Archivos y líneas:** `astro.config.mjs:7–10`; `public/.gitkeep:1` —directorio sin reglas de publicación—; `docs/blog-deployment-seo.md:15–25`. Evidencia de contraste, solo lectura: `../.htaccess:12–20`.

**Qué ocurre:** se generan archivos como `zonas/centro.html`, mientras navegación y canonical utilizan `/zonas/centro`. Las reglas que resuelven URL sin extensión y redirigen `.html` existen en el legacy, fuera de Astro, y **no se copian a `dist`**. Tampoco hay una estrategia cerrada dentro del artefacto para convivencia con URLs del blog todavía no migradas.

**Por qué importa e impacto:** subir únicamente `dist` a un alojamiento que no resuelva esas rutas puede producir 404, variantes duplicadas o pérdida de URLs históricas. El servidor actual podría mantener reglas equivalentes: **no se afirma que producción esté fallando ahora**. El riesgo se activa al sustituir el sitio o cambiar el document root. El [formato de build de Astro](https://docs.astro.build/en/reference/configuration-reference/#buildformat) controla archivos, no garantiza las reglas del servidor final.

**Solución recomendada:** acordar el contrato de publicación con Raiola, conservar o preparar las reglas necesarias y verificar por HTTP `/ruta`, `/ruta.html`, barra final, HTTPS, host canónico, URLs no existentes y artículos legacy pendientes. Documentar qué se conserva fuera de `dist` antes del reemplazo.

**Riesgo de aplicar la solución:** alto si se despliega sin ensayar: bucles 301, cambios de URL o eliminación accidental de contenido aún vigente. No cambiar a `format: 'directory'` como parche sin estudiar URLs y hosting.

### F03 · MEDIO · La home no emite meta description ni canonical

**Archivos y líneas:** `src/pages/index.astro:17`; `src/layouts/BaseLayout.astro:6–10,23–26`.

**Qué ocurre:** la home pasa únicamente `title`. El layout permite omitir los otros campos y los excluye del HTML. Es la única de las 58 páginas con ambas ausencias.

**Por qué importa e impacto:** la landing SEO/SEM principal carece de descripción editorial y señal canonical explícita. No implica desindexación automática, pero deja menos control sobre snippet y consolidación de variantes. El tipado y el build lo aceptan.

**Solución recomendada:** definir sus valores aprobados y añadir una comprobación sobre metadata del HTML de todas las rutas. Valorar requisitos del layout según tipo de página, sin introducir defaults genéricos que oculten errores.

**Riesgo de aplicar la solución:** bajo, con revisión SEO del texto y de la URL raíz exacta.

### F04 · MEDIO · 499 enlaces internos emitidos como URLs absolutas de producción

**Archivos y líneas:** `src/layouts/ServiceLayout.astro:12`; `src/components/MainNavigation.astro:6–21`; `src/utils/navigationHref.ts:2–7`; `src/data/navigation.ts`; `src/data/coverage.ts`; `src/data/services.ts:37`; `src/pages/index.astro:19,29`.

**Qué ocurre:** convertir enlaces internos depende de activar `internalNavigation`, cuyo valor por defecto es `false`. Hay datos comunes que aún contienen URLs de producción. El HTML normal contiene 499 ocurrencias en ocho páginas: home (98), amaestramiento (57), apertura (56), cambio (57), inteligentes (56), administradores (55), reparación (57) y Centro (63).

**Por qué importa e impacto:** enlaces de una página ya migrada pueden abandonar localhost o staging y abrir el legacy de producción, invalidando una revisión funcional y mezclando versiones. En el dominio final no son necesariamente enlaces rotos, pero incumplen la regla interna del proyecto y mantienen una dependencia innecesaria del entorno. El servicio de cerraduras inteligentes conserva además un `href` absoluto en los datos.

**Solución recomendada:** usar rutas internas como fuente común y retirar gradualmente la opt-in heredada donde todo está migrado; mantener absolutas las URLs de canonical/schema y enlaces externos legítimos. Repetir el rastreo del build.

**Riesgo de aplicar la solución:** bajo–medio; verificar que ningún destino aún legacy pierda acceso durante la convivencia.

### F05 · MEDIO · Dos dependencias transitivas tienen avisos de seguridad vigentes

**Archivos y líneas:** `package-lock.json:2670,2681,3031–3035,3517–3521`; `astro.config.mjs:8`; `package.json:15–24`.

**Qué ocurre:** `npm audit` identifica `devalue@5.9.2` y `http-cache-semantics@4.2.0`, transitivas de Astro, ambas con severidad alta en el registro. Para `devalue` agrupa seis avisos —filtración al serializar memoria, amplificación/agotamiento y otros casos—; para la caché, uno sobre reutilización entre usuarios.

**Por qué importa e impacto real:** hay deuda de seguridad en la cadena instalada. Se contrastó su uso: Astro emplea `devalue` en contenido y en funcionalidades de servidor, y `http-cache-semantics` en caché de imágenes remotas. Este sitio publica HTML estático, no usa sesiones/actions/SSR y no tiene imágenes remotas de visitantes. **No se ha demostrado un camino de explotación remota en las páginas desplegadas ni una filtración actual**; tampoco se debe ignorar el lockfile vulnerable o extenderlo a futuro SSR.

**Solución recomendada:** actualizar de forma dirigida y ensayar la cadena completa. El [aviso del mantenedor de devalue](https://github.com/sveltejs/devalue/security/advisories/GHSA-j22f-vq7h-c4qm) identifica 5.9.3 como corrección para el problema de memoria. Para la caché, [el aviso](https://github.com/advisories/GHSA-ch52-4w7c-c8xp) y [la incidencia del repositorio](https://github.com/kornelski/http-cache-semantics/issues/56) requieren revisar el estado de la solución: la ficha consultada no identifica versión corregida, aunque npm devuelve `fixAvailable: true`. No ejecutar `npm audit fix --force` a ciegas.

**Riesgo de aplicar la solución:** medio; posible regresión de compilación de contenido o assets. Repetir unitarias, integración MDX y build, y reevaluar el plugin de compatibilidad si cambia Astro.

### F06 · MEDIO · La protección frente a datos personales en URLs no es equivalente para Google y Clarity

**Archivos y líneas:** `src/lib/tracking/providers.ts:56–66,78–80`; `src/lib/tracking/config.ts:19–39`; `src/scripts/tracking.ts:83–86`.

**Qué ocurre:** Clarity se bloquea ante parámetros desconocidos o fragmentos no admitidos. Google se configura con el contexto nativo de la URL para conservar atribución; el primer `page_view` pasa `page_path`, pero no una política equivalente para `page_location`/referrer. Los eventos propios de contacto sí utilizan URL limpia.

**Por qué importa e impacto:** si se llega con datos personales en parámetros ajenos a la web —por ejemplo `?email=…`—, el SDK de Google podría recogerlos después del consentimiento. Es un **riesgo condicionado por la URL y los ajustes remotos**, no una filtración observada ni un defecto de los payloads propios. La [documentación de redacción de GA4](https://support.google.com/analytics/answer/13544947?hl=en) confirma la relevancia de tratar estos campos.

**Solución recomendada:** definir y probar una política para URLs con PII, junto con los ajustes de redacción aplicables en Google. Conservar el auto-tagging autorizado; no almacenar ni reenviar nosotros el valor bruto de `gclid`, ni eliminar indiscriminadamente la atribución. Puede bloquearse la carga en URLs inseguras, como ya se hace con Clarity, tras acordar los casos permitidos.

**Riesgo de aplicar la solución:** medio; una limpieza indiscriminada puede romper atribución o campañas. Requiere Network real y datos ficticios, no personales, para comprobar el resultado.

### F07 · MEDIO · La retirada de consentimiento puede tardar en propagarse a otra pestaña

**Archivos y líneas:** `src/scripts/tracking.ts:115–128,178–183`; `src/lib/tracking/providers.ts:23–34`.

**Qué ocurre:** cada pestaña mantiene su estado de proveedores. Relee la cookie al recuperar foco, hacerse visible, recibir `pageshow`, producir eventos propios o vencer un temporizador que puede espaciarse una hora. No existe notificación inmediata entre pestañas.

**Por qué importa e impacto:** retirar el permiso en una pestaña no detiene necesariamente el SDK que otra ya cargó hasta la siguiente sincronización. Los eventos propios fuerzan sincronización, pero no todos los eventos automáticos de los proveedores pasan por ese control. El retraso se deduce de la implementación; no se midió tráfico real de una segunda pestaña.

**Solución recomendada:** notificar cambios entre documentos, por ejemplo con `BroadcastChannel`, releer la cookie como autoridad y reutilizar la retirada existente. Mantener fallback para navegadores sin ese canal y cubrir dos pestañas, foco y expiración.

**Riesgo de aplicar la solución:** medio; una recarga en otra pestaña puede perder un formulario sin enviar. Debe considerarse expresamente al diseñar la sincronización.

### F08 · MEDIO · Falta integrar sitemap global y robots en la salida nueva

**Archivos y líneas:** `src/pages/blog/sitemap.xml.ts:4–11`; `docs/blog-deployment-seo.md:7–17`; `public/.gitkeep:1`.

**Qué ocurre:** el único sitemap generado es el parcial del blog, actualmente con `/blog/indice`. No hay `/sitemap.xml`, índice global ni `robots.txt` en `dist`. Los archivos legacy permanecen fuera del proyecto Astro y la documentación marca su integración como pendiente.

**Por qué importa e impacto:** un despliegue limpio de `dist` perdería esos recursos y no ofrecería un inventario actualizado de las páginas comerciales/locales. La ausencia de robots **no bloquea por sí misma el rastreo**, y el sitemap no es requisito para indexar; el defecto es de preparación y continuidad de la migración.

**Solución recomendada:** definir sitemap global automático o índice de sitemaps, integrar las URLs definitivas y declarar su ubicación en robots; comprobar respuesta HTTP y que no se incluyan borradores, fixtures o futuras publicaciones.

**Riesgo de aplicar la solución:** bajo–medio; una exclusión errónea en robots tendría impacto mayor que su ausencia. No copiar reglas legacy sin revisarlas.

### F09 · MEDIO · Los schemas referencian una imagen no incluida en Astro

**Archivos y líneas:** `src/data/centro.ts:12`; `src/data/doorOpening.ts:11`; `src/data/propertyManagement.ts:61`; misma URL en los otros siete productores de datos del negocio; `public/.gitkeep:1`.

**Qué ocurre:** 53 entidades de proveedor emitidas apuntan a `https://tucerrajerolocal.com/images/header/logo.png`. Ese recurso no existe en el artefacto generado ni se copia desde `public`.

**Por qué importa e impacto:** tras reemplazar exclusivamente por `dist`, la imagen estructurada dependerá de conservar un asset legacy fuera del nuevo proyecto. No se afirma que la URL actual de producción responda 404. No es una imagen rota visible en el diseño: está en el JSON-LD.

**Solución recomendada:** decidir un recurso de identidad válido y disponible, o retirar la propiedad si no procede; incluir su verificación en el rastreo de recursos de schema, no solo de `<img>`.

**Riesgo de aplicar la solución:** bajo. No requiere recuperar fotografías decorativas ni inventar un logo nuevo.

### F10 · MEDIO · El proveedor del negocio está duplicado y acoplado a una página de distrito

**Archivos y líneas:** `src/data/centro.ts:9–38`; `src/data/contact.ts:2–5,18–20`; `src/layouts/MunicipalLayout.astro:3,11`; `src/data/business.ts:1–7`; `src/data/arganzuela.ts:56`; `src/data/barajas.ts:53`; `src/data/carabanchel.ts:53`; `src/data/doorOpening.ts:7–35`; `src/data/propertyManagement.ts:55–68` y datos de los restantes servicios.

**Qué ocurre:** identidad, imagen, teléfono, email y horario estructurado se construyen en **10 módulos**. A su vez, contacto, municipios y múltiples distritos dependen de `centroProvider`. La fuente de email de todo el sitio termina siendo un archivo cuyo nombre y contexto son Centro, mientras `business` no contiene ese dato. También quedan horas repetidas en presentación.

**Por qué importa e impacto:** modificar un dato global obliga a localizar copias y a conocer dependencias editoriales no evidentes. La eliminación reciente de domicilio tuvo que abarcar múltiples productores. Hay variantes de tipo de entidad para el mismo negocio; una modificación parcial puede volver a crear inconsistencias. No se detectó un teléfono incorrecto actual.

**Solución recomendada:** una fuente de identidad comercial y un constructor/tipo de proveedor independiente de los distritos, manteniendo separados domicilio legal privado y cobertura. Las páginas deben seguir componiendo sus propios `Service`, área y contenido; no crear una plantilla editorial rígida.

**Riesgo de aplicar la solución:** medio por su alcance: comparar todos los JSON-LD antes/después y mantener `@id`, cobertura, rutas y datos correctos.

### F11 · MEDIO · La validación disponible no constituye una puerta de calidad integral

**Archivos y líneas:** `package.json:6–13`; `tests/trackingConsent.test.mjs:35–301`; `tests/trackingEvents.test.mjs`; `tests/contactSubmission.test.mjs`; `scripts/test-blog-build.mjs:12–13,130–150`.

**Qué ocurre:** `npm run build` solo ejecuta comprobación Astro y build. No hay scripts npm de test ni automatización de CI de Astro que encadene unitarias, integración y rastreo global. Las pruebas de consentimiento simulan los efectos de proveedores; no prueban su tráfico real. El runner de blog exige Node 24, mientras el mínimo declarado para el proyecto es Node 22.19.

**Por qué importa e impacto:** un build verde admite las ausencias de metadata, enlaces que salen a producción y los casos negativos reproducidos del blog. Tampoco acredita carga de un destino Google frente a otro, cookies reales, masking ni foco visual. No se critica que los tests unitarios usen dobles: falta el siguiente nivel de cobertura.

**Solución recomendada:** un comando de validación reproducible con versión Node documentada, tests existentes y comprobaciones del HTML completo; pruebas de navegador para navegación, formulario simulado y consentimiento. Añadir inspección manual controlada de SDK/cookies y revisión de cuentas antes de publicar. No enviar formularios reales desde CI.

**Riesgo de aplicar la solución:** bajo–medio; evitar tests frágiles ligados a texto literal y aislar tráfico externo. El coste de una pequeña suite dirigida es preferible a capturas de las 58 páginas por cada cambio.

### F12 · MEDIO · El schema editorial acepta fechas vacías o imposibles

**Archivos y líneas:** `src/content.config.ts:14–15`; `src/lib/blogRules.ts:25–28`; `src/layouts/ArticleLayout.astro:29–30,71`; `src/pages/blog/sitemap.xml.ts:9`.

**Qué ocurre:** `z.coerce.date()` convierte `null` en el inicio de 1970 y normaliza ciertas fechas imposibles. Reproducción en memoria: `null → 1970-01-01T00:00:00.000Z`; `"2026-02-31" → 2026-03-03T00:00:00.000Z`.

**Por qué importa e impacto:** un `publishDate:` vacío en YAML con `draft: false` puede publicarse y contaminar fecha visible, orden, RSS, schema y sitemap. **Se confirmó con un build temporal** que esa entrada se publica como 1970. El contenido real actual no contiene una entrada publicada afectada.

**Solución recomendada:** validar tipo/formato antes de coerción y comprobar calendario, sin admitir `null` o números como fechas editoriales. Añadir casos de schema y build negativos; mantener fechas YAML legítimas y la política UTC documentada.

**Riesgo de aplicar la solución:** bajo–medio; el cambio puede rechazar frontmatter ambiguo que antes pasaba, que debe corregirse expresamente y no normalizarse silenciosamente.

### F13 · MEDIO · El test integral del blog presupone que nunca habrá artículos reales publicados

**Archivos y líneas:** `scripts/test-blog-build.mjs:18,28–29,63–65,130–150`.

**Qué ocurre:** copia la colección real junto al resto de `src`, añade tres fixtures publicados y exige exactamente esos tres artículos en home, RSS y sitemap. Los fixtures tienen fechas 2001–2003. Un artículo real más reciente añade elementos al feed y desplaza un fixture de `LatestPosts`.

**Por qué importa e impacto:** al comenzar la publicación real, el test fallará aunque el comportamiento del sitio sea correcto. Actualmente pasa porque solo hay un borrador. No basta con cambiar el contador RSS: también se invalidan el orden, los enlaces de home y las expectativas XML.

**Solución recomendada:** aislar la colección temporal para las pruebas de fixtures, y validar el contenido real por separado, o calcular de manera explícita expectativas que incluyan ambos. Mantener la protección de los originales y la prueba de exclusión de borradores/futuros.

**Riesgo de aplicar la solución:** bajo, pero una corrección demasiado permisiva puede ocultar un filtrado de publicaciones incorrecto.

### F14 · MEDIO · Los encabezados del blog no se validan contra el documento completo

**Archivos y líneas:** `src/pages/blog/[...slug].astro:9–11`; `src/layouts/ServiceLayout.astro:18`; `src/layouts/ArticleLayout.astro:69,77–78`; `src/components/blog/ArticleToc.astro:4–9`.

**Qué ocurre:** `## Contenido` genera `id="contenido"`, que ya usa el `main`. El TOC enlaza sin namespace al mismo ID. La comprobación de H1 solo consulta `headings` del renderer y no detecta un `<h1>` HTML explícito.

**Por qué importa e impacto:** un artículo puede tener anclas ambiguas, TOC que lleva al inicio del `main` y un segundo H1. El build de prueba temporal pasó con **dos IDs `contenido` y dos H1**. Ninguna de las 58 páginas reales tiene ahora ese problema; es un defecto comprobado del flujo preparado para publicar.

**Solución recomendada:** coordinar un namespace o una validación de colisiones para headings y TOC; comprobar el DOM final para H1 e IDs, incluyendo HTML/MDX explícito. No prohibir arbitrariamente palabras habituales como «Contenido» para esconder la causa.

**Riesgo de aplicar la solución:** medio si ya existieran anclas públicas que hubiera que conservar; actualmente puede resolverse antes de migrar artículos reales.

### F15 · MEDIO · La promesa sobre quién realiza el trabajo contradice el modelo comercial confirmado

**Archivos y líneas:** `src/data/benefits.ts:11–14`; `src/pages/zonas/tetuan.astro:54`; contraste con `src/components/MunicipalityHero.astro` y el copy municipal de atención al responsable.

**Qué ocurre:** home y Tetuán afirman que el cliente habla con «el profesional que realizará el trabajo». La realidad confirmada es atención directa por el responsable, que puede coordinar puntualmente un colaborador. La mayor parte de las páginas recientes utiliza la formulación compatible con esa realidad.

**Por qué importa e impacto:** no es una preferencia de estilo: dos páginas publicadas en el build hacen una promesa más estricta que la propuesta comercial aprobada. Puede crear una expectativa incorrecta al contratar.

**Solución recomendada:** ajustar únicamente esas afirmaciones al responsable del servicio, manteniendo atención directa y sin intermediarios; no explicar innecesariamente la organización interna ni cambiar el resto del copy.

**Riesgo de aplicar la solución:** bajo, con aprobación editorial del titular.

### F16 · BAJO · Tipo de negocio obsoleto y decisión semántica pendiente para área de servicio

**Archivos y líneas:** `src/data/centro.ts:10,32–37`; `src/data/doorOpening.ts:9,31–35`; `src/data/propertyManagement.ts:59–68`; `src/layouts/MunicipalLayout.astro:11–21`.

**Qué ocurre:** hay 52 proveedores `ProfessionalService`, tipo [deprecado por Schema.org](https://schema.org/ProfessionalService), y uno `Locksmith`. La entidad compartida mantiene solo localidad/país, tras retirar correctamente la dirección privada antigua. Para varias páginas ambas variantes se refieren al mismo `@id` del negocio.

**Por qué importa e impacto:** el JSON es válido, pero la semántica no está normalizada y no se puede dar por acreditada elegibilidad de LocalBusiness en Google. Su [documentación](https://developers.google.com/search/docs/appearance/structured-data/local-business) solicita dirección física para esa presentación. Eso **no justifica publicar el domicilio legal como establecimiento visitable** ni significa que una dirección incompleta invalide todo Schema.org.

**Solución recomendada:** tomar una decisión expresa sobre la entidad de un negocio de área de servicio sin atención al público, usar tipos vigentes cuando proceda y preservar `Service`/`areaServed`. No inventar una dirección comercial, oficina, tienda, coordenadas o `hasMap`.

**Riesgo de aplicar la solución:** medio por semántica/SEO y alcance compartido; requiere decisión del responsable, no sustitución automática de propiedades.

**Resolución F16 — 05/10/2026:** cerrada tras la decisión semántica autorizada y la consulta de Schema.org y Google Search Central. Se sustituye la identidad ProfessionalService/Locksmith por una única Organization con el mismo `#negocio`, definida también en home. Los 52 servicios referencian esa identidad y mantienen cobertura contextual y horario mediante `hoursAvailable`; contacto continúa como ContactPage. Se retiran las 53 direcciones parciales sin publicar ningún domicilio ni simular sucursales. Los 46 ámbitos geográficos y los 48 breadcrumbs se conservan íntegros. `npm run validate`: **160/160 tests, 8/8 builds negativos, 58 páginas, 54 JSON-LD, 0 errores/warnings/hints**. El validador oficial Schema.org acepta el marcado con 0 errores/advertencias. Los cambios públicos se limitan a JSON-LD; no se despliega. La renuncia a elegibilidad LocalBusiness, los IDs, las fuentes y la comparación de todos los productores se documentan en [schema-service-area-business.md](schema-service-area-business.md). El hallazgo original anterior se conserva como historia.

### F17 · BAJO · Queda contenido legacy muerto dentro del objeto de apertura

**Archivos y líneas:** `src/data/doorOpening.ts:37–61`; `src/pages/servicios/apertura_de_puerta.astro:17` y usos de sus datos.

**Qué ocurre:** `doorOpening.sections` no tiene consumidores. Conserva texto descartado con tiempos, afirmaciones absolutas y explicación técnica antigua; la página utiliza los datos de guía y otros campos del objeto.

**Por qué importa e impacto:** no se publica ni aumenta el JS cliente actual, pero confunde la fuente editorial y facilita reintroducir accidentalmente claims ya rechazados. El tipado de propiedades exportadas no lo identifica como código muerto.

**Solución recomendada:** retirar ese campo tras comprobar referencias o conservarlo como documentación histórica claramente separada del dato de producción; el legacy original ya existe fuera de Astro.

**Riesgo de aplicar la solución:** bajo si se confirma el grafo de importaciones y se compara el HTML de apertura antes/después.

### F18 · BAJO · Guardar preferencias pierde el foco de origen del diálogo

**Archivos y líneas:** `src/scripts/tracking.ts:95–100,131–149,156–162`.

**Qué ocurre:** al guardar sin recarga se cierra el diálogo y después se fuerza foco en `main`. Si se abrió desde el footer, se pierde el retorno nativo al botón de preferencias. `preventScroll` puede mantener la vista abajo mientras el foco está al inicio del contenido.

**Por qué importa e impacto:** desorientación al continuar con teclado o lector de pantalla. Escape/cerrar por separado aprovecha el retorno nativo, por lo que comprobar solo Escape no detecta el caso de guardar.

**Solución recomendada:** conservar el disparador y devolverle foco cuando siga disponible; usar un destino alternativo solo si se acaba de ocultar el banner que contenía el control.

**Riesgo de aplicar la solución:** bajo; probar guardar, aceptar, rechazar, Escape, banner inicial y reapertura desde footer, con y sin retirada que recargue.

### F19 · BAJO · El resumen de errores puede anunciarse repetidamente mientras se escribe

**Archivos y líneas:** `src/components/ContactForm.astro:11–12`; `src/scripts/contactForm.ts:44–64,68–70`.

**Qué ocurre:** después del primer intento inválido, cada evento `input` reconstruye toda la lista dentro de un `role="alert"`, incluso si los errores pendientes no han cambiado.

**Por qué importa e impacto:** puede generar anuncios repetidos y molestos en tecnologías de asistencia. Los errores por campo y el foco inicial están bien resueltos; el problema es el patrón de actualización. El comportamiento exacto del lector de pantalla queda pendiente de navegador.

**Solución recomendada:** actualizar solo mensajes modificados y reservar el anuncio global para envío/estado relevante, manteniendo relaciones por campo y enlaces de foco.

**Riesgo de aplicar la solución:** bajo–medio; no silenciar los errores necesarios al intentar enviar. Validar con lector de pantalla.

### F20 · BAJO · El informe legal anterior describe como pendiente una corrección ya aplicada

**Archivos y líneas:** `docs/legal-audit.md:29,155`; contraste con todos los JSON-LD del build.

**Qué ocurre:** la documentación afirma que persiste el domicilio antiguo en otras páginas y recomienda buscarlo. Esta auditoría no encuentra ese domicilio en los schemas actuales: los proveedores conservan solo Madrid/ES y cobertura cuando corresponde.

**Por qué importa e impacto:** un futuro mantenimiento puede partir de un diagnóstico antiguo y volver a tocar direcciones o pensar que el bloqueo sigue abierto. Es una inconsistencia documental, no un domicilio antiguo todavía publicado por Astro.

**Solución recomendada:** añadir una nota fechada que cierre aquel pendiente y remita a la decisión semántica aún necesaria de F16, sin reescribir la historia de la auditoría legal.

**Riesgo de aplicar la solución:** bajo; no debe confundirse con aprobar contratos o publicar una dirección privada.

### F21 · MEJORA OPCIONAL · Algunos contenedores condicionan estilos internos de componentes anidados

**Archivos y líneas:** `src/styles/municipal.css:6–11,16–18`; `src/components/ServiceContentSection.astro:19–22`; `src/pages/municipios/las-rozas.astro:46–47`.

**Qué ocurre:** selectores descendientes aplican color, tipografía y espaciado a todos los `h3`, párrafos, enlaces o `strong` del contenido. Las Rozas ya necesita restaurar los colores del bloque de llave general con overrides locales.

**Por qué importa e impacto:** mover o reutilizar un componente puede alterar su aspecto por el contenedor, obligando a conocer sus clases internas. **No se afirma un problema de contraste actual en Las Rozas: hay una corrección local existente.**

**Solución recomendada:** cuando se amplíe el repertorio, limitar estilos editoriales a clases/zonas de prosa o exponer variantes deliberadas, y usar tokens donde aporten valor. No hacer ahora un refactor global por preferencia de estilo.

**Riesgo de aplicar la solución:** medio; cambiar especificidad puede afectar numerosas composiciones. Requiere revisión visual antes/después. Puede dejarse deliberadamente sin tocar.

## 5. Áreas auditadas y consideradas correctas

«Correcto» significa que se han revisado las condiciones indicadas; no extiende la garantía a cuestiones fuera de alcance o de navegador.

| Área | Resultado positivo comprobado | Límite o salvedad |
| --- | --- | --- |
| Arquitectura | SSG real, componentes Astro, layouts flexibles, páginas con composición propia. No hay framework cliente ni hidratación de UI comercial. | No conviene uniformar editorialmente municipios/distritos. |
| Tipado | Configuración strict, Props tipadas, tipos literales útiles para iconos/datos, `astro check` y comprobación adicional de símbolos locales sin uso limpias. No se hallaron `as any`/supresiones TS usadas para ocultar errores. | `Record<string, unknown>` no valida vocabulario de schema; validación de fechas/HTML tiene los límites F12/F14. |
| Imports/componentes | No se identificaron componentes de producción inequívocamente muertos. Los componentes editoriales se ejercitan en fixtures y tienen un uso futuro explícito. | Campo muerto concreto F17; no se recomienda borrar APIs reutilizables solo por tener pocos consumidores. |
| CSS/Tailwind | Integración Tailwind Vite funcional, estilos propios, grids con `minmax`, tamaños fluidos, breakpoints móviles, SVG y sin efectos pesados. | F21; overflow/contraste/zoom reales pendientes de navegador. |
| JS propio | Dos bundles emitidos: base/consentimiento/navegación, 10.235 bytes (~4.219 gzip); contacto, 4.389 bytes (~1.967 gzip), solo donde se usa. | Tamaño no equivale a medición de INP/LCP; los SDK consentidos no están incluidos en esas cifras. |
| Rendimiento estático | HTML mayor: home, ~79 KB sin comprimir. CSS base ~24 KB (~5,7 KB gzip). Sin fuentes remotas, frameworks de hidratación o fotografías decorativas. | No hay evidencia para exigir más partición de bundles o reescribir CSS; faltan métricas de red y dispositivo real. |
| Semántica | Los 58 documentos tienen `lang="es"`, H1 único, un `main`, IDs no duplicados y jerarquía sin saltos. Las relaciones ARIA y labels comprobadas resuelven. | No es una auditoría WCAG completa; los artículos futuros requieren F14. |
| Accesibilidad de patrones | Skip link, enlaces reales para CTAs, iconos decorativos ocultos, labels de campos, errores asociados, acordeones nativos y diálogo nativo. | F18/F19 y pruebas con teclado/lector de pantalla. |
| Navegación | Todos los enlaces internos y sus fragmentos tienen destino en el artefacto; footer legal apunta a las tres rutas existentes. | F04 y resolución HTTP de F02. |
| SEO de rutas migradas | Slugs de distritos/municipios conservados; metadata específica en 57 de 58 HTML; canonicals presentes coherentes con la ruta y host definido. | F03, sitemap global pendiente y sin comprobación de Search Console. |
| Datos estructurados | JSON parseable; 21 áreas de distrito y 25 ciudades municipales; entidades de servicios y breadcrumbs enlazadas. No se reintrodujo el domicilio como local visitable. | F09/F10/F16. No se inventa FAQPage o rich result para todas las FAQs. |
| Imágenes y assets | Ninguna referencia de recurso HTML local falta. Blog usa `astro:assets`, dimensiones, `sizes`, formatos optimizados y alt obligatorio para portada. Fixtures no se publican. | F09 afecta a una URL de schema, no a `<img>`. |
| Seguridad del HTML | `set:html` procede de datos locales de confianza/MDX editorial; no se encontró flujo desde campos del formulario hacia HTML sin escapar. Serialización de JSON-LD/config escapa `<`. | MDX es código de confianza del repositorio, no un formato apto para aceptar subidas de terceros sin aislamiento. |
| Variables de entorno | `.env` ignorado, ejemplo sin secretos, validación de formato de IDs y comportamiento cerrado ante IDs ausentes o inválidos. No se encontraron secretos en el bundle. | Los IDs `PUBLIC_*` son públicos por diseño; configurar el hosting requiere rebuild y comprobación. |
| Consentimiento | Sin decisión/rechazo no hay carga explícita de proveedores en la lógica propia; categorías separadas; una carga de Google compartida y configuración por destino; retirada detiene el controlador y recarga. | Verificación por dobles y fuente, no Network real; F06/F07. |
| Persistencia | Cookie versionada, elección explícita, 365 días, `SameSite=Lax`, `Secure` en HTTPS; caducidad/errores invalidan permisos. Fallo de guardado bloquea permisos antiguos con mecanismos de respaldo. | Almacenamiento real entre navegadores y pestañas requiere prueba. |
| Eventos/atribución | Payloads de contacto limitados, sin valores de campos ni destino/PII; sin User-ID propio; no copia propia del bruto de `gclid`; auto-tagging nativo conservado. Personalización denegada. | Contexto automático de proveedores y ajustes de cuentas no auditados, F06. |
| IDs usados | GA4 `G-7Z7DRY8V01`, Ads `AW-11297998145`, Clarity `yreuixuypu`; ausentes `G-G2SV4VB9PJ` y `GT-*` legacy en el artefacto. | No se han modificado etiquetas externas ni destinos vinculados desde Google. |
| Formulario | Independiente de aceptación analítica; validación de nombre/mensaje y teléfono o email; honeypot; límite de espera; no reenvío automático; éxito solo tras JSON positivo; conserva datos ante fallo. | F01 y prueba real de entrega pendiente. Sin JS ofrece canales alternativos y deja el envío deshabilitado de forma explícita. |
| Legales | Tres páginas con rutas históricas, identidad central confirmada, domicilio legal sin invitación a acudir, categorías de cookies coherentes, información de formulario separada de cookies. No se inventa DPA. | Contratos, retención efectiva, proveedores y revisión jurídica pendientes; F20 documental. |
| Blog | Slug explícito y validado, reservados/duplicados rechazados, borradores por defecto, exclusión consistente de futuros, preview noindex, selección estable, RSS/sitemap parcial correctos. | F12–F14 y validación previa a incorporar contenido real. |
| Workaround MDX | Limitado a build y wrapper esperado, conserva posiciones/propagación; no suprime indiscriminadamente warnings. Pruebas positivas y negativas. | Reevaluar en una actualización de Astro; no retirarlo por considerarlo una abstracción innecesaria. |

## 6. Duplicación y abstracciones: qué sí y qué no cambiaría

La duplicación problemática es la de **identidad y schema global** (F10), el campo legacy sin uso (F17) y los opt-ins de navegación de una migración ya avanzada (F04). Hay una consecuencia concreta en cada caso.

No se ha confundido con defectos la repetición razonable de teléfono, CTAs o servicios en landings distintas. La auditoría del orden y los componentes de todas las páginas muestra variación real, especialmente municipal. Tampoco se recomienda reemplazar contenido independiente por arrays sobre una estructura fija.

Los componentes de diagramas, comparativas y listas tienen funciones diferentes. Los helpers de blog y el controlador de proveedores aportan reglas comunes y permiten pruebas aisladas; no son abstracciones prematuras solo por su tamaño. El coste de CSS/JS propio no justifica, con la evidencia actual, microfragmentación o eliminación de funcionalidades.

## 7. Los diez problemas prioritarios

| Orden | Hallazgo | Acción prioritaria |
| ---: | --- | --- |
| 1 | F01 · FormSubmit sin encargo acreditado | Resolver contrato/proveedor antes de recibir consultas de producción por ese canal. |
| 2 | F02 · Publicación de URLs sin cerrar | Ensayar en hosting las reglas, variantes y conservación de rutas legacy. |
| 3 | F03 · SEO incompleto de home | Description y canonical aprobados, con comprobación del artefacto. |
| 4 | F04 · Navegación que abandona el entorno | Normalizar rutas internas de las ocho páginas afectadas y datos compartidos. |
| 5 | F05 · Dependencias con avisos | Actualización dirigida o decisión documentada sobre exposición y mitigación, sin `--force`. |
| 6 | F06 · PII potencial en URL para Google | Definir política y verificar redacción/Network sin romper atribución autorizada. |
| 7 | F07 · Retirada entre pestañas | Sincronización y prueba de bloqueo efectivo en más de un documento. |
| 8 | F08 · Sitemap/robots globales | Integrarlos en la estrategia final de publicación. |
| 9 | F09 · Imagen estructurada ausente | Asegurar asset válido o retirar la propiedad de forma coherente. |
| 10 | F11 · Validación incompleta por build | Establecer comando verificable y completar pruebas reales de consentimiento/contacto/navegación. |

Antes de producción resolvería los puntos anteriores y las afirmaciones comerciales de F15; decidiría también la representación semántica de F16. Los contratos, retención y cuentas externas deben quedar acreditados, no asumidos. Los defectos F12–F14 deben corregirse **antes de publicar el primer artículo real**, aunque el sitio comercial pudiera lanzarse sin migrar aún el blog. F18/F19 son mejoras acotadas de accesibilidad recomendables en ese mismo cierre.

## 8. Qué dejaría deliberadamente sin tocar

- Diseño, composiciones aprobadas y orden editorial independiente de cada distrito/municipio.
- SSG, ausencia de frameworks cliente y organización flexible de layouts.
- Componentes editoriales sin artículos públicos todavía: los fixtures prueban una capacidad solicitada, no código accidental abandonado.
- Plugin de compatibilidad mientras la versión instalada lo necesite; revisarlo al actualizar, no borrarlo por estética.
- El sistema prudente de error y éxito de formulario; el rechazo de respuestas ambiguas es deliberado, aunque la entrega deba probarse después.
- Auto-tagging nativo y separación de categorías autorizada. No incorporar conversiones, remarketing, IDs legacy o snippets fuera del consentimiento.
- Dirección legal fuera del schema de local visitable. Una decisión SEO no autoriza a crear una tienda ficticia.
- F21: no haría ahora un refactor global de CSS sin evidencia visual adicional y pruebas de regresión.
- Paginación/buscador de blog, framework de diseño, CMS, SSR, nuevas dependencias o generadores masivos: no hay necesidad demostrada en el estado actual.

## 9. Auditoría de navegador y despliegue pendiente

Esta parte queda **sin ejecutar**, no aprobada implícitamente por la revisión estática.

1. **Matriz visual:** home, un servicio, B2B, Centro/Moncloa, Getafe, un municipio con diagrama, contacto, una legal y artículo con fixtures. Escritorio 1280/1440, móvil 320/390/768, zoom 200–400 %, textos ampliados; comprobar overflow, menús abiertos, diagramas, tablas, índices, footer y banner. Extender al resto de páginas si aparece un patrón defectuoso.
2. **Accesibilidad:** tabulación, skip link, navegación/accordions con teclado, foco visible, Escape, guardar preferencias desde footer/banner, mensajes del formulario con lector de pantalla, contraste calculado y objetivos táctiles. En particular F18/F19.
3. **Consentimiento con Network/Application:** primera visita, rechazo, analítica sola, publicidad sola, ambas, retirada y cambio parcial, persistencia, cookie inválida, almacenamiento bloqueado, expiración y **dos pestañas**. Comprobar requests y cookies, no solo presencia de scripts. Verificar masking de Clarity y que no aparezcan destinos no autorizados por configuración de cuenta.
4. **Formulario sin envío real:** interceptar respuestas en navegador para éxito, fallo HTTP, activación pendiente, timeout y doble clic; conservar texto y canales alternativos. Después de resolver F01, solo una prueba real expresamente autorizada para verificar buzón y entrega.
5. **Hosting:** respuestas y redirecciones de URLs históricas, `.html`, barras finales, HTTPS/www, 404 reales, Content-Type de XML/assets, compresión/caché y cabeceras de seguridad. No se puede afirmar CSP/HSTS o su ausencia efectiva leyendo únicamente Astro.
6. **Rendimiento:** LCP/CLS/INP y waterfall en móvil, antes y después del consentimiento. Las cifras de bundle no incluyen descarga/ejecución de proveedores ni acreditan Core Web Vitals.
7. **Cuentas y privacidad:** comprobar redacción de datos, destinos Google vinculados, Enhanced Measurement, retención GA4, almacenamiento real Ads/Clarity, contratos y plan de correo. No afirmar que esas opciones están configuradas a partir del código cliente.

## 10. Decisiones humanas pendientes

- FormSubmit: acreditar condiciones o escoger alternativa; contratación efectiva de hosting/correo y transferencias aplicables.
- Representación del negocio de área de servicio en schema, preservando la privacidad del domicilio.
- Plan de sustitución de producción, conservación del legacy no migrado y reglas de rutas.
- Política de parámetros potencialmente personales para proveedores y ajustes remotos de las cuentas.
- Retención efectiva y revisión jurídica de procedimientos, especialmente los puntos ya documentados en `legal-audit.md`.

No se ha iniciado ninguna corrección. El proyecto original conserva el estado que tenía antes de la auditoría; el informe separa defectos actuales, riesgos de publicación, fallos latentes reproducidos y comprobaciones que necesitan navegador o decisiones externas.
