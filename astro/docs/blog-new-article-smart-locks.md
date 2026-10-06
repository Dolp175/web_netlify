# Nuevo artículo evergreen: cerraduras inteligentes

## Alcance y conservación del trabajo anterior

Fecha de investigación y redacción: **04/10/2026**. Se continúa exclusivamente en `/Users/jordi/.codex/worktrees/blog-amaestramiento/web_netlify/astro`.

No se publica, integra ni despliega. El artículo `src/content/blog/amaestramiento-de-llaves.mdx` y su documentación quedan intactos, comprobados por SHA-256 frente a la instantánea tomada al inicio de esta segunda tarea. También se conserva el resto de la base del worktree, que ya incorporaba la arquitectura sin confirmar copiada del repositorio principal durante la tarea anterior. No se vuelve a sincronizar con ese checkout ni se modifican sus archivos.

Solo se añaden:

- `src/content/blog/cerraduras-inteligentes-guia.mdx`
- `docs/blog-new-article-smart-locks.md`

Antes de redactar se revisaron `AGENTS.md`, `docs/blog-architecture.md`, `docs/blog-deployment-seo.md`, la página `/servicios/cerraduras_inteligentes` y sus datos `smartLock.ts` / `smartLockGuide.ts`, el artículo de amaestramiento y las APIs editoriales existentes. No se cambian layouts, componentes, estilos, dependencias ni arquitectura.

## Decisión editorial y SEO

- **Title:** Cerraduras inteligentes: qué debes saber antes de instalar una.
- **Slug:** `cerraduras-inteligentes-guia`.
- **Ruta prevista:** `/blog/cerraduras-inteligentes-guia`.
- **seoTitle:** Cerraduras inteligentes: guía antes de instalar una.
- **Description:** Qué comprobar en tu puerta, qué funciones necesitan Internet y cómo prever fallos de batería, permisos y soporte antes de elegir una cerradura inteligente.
- **Categoría:** `Cerraduras`.
- **publishDate:** `2026-10-04`, fecha editorial válida del borrador; revisar antes de una publicación autorizada, no acredita publicación efectiva.
- **draft:** `true`, explícito.
- **toc:** `true`.
- **Word count:** **2.436 palabras** del texto renderizado de `.article-prose`, incluidos H2/H3, comparación y sus rótulos. Excluye H1, description, TOC duplicado, metadata, navegación y footer. Criterio: palabras Unicode, con guiones/apóstrofos internos; no numeración de listas.

Intención de búsqueda: entender opciones, compatibilidad, dependencias, riesgos y mantenimiento antes de decidir si instalar una cerradura inteligente. Se contrastaron resultados para guías y decisiones previas, no solo rankings de productos. No se dispone de volúmenes, Search Console ni resultados SEO medidos.

Se conserva el slug preferido: corto, sin año, ciudad ni marca, y sin conflicto en la colección. «Guía» diferencia la intención del servicio `/servicios/cerraduras_inteligentes`, cuya finalidad es comercial y local. El artículo no emplea «instalación en Madrid» como objetivo, no replica pasos de contratación, no presenta catálogo ni CTA repetidas. El enlace al servicio aparece tras la lista de comprobación.

Estructura diseñada antes de redactar: decisión sobre qué se cambia en la puerta → compatibilidad física → métodos de entrada → dependencias de conexión → fallos cotidianos → mantenimiento digital y privacidad → casos en los que elegir o descartar → comprobación previa y FAQ. La apertura parte de la continuidad de acceso; no reutiliza el escenario de permisos del artículo de amaestramiento ni su organización por tipos de inmuebles en H3.

Se utiliza únicamente `EditorialComparison`, mediante el alias existente, con dos enfoques de instalación. La alternativa tradicional y el cilindro electrónico se explican alrededor del componente para no crear una falsa división exhaustiva. La lista final es Markdown, sin componente nuevo ni imágenes artificiales.

## Estructura H2/H3

