# Nueva entrada: qué es un bombín o bombillo de cerradura

Fecha: 23 de octubre de 2026. Base de trabajo: `877abf8a25d871c572663f9e7ea422f8f9b1fba7`, Git limpio antes de esta tarea. Node 24.21.0.

## Alcance

Una entrada informativa nueva, una ilustración original, su incorporación explícita al contrato SEO y esta nota. No se modifican los ocho artículos anteriores, componentes, layouts, estilos, servicios, páginas locales, configuración, dependencias, tracking, consentimiento, Clarity ConsentV2, formulario, favicon ni Apache. No se ejecuta `release:pack`, no se crea RC ni se despliega.

## Inspección editorial previa

Se revisaron los ocho artículos reales, el borrador de ejemplo, `content.config.ts`, `ArticleLayout`, `ArticleToc`, los cinco componentes de `blog/editorial`, los estilos del artículo, las reglas del blog y sus consumidores: índice, LatestPosts, relacionados, RSS, sitemaps y contrato de rutas publicadas.

La intención nueva es entender qué pieza es el cilindro y cuándo revisarla o sustituirla. La selección de modelos, certificaciones y diferencias especializadas permanece en «Mejores bombines»; la evaluación del conjunto de la puerta permanece en el pilar de puertas. No se añaden rankings, marcas ni párrafos comerciales intercambiables con las landings.

## Metadata y publicación

- **H1:** ¿Qué es un bombín o bombillo de cerradura? Tipos, seguridad y cuándo cambiarlo
- **Slug y ruta:** `/blog/que-es-bombin-bombillo-cerradura`, libre antes del cambio.
- **Title SEO:** Qué es un bombín o bombillo: tipos, seguridad y cambio
- **Description y resumen del índice:** Qué es un bombín o bombillo, cómo se diferencia de la cerradura y qué tipos existen. Aprende qué revisar sobre seguridad, compatibilidad y sustitución.
- Description: **151 caracteres**; única en el artefacto.
- **Canonical:** `https://tucerrajerolocal.com/blog/que-es-bombin-bombillo-cerradura`.
- **Fecha:** `2026-10-23`; sin fecha de modificación artificial.
- **Categoría:** Cerraduras. `draft: false`, `toc: true`, `related: true`.
- **Extensión:** **1926 palabras** en `.article-prose` renderizado; incluye componentes, leyenda, FAQ y CTA, excluye cabecera, TOC, relacionados y navegación.
- **Schema:** un bloque JSON-LD generado por el layout existente, con `BlogPosting` y `BreadcrumbList`. No se escribe schema manual ni se añaden tipos.
- El blog **no dispone de un mecanismo FAQPage**. Las cinco preguntas se presentan mediante H3 y respuesta visible, como los artículos existentes; no se introduce infraestructura nueva por este artículo.

## Estructura definitiva

Un único H1, 15 H2 y 7 H3:

- ¿Qué es exactamente un bombín o bombillo?
- ¿Cómo funciona un bombín de cerradura?
- Partes principales de un bombín
- Diferencia entre cerradura, bombín y escudo
- Tipos de bombines de cerradura
  - Según su forma
  - Según cómo se utilizan
- ¿Qué es un bombín de seguridad?
- ¿Para qué sirve un escudo protector?
- ¿Cómo saber si tu bombín es seguro?
- ¿Cuándo conviene cambiar el bombín?
- ¿Se puede cambiar el bombín sin cambiar la cerradura?
- Cómo saber qué medida de bombín necesita una puerta
- Errores frecuentes al comprar un bombín
- ¿Puedo cambiar el bombín yo mismo?
- Cambio de bombín y cerrajero en Madrid
- Preguntas frecuentes sobre bombines y bombillos
  - ¿Cuánto dura un bombín de cerradura?
  - ¿Qué bombín es más seguro?
  - ¿Un bombín con pomo es lo mismo que uno de doble embrague?
  - ¿Tengo que cambiar también el escudo?
  - ¿Cuánto tarda un cerrajero en cambiar un bombín?

## Componentes reutilizados

- `ArticleLayout`: cabecera, metadata, canonical, BlogPosting, breadcrumbs y relacionados.
- `ArticleToc`: índice automático de los 22 H2/H3, con IDs generados y prefijados mediante el sistema actual.
- `EditorialSteps`: cuatro etapas conceptuales de funcionamiento, sin instrucciones de apertura o manipulación.
- `EditorialComparison`: cerradura, cilindro, escudo y llave; cuatro elementos adaptables a una o dos columnas.
- `EditorialCallout`: checklist «¿Debería revisar mi bombín?».
- `EditorialImage`: única ilustración, figure/figcaption, dimensiones reservadas y carga diferida.
- `EditorialCta`: única llamada comercial final hacia contacto/presupuesto.

No se crean componentes ni reglas CSS. La definición inicial se destaca con semántica de texto, sin añadir un segundo callout redundante.

## Intenciones y enlazado