```text
H2 Qué estás cambiando realmente en tu puerta
H2 Compatibilidad y seguridad mecánica: la primera comprobación
H2 Elige cómo entrarás, no cuántas funciones anuncia
  H3 Móvil, PIN, huella y tarjetas
  H3 Acceso remoto, permisos temporales y registros
H2 Qué funciona sin Internet y qué depende de la nube
  H3 Bluetooth, Wi-Fi, Thread y Matter sin confundirlos
H2 Qué pasa sin batería o sin teléfono
  H3 Si se agota la batería de la cerradura
  H3 Si el móvil se queda sin batería o se pierde
H2 Seguridad digital y privacidad que puedas mantener
  H3 Actualizaciones y final del soporte
  H3 Cuentas, autenticación y permisos compartidos
  H3 Datos locales, registros y terceros
H2 Situaciones en las que aporta valor y otras en las que no
H2 Lista de comprobación antes de comprar o instalar
H2 Dudas frecuentes antes de decidir
  H3 ¿Todas necesitan Wi-Fi?
  H3 ¿Cerrar desde la aplicación garantiza que la puerta quedó cerrada?
  H3 ¿Puedo mantener mi llave de siempre?
  H3 ¿Basta con cambiar la contraseña para retirar un acceso?
```

9 H2 y 12 H3, 21 destinos del TOC. Las etiquetas de la comparación no generan encabezados artificiales.

## Fuentes y afirmaciones sustentadas

Fuentes primarias consultadas el **04/10/2026**. Se distinguen hechos documentados de criterios editoriales. Se utilizan manuales y soporte para conocer posibilidades y límites, sin trasladar promesas comerciales al conjunto de cerraduras inteligentes. No se afirma que todas incluyan todas las funciones, ni se atribuye experiencia con marcas al negocio.

| Fuente | Afirmaciones que sustenta | Alcance y cautelas |
| --- | --- | --- |
| [NCSC: Smart devices — using them safely in your home](https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home) | Comprobar soporte antes de comprar, recibir actualizaciones, proteger cuentas, usar 2FA disponible y limitar funciones remotas innecesarias. | Organismo oficial británico; guía revisada en 2024, consultada en 2026. Se aprovechan prácticas técnicas, no se trasladan leyes británicas a España. No identifica una cerradura concreta como vulnerable. |
| [NCSC: Protecting your devices](https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/protecting-your-devices) | Protección del teléfono, actualización de aplicaciones y sustitución de software sin soporte. | Recomendaciones generales, adaptadas a usuarios que administran accesos. |
| [CSA: Matter FAQ](https://csa-iot.org/all-solutions/matter/matter-faq/) | Matter permite interoperabilidad y conectividad local; utiliza redes como Thread/Wi-Fi; el control fuera de casa requiere un controlador conectado adecuado. | No se equipara el logotipo Matter a compatibilidad de todas las funciones con todos los ecosistemas. No se atribuye funcionamiento sin alimentación a un controlador local. |
| [Thread Group: qué es un Border Router](https://threadgroup.org/Newsroom/Blog/what-is-a-thread-border-router-and-how-is-it-different-from-a-hub-or-a-bridge) | Diferencia entre Thread y el dispositivo que comunica esa red con otras redes. | Explicación conceptual sin configuración inalámbrica, versiones o recomendaciones de hubs concretos. |
| [Yale: preguntas frecuentes de Linus L2](https://yalehome.es/es/supporto/assistenza-prodotti/serrature-smart/linus-l2/faq-6617ba72f3dd4/) | Una adaptación puede requerir sustituir cilindro; batería dependiente del uso y esfuerzo; teclado accesorio; comunicación local y remota distintas. | Producto usado solo para contrastar posibilidades técnicas, no mencionado en el artículo ni recomendado. Se omiten autonomía, tiempos de montaje y porcentajes comerciales. |
| [Nuki: batería agotada](https://help.nuki.io/hc/en-001/articles/14838368305553-What-happens-when-the-Smart-Lock-batteries-are-empty) | Al agotarse la batería cesan órdenes electrónicas; existencia de alternativa mecánica en ese diseño y necesidad de función de emergencia del cilindro para el uso descrito. | No se generaliza la disponibilidad de llave de respaldo ni un estado universal ante fallo. No se detallan métodos operativos de apertura. |
| [Nuki: 5 myths about smart locks](https://nuki.io/en/blog/smart-access/5-myths-about-smart-locks) | Ejemplo de comunicación Bluetooth local que no necesita Internet para abrir; distinción entre funcionamiento local y cuenta cloud. | Fuente de fabricante y tono promocional: no se adoptan sus garantías de seguridad ni se promete que todos los productos funcionen igual. |
| [Nuki Web: funciones y ajustes](https://help.nuki.io/hc/en-001/articles/360019965058-Nuki-Web-features-settings) | Permisos de usuarios, administración diferenciada, registros, integraciones y 2FA de la cuenta web. | Sirve para explicar controles disponibles, no para afirmar que el 2FA proteja cada apertura local ni que una cuenta única gestione cualquier medio externo. |
| [Nuki Web: seguridad y privacidad](https://help.nuki.io/hc/en-001/articles/360019849217-Security-and-privacy-in-Nuki-Web) | Un sistema puede mantener credenciales locales y guardar cuenta/actividad en servidores; vincular la nube cambia qué datos se almacenan fuera. | No se generalizan plazos ni ubicación de almacenamiento, ni se reproduce la garantía comercial de cumplimiento legal. |
| [Nuki: datos de una copia de seguridad](https://help.nuki.io/hc/en-001/articles/24435790812817-Information-saved-in-a-backup) | Ejemplo de huellas guardadas en un lector, no intercambiables con registros o datos de cuenta. | El artículo pregunta por el lugar de almacenamiento; no asegura almacenamiento local para todos los lectores. |
| [Yale: YDM3109A](https://www.yalehome.com/ph/en/products/yale-smart-locks/yale-mortise-locks/ydm3109a) | Existencia de cerraduras que sustituyen el conjunto, con tags y alternativa de alimentación de emergencia. | Ejemplo documental de otro mercado, no propuesta compatible con puertas españolas. No se nombra el modelo en el artículo ni se dan pasos para alimentar/abrir. |
| [Nuki: gestión de dispositivos](https://help.nuki.io/hc/en-001/articles/360019967438-Manage-your-devices-via-Nuki-Web) | Diferencia entre accionar la cerradura y consultar el estado abierto/cerrado de un sensor de puerta. | No se interpreta el historial de una credencial como prueba de presencia o identidad de cada persona. |

La [guía IoT de INCIBE](https://www.incibe.es/sites/default/files/contenidos/guias/doc/guia-de-seguridad-iot.pdf) se localizó mediante fragmentos indexados (actualizaciones y soporte); su descarga con el lector web falló. No se presenta como documento íntegramente leído ni como soporte exclusivo: se contrastaron esas recomendaciones con NCSC, accesible en su totalidad. No se usaron rankings comerciales, foros de usuarios ni resultados sobre vulneración como base técnica.

### Síntesis editorial y límites

- La elección entre adaptación, cilindro electrónico, sustitución y mantener el sistema tradicional depende de compatibilidad y uso. No es una clasificación de calidad.
- La electrónica gestiona autorizaciones; no refuerza automáticamente cilindro, escudo, cerradura, puerta, marco o instalación. La revisión del conjunto es criterio editorial coherente con la página del servicio.
- Perder Internet, apagar el router y perder un servicio cloud son fallos diferentes. Se pide verificar cada función, no se promete independencia universal de la nube.
- Riesgo teórico, características verificadas y buenas prácticas se explican por separado. No se atribuyen ataques a modelos ni se incluyen técnicas de bypass, explotación o manipulación.
- Registros identifican operaciones/credenciales dentro de lo que documenta cada sistema; no prueban cuántas personas entraron. Esta limitación es una inferencia editorial explícita sobre el significado del registro, no una prestación del fabricante.
- Pérdida del teléfono: protegerlo y retirar autorizaciones son tareas diferentes. Cambiar contraseña puede no retirar PIN, tarjetas o permisos de otros ecosistemas; se remite al procedimiento del producto, sin pasos técnicos.
- Los casos de vivienda, familia, cuidadores, alquiler, segunda residencia, oficina y comunidad son conceptuales, no clientes ni instalaciones reales.
- No se incluyen precios, estadísticas, autonomías prometidas, plazos, certificaciones ni recomendaciones de marcas por experiencia del negocio.

## Productos y ecosistemas mencionados

**Ningún modelo ni marca de cerradura en el artículo.** No hay catálogo ni recomendación comercial. Los productos identificados en las fuentes sirven exclusivamente como evidencia de enfoques distintos; no se afirma disponibilidad comercial local ni se propone su compra. Se mencionan Bluetooth, Wi-Fi, Thread, Matter, Apple Home, Google Home y Alexa para explicar compatibilidad y dependencias, sin prometer integraciones concretas.

## Enlaces internos

- `/servicios/cambio_de_cerradura`: cuando la prioridad es resistencia mecánica.
- `/servicios/amaestramiento_de_bombillos`: alternativa con permisos estables en oficinas pequeñas.
- `/servicios/cerraduras_inteligentes`: valoración del servicio después de preparar necesidades.
- `/presupuesto/contacto`: consulta previa de compatibilidad.

Los cuatro destinos existen en el build. No se enlaza al artículo de amaestramiento porque sigue en borrador y no tendrá ruta pública. No se modifica su metadata ni su contenido para crear un enlace recíproco.

## Validación

Desde este worktree, con Node **24.19.0**, sin cambiar versiones ni dependencias:

```sh
PATH=/Users/jordi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run validate
```

Resultado: **código 0 — VALIDACIÓN COMPLETA CORRECTA**.

- 147 pruebas unitarias superadas.
- Astro check y build: 0 errores, 0 warnings y 0 hints; 58 páginas públicas.
- Validación del artefacto: HTML, metadata, rutas, anclas, assets, schema, sitemap global de 58 URLs y robots correctos.
- Integración del blog: alias, MDX, metadatos, TOC, imágenes, CSS, índice, LatestPosts, RSS y sitemap correctos.
- Los ocho builds negativos siguen fallando por su motivo esperado: publishDate vacío, fecha YAML imposible, updatedDate vacío, H1 Markdown, H1 HTML, H1 MDX, IDs explícitos duplicados y colisión Markdown/HTML.
- Vista previa real del nuevo MDX con `draft: true`, aviso editorial y `noindex, nofollow`. H1 único, IDs sin duplicados y los 21 enlaces del TOC apuntan a sus 21 H2/H3. Navegación de ancla probada en navegador.
- Revisión visual a 1280 y 390 px: comparación en columnas/apilada y sin desbordamiento horizontal de página.
- Comparación SHA-256 de **todos los archivos de dist**, antes/después: ninguna adición, eliminación ni modificación. Por tanto, ninguna página pública cambia, tampoco CSS, RSS, sitemaps o robots.
- El nuevo slug queda fuera de `/blog/indice`, LatestPosts de la home, RSS, sitemap parcial y global. No se genera su HTML individual.
- La fuente de amaestramiento conserva exactamente su hash anterior; no se publica ninguno de los dos artículos.
- Log local: `/tmp/smart-locks-validate.log`. Manifiestos de comparación: `/tmp/smart-locks-before-source.json` y `/tmp/smart-locks-before-public.json`.

## Antes de una eventual publicación autorizada

1. Revisar fecha editorial y aprobar el texto manteniendo mientras tanto `draft: true`.
2. Revalidar fuentes de soporte, compatibilidad de ecosistemas y privacidad, especialmente si se incorporan modelos: comprobar versión, mercado y disponibilidad en ese momento.
3. Mantener condicionadas las funciones offline, bajas de credenciales y respaldo físico al producto e instalación; no sustituirlas por promesas universales.
4. Si se añade un enlace al otro artículo, confirmar primero que está publicado y que su ruta existe en producción.
5. Tras una integración futura expresamente autorizada, trasladar solo los dos archivos de esta tarea sobre la arquitectura entonces vigente y repetir la validación. No mezclar la instantánea heredada con cambios del otro agente.

No hay publicación, merge, push ni despliegue como parte de esta tarea.