Se cubren bombín/bombillo/cilindro de cerradura, diferencias entre piezas, tipos por forma y función, bombín de seguridad y antibumping, medidas, compatibilidad, control de llaves y cuándo cambiar el bombín. La intención local se integra en el apartado «Cambio de bombín y cerrajero en Madrid», sin forzar expresiones sin preposición ni repetirlas para aumentar densidad.

Enlaces contextuales del cuerpo y CTA:

| Destino | Función |
| --- | --- |
| `/blog/mejores-bombines` | Profundizar en selección, prestaciones y límites de modelos |
| `/blog/puerta-blindada-acorazada-seguridad` | Valorar la puerta completa |
| `/servicios/reparacion_de_cerraduras` | Diferenciar avería de necesidad de sustitución |
| `/` | Cerrajero en Madrid |
| `/servicios/cambio_de_cerradura` | Cambio de cerraduras y bombillos |
| `/servicios/apertura_de_puerta` | Puerta que no abre, sin confundir apertura con cambio |
| `/presupuesto/contacto` | Único CTA editorial final |

Todas las rutas existen y respondieron 200 en la prueba local. No se inventa una landing de urgencias ni se introducen enlaces locales sin contexto.

## Ilustración original

- Archivo fuente: `src/assets/blog/bombin-europerfil-partes-medidas.svg`.
- **SVG original, 720 × 960 px, 3.794 bytes**. Sin fabricantes, recursos externos, scripts ni detalles de vulneración.
- Alt: «Partes de un bombín de europerfil en vistas frontal y lateral, con medidas A y B desde el centro del tornillo de fijación hasta cada extremo.»
- Se separan vista frontal —cuerpo, rotor, entrada— y lateral —leva, referencia de fijación, cotas A/B—. El esquema es orientativo, sin escala; la leyenda evita atribuir universalmente A/B al interior/exterior.
- Integración con `EditorialImage` y `Picture` ya existentes; `width=720`, `height=960`, `loading=lazy`, `decoding=async`, estilo responsive y leyenda.
- El pipeline existente emite el original y tres candidatos SVG de `srcset` (320/640/720), **todos de 3.794 bytes y con los mismos datos vectoriales**. Es una sola ilustración editorial; no se cambia el componente global para optimizar estas salidas.
- Ningún recurso de la ilustración se solicitó durante la carga inicial en los cuatro viewports. El LCP observado fue el H1, no la imagen. Se comprobó la decodificación al desplazarse, espacio reservado, proporción y CLS 0. Esta evidencia local no pretende sustituir una medición de PageSpeed en producción.

## Exactitud y revisión editorial

Se mantuvieron separados formato, función y prestaciones. Un cilindro doble no implica doble embrague; el pomo no es esa misma función. La compatibilidad incluye medidas, leva, escudo y orientación. Las dimensiones comerciales se presentan como nominales. El control de copias se distingue de la resistencia física; ninguna prestación se presenta como invulnerabilidad.

No se prescribe un cambio por antigüedad aislada, no se atribuye cada fallo a una pieza concreta, ni se inventan tiempos, precios o garantías. La explicación del funcionamiento es conceptual. La propuesta comercial habla del responsable del servicio, sin prometer quién acudirá físicamente.

La pasada final corrigió una referencia ambigua al cilindro expuesto y afinó la distinción entre control de copia y resistencia. Las FAQ seleccionadas aportan duración orientativa, criterio de selección, diferencia pomo/doble embrague, conservación del escudo y duración de la intervención; no repiten todas las definiciones del cuerpo.

## Fuentes primarias consultadas

Verificadas el 23 de octubre de 2026. Se documentan aquí, sin añadir enlaces externos de acreditación al artículo:

- [TESA, guía de mantenimiento y sustitución de cerraduras y cilindros](https://www.tesa.es/es/news/news-2026/guia-mantenimiento-sustitucion-cerraduras-cilindros): distinción de componentes y revisión del conjunto.
- [TESA, catálogo de cilindros y amaestramientos](https://www.tesa.es/es/es/documents/cat%C3%A1logo/TESA%20Cilindros%20Amaestramientos.pdf): cuerpo, rotor, leva y funciones.
- [ABUS, sustitución y mantenimiento del cilindro](https://www.abus.com/es/Consumidores/Destacados/El-mundo-de-los-cilindros-para-puertas/Sustitucion-y-mantenimiento-del-cilindro-de-la-puerta): referencia de medidas y compatibilidad. No se reproducen pasos de desmontaje.
- [CVL 5964](https://www.cvl.es/producto/5964/) y [CVL 5962](https://www.cvl.es/producto/5962/): existencia de formatos ovalado y redondo.
- [IFAM, doble embrague](https://www.ifam.es/cilindros-de-doble-embrague-como-abrir-una-puerta-con-la-llave-por-dentro/) y [ABUS Vitess](https://www.abus.com/es/Consumidores/Seguridad-de-puertas/Cilindros-de-puerta/Vitess): función de emergencia y variantes; sin inferir compatibilidad universal.
- [IFAM WX1000](https://www.ifam.es/producto/cilindros-alta-seguridad-serie-wx1000/), [dormakaba Extreme Protection](https://www.dormakaba.com/es-es/oferta/productos/sistemas-de-cilindros-mecanicos/sistemas-de-llave-reversible/funcion-extreme-protection--ka_106321), [escudos TESA](https://www.tesa.es/es/products/cerraduras-de-seguridad/escudos-de-seguridad) y [cilindros TESA NG](https://www.tesa.es/es/landingpages/cilindros-ng): distinguir protecciones, versiones y control de duplicados. No se recomiendan esos modelos en la entrada.
- [Catálogo CISA](https://www.cisa.com/content/dam/cisa/Pagine/Header/Download/Catalogo_CISACerraduras_2018.pdf): nomenclatura comercial nominal frente a cotas físicas.

## Comparación del artefacto

Baseline copiada de `dist` antes del primer build, en un directorio temporal externo al repositorio.

- **66 → 67 páginas; 8 → 9 artículos; 62 → 63 bloques JSON-LD; 83 → 88 archivos públicos**.
- Añadidos: HTML del artículo y cuatro salidas del único SVG.
- Eliminados: **ninguno**.
- HTML modificado: índice del blog, home por LatestPosts, y relacionados de `cerraduras-inteligentes-guia`, `mejores-bombines`, `mejores-cerrojos`, `mejores-marcas-cerraduras` y `puerta-blindada-acorazada-seguridad`.
- Se comparó byte a byte el HTML de esos cinco artículos retirando únicamente la sección automática de relacionados: el resto es idéntico. Lo mismo para home retirando únicamente LatestPosts.
- Title, description, canonical, metatags, icono y JSON-LD de **las 66 páginas anteriores son idénticos**. Los cuerpos editoriales de los ocho artículos anteriores y sus archivos fuente tampoco cambian.
- RSS y ambos sitemaps ganan exactamente la nueva entrada; las entradas anteriores permanecen idénticas.
- JS, CSS, favicon, `.htaccess`, robots y resto de assets existentes permanecen byte a byte idénticos. No se incorpora JavaScript al artículo.

## Validación

Node 24.21.0. Comandos: `npm run build` y `npm run validate`; este último encadena las suites existentes completas, sin hardcodear cifras.

Se añade la ruta al contrato versionado `scripts/data/published-routes.json`, manteniendo su fecha y commit históricos. Además de los dos builds negativos SEO existentes, se aplicaron dos comprobaciones aisladas con el validador real al nuevo destino: retirar su documento —resultado de draft/eliminación— y añadir noindex. Ambas produjeron el error esperado específicamente para la nueva ruta. Son comprobaciones temporales de auditoría, no nuevos builds negativos editoriales.

La revisión adicional en Chrome real usa el build servido en localhost, intercepta todos los proveedores externos y no envía formularios. Viewports: **1440×900, 390×844, 320×568 y 1440×568**. Se verificaron H1 único, 22 destinos del TOC, ausencia de IDs duplicados, enlaces internos 200, imagen decodificada y responsive, listas, comparación, checklist, FAQ y CTA. En escritorio se recorrieron los enlaces del TOC con Tab con banner visible, tras rechazo y tras aceptación; en móvil se comprobó apertura/cierre del índice. En los cuatro tamaños también se pulsaron las anclas inicial y final, verificando el fragmento de URL y que el destino quedase visible. Sin overflow horizontal, errores de consola ni recursos 404. **CLS 0 en los cuatro viewports**.

Capturas y resultados de auditoría fuera del repositorio: `/private/tmp/tcl-bombin-article-1PxItf/`. Se inspeccionaron capturas reales de escritorio, móvil, imagen, bloques, FAQ y foco del TOC; no se sustituye la inspección visual por DOM.

Resultado final:

| Comprobación | Resultado |
| --- | --- |
| `npm run build` | PASS; 67 páginas; 0 errores, 0 warnings, 0 hints |
| `npm run validate` | PASS completo sobre el texto definitivo |
| Tests unitarios | 220/220 |
| Builds negativos editoriales | 8/8 |
| Builds negativos de publicación SEO | 2/2 |
| Apache/routing HTTP y TLS locales | 261/261 |
| Suite de interacciones en navegador | 128/128 |
| Revisión adicional del artículo | 4/4 viewports; CLS 0; TOC y foco visibles |
| Comprobaciones adicionales de la ruta nueva | Ausencia y noindex bloqueados por el contrato |
| Comparación pública | 66 rutas previas y su metadata/schema conservados; cambios únicamente esperados |

El número de pruebas HTTP aumenta de forma derivada al comprobar la ruta y los recursos nuevos; no se modifican tests para imponer cifras. Los mocks locales de proveedores externos verifican el contrato cliente, no la configuración o ingestión de las cuentas en producción.

## Archivos de este cambio

1. `src/content/blog/que-es-bombin-bombillo-cerradura.mdx` — nueva entrada publicada en el build.
2. `src/assets/blog/bombin-europerfil-partes-medidas.svg` — ilustración original.
3. `scripts/data/published-routes.json` — una ruta protegida adicional.
4. `docs/blog-new-article-bombin-bombillo.md` — esta memoria editorial y técnica.

No hay cambios en infraestructura editorial, componentes ni suites compartidas. No hay RC, tags, despliegue ni conexión a Raiola.
