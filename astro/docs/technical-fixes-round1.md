# Primera ronda de correcciones técnicas

Fecha: **04/10/2026**. Base exclusiva: [full-technical-audit.md](./full-technical-audit.md), conservado sin cambios como registro histórico. No se ha desplegado ni modificado legacy o `paginasamedida`.

## Resultado por hallazgo

| Hallazgo | Resultado y comprobación |
| --- | --- |
| F03 | La home declara su propia description sobre cerrajería en Madrid y canonical `https://tucerrajerolocal.com/`. No se añade un default genérico al layout. Test negativo de ausencia de metadata y comparación del HTML. |
| F04 | Navegación, footer, datos de enlaces y enlaces puntuales pasan a rutas internas. **499 enlaces en ocho páginas** dejan de apuntar de forma absoluta a producción. Ninguna ruta de destino cambia. El validador recorre todas las páginas y rechaza navegación absoluta al propio dominio, destinos ausentes y fragmentos rotos. Canonicals y JSON-LD siguen siendo absolutos. |
| F08 | Build genera sitemap global con **58 URLs definitivas** y robots mínimo que permite rastreo y referencia ese sitemap. El sitemap parcial del blog se conserva. Noindex se excluye; drafts, futuros y previews no se construyen públicamente. Los fixtures viven exclusivamente en la copia temporal. También se valida el artefacto temporal con artículos publicados, que tiene 61 páginas. No se cambian reglas de hosting. |
| F09 | Se recupera el logo de marca real `images/header/logo.png` del proyecto legacy, inspeccionado visualmente, copiándolo byte por byte a `public/images/header/logo.png`. Queda disponible en dist en la ruta que ya referenciaban **53 schemas**. No se inventa una imagen ni se cambia la semántica del schema. Test negativo de imagen ausente. |
| F11, alcance limitado | Nuevo `npm run validate`: todas las unitarias → check/build real → inspección de HTML/rutas/metadata/schema/assets/sitemap/robots → integración aislada del blog. Requiere Node 24, falla ante errores/advertencias/hints de build y no instala dependencias ni añade CI. Documentado en [validation.md](./validation.md). |
| F12 | Loader valida las fechas del YAML original antes de su conversión; el schema recibe fechas tipadas. Rechaza fechas vacías, números, calendario imposible y timestamps ambiguos. Una actualización ausente debe omitirse, no declararse vacía. Pruebas de calendario/YAML y builds negativos. |
| F13 | Runner no copia la colección real al proyecto temporal. Crea sus propias publicaciones, futuro y borrador; conserva comprobación de hashes de fuentes. Se comprobó además en un snapshot con un artículo real publicado más reciente: la integración siguió pasando sin mezclarlo con los fixtures. |
| F14 | Cuerpo renderizado de artículos inspeccionado, incluidos HTML y componentes MDX. Rechaza H1 y IDs duplicados. IDs, TOC y referencias locales usan `articulo-`, sin colisionar con `main#contenido`. El build revisa también el documento final completo. Ocho casos negativos cubren conjuntamente F12/F14; no se han publicado artículos reales ni cambiado sus URLs. |
| F15 | Solo dos promesas, en home y Tetuán, pasan a «hablas directamente con el responsable del servicio». No se añade explicación sobre colaboradores ni se reescribe el resto del copy. |
| F17 | Retirado exclusivamente `doorOpening.sections`, tras confirmar que no tenía consumidores: la página utiliza metadata/schema y los datos de guía. El contenido visible y schema de apertura no cambian; los enlaces cambian únicamente por F04. El original legacy sigue intacto. |
| F18 | Guardar preferencias devuelve foco al disparador persistente del diálogo. Solo se usa `main` si desapareció el disparador del banner. Se conserva el flujo de recarga al retirar permiso y el comportamiento nativo de cerrar/Escape. Tests de footer, banner, rechazo, fallo de persistencia y retirada; comprobación real de guardar desde footer. |
| F19 | Resumen de errores es un grupo con nombre y descripción accesibles, enfocado al intento inválido; deja de ser un alert reconstruido con cada pulsación. Si los errores no cambian no se modifica la lista; los mensajes por campo solo se actualizan cuando cambian. Se conservan enlaces a campos, estado de envío y resultado. Pruebas con envío simulado y comprobación en navegador de formulario vacío, resumen, foco al campo y corrección. |
| F20 | Nota fechada en [legal-audit.md](./legal-audit.md) cierra el pendiente de domicilios antiguos en JSON-LD sin borrar el texto histórico. Mantiene explícitamente pendientes F16 y los contratos/proveedores. No se modifican páginas legales ni se publica el domicilio privado como local visitable. |

## Comparación antes/después

Antes de editar se guardaron hashes de fuentes y un snapshot completo con dependencias enlazadas y cachés aisladas. Se construyó ese snapshot y se comparó con el build final:

- **58 rutas antes y después**, idénticas. No se añaden páginas ni redirecciones.
- Titles idénticos. Description/canonical idénticos en las 57 páginas que ya los declaraban; solo se añaden los dos elementos ausentes de home.
- **Todos los JSON-LD idénticos**, propiedad por propiedad. No aparecen domicilios privados, antiguos o nuevos. El cambio de F09 consiste en hacer disponible el recurso real ya referenciado.
- 499 cambios de `href` distribuidos en home (98), amaestramiento (57), apertura (56), cambio de cerradura (57), cerraduras inteligentes (56), administradores (55), reparación (57) y Centro (63). Todos conservan exactamente el destino interno.
- La comparación de encabezados, párrafos, listas y enlaces detecta cambios de texto únicamente en home y Tetuán, por F15. No cambian copy legal ni artículos; Getafe y el resto de municipios conservan su contenido.
- Nuevos artefactos: sitemap global, robots y logo real. El blog conserva RSS/sitemap parcial; las modificaciones de su layout se prueban con fixtures publicados en un directorio temporal.
- `package-lock.json`, `.env`, `.env.example`, identidad, datos legales, política de URLs/PII, controladores de proveedores, persistencia y transporte de FormSubmit conservan sus hashes. La única modificación del cliente de tracking es la gestión de foco de F18.

## Validación realizada

- `node --test tests/*.test.mjs`: **86/86** correctas.
- `npm run build`, repetido dentro del comando completo: **195 archivos comprobados; 0 errores, 0 warnings, 0 hints; 58 páginas**.
- Artefacto público: 58 páginas y 58 entradas de sitemap correctas; enlaces, anclas, metadata, imágenes de schema y robots válidos.
- Integración del blog: tres publicaciones propias, una futura y un borrador; estilos, imágenes, aliases, TOC, RSS/sitemap y documento final correctos. **Ocho builds negativos rechazados por la causa esperada** y restauración positiva posterior.
- `npm run validate`: **PASS**, última ejecución completa finalizada el 04/10/2026, con Node 24.21.0.
- Navegador sobre el build local: guardar preferencias desde footer devuelve foco a «Configurar cookies»; enviar el formulario vacío enfoca el resumen; su enlace enfoca Nombre; al corregir el campo desaparece su error sin perder foco. Se dejó el formulario limpio. **Ningún envío real**.

La comprobación de navegador usa UI/árbol accesible, no sustituye una lectura real con VoiceOver/NVDA ni una inspección de tráfico/cookies. F11 se ha implementado solo como puerta reproducible dentro del alcance pedido; no se presenta como cierre de todas las verificaciones manuales previas a producción.

## Exclusiones respetadas

No se resuelven F01 (FormSubmit/DPA), F02 (Raiola/URLs HTTP), F05 (dependencias), F06 (URLs/PII), F07 (sincronización entre pestañas), F10 (identidad/schema global), F16 (semántica de negocio de área de servicio) ni F21 (CSS). Permanecen pendientes por instrucción expresa. No se ha cambiado tracking salvo el retorno de foco autorizado en F18, ni se han configurado conversiones, etiquetas externas, CI o infraestructura.

No queda una corrección autorizada sin aplicar. Los límites manuales anteriores y los hallazgos excluidos impiden interpretar este resultado como aprobación global de producción.

## Archivos de esta ronda

La lista siguiente se refiere a cambios respecto al snapshot inicial de esta tarea, no a todos los cambios históricos que ya existían en el árbol de trabajo. Las rutas son relativas a `astro/`; no se incluyen `dist`, `.astro` ni cachés.

### Modificados

- `astro.config.mjs`
- `package.json`
- `docs/blog-architecture.md`
- `docs/blog-deployment-seo.md`
- `docs/legal-audit.md`
- `scripts/test-blog-build.mjs`
- `src/components/ContactForm.astro`
- `src/components/MainNavigation.astro`
- `src/components/SiteFooter.astro`
- `src/content.config.ts`
- `src/data/benefits.ts`
- `src/data/centroGuide.ts`
- `src/data/doorOpening.ts`
- `src/data/navigation.ts`
- `src/data/services.ts`
- `src/layouts/ArticleLayout.astro`
- `src/pages/index.astro`
- `src/pages/servicios/amaestramiento_de_bombillos.astro`
- `src/pages/servicios/apertura_de_puerta.astro`
- `src/pages/servicios/cambio_de_cerradura.astro`
- `src/pages/servicios/cerraduras_inteligentes.astro`
- `src/pages/servicios/reparacion_de_cerraduras.astro`
- `src/pages/zonas/centro.astro`
- `src/pages/zonas/tetuan.astro`
- `src/scripts/contactForm.ts`
- `src/scripts/tracking.ts`

### Nuevos

- `docs/technical-fixes-round1.md`
- `docs/validation.md`
- `integrations/site-output.mjs`
- `public/images/header/logo.png`
- `scripts/lib/html-document.mjs`
- `scripts/validate-built-site.mjs`
- `scripts/validate.mjs`
- `src/lib/blogDates.ts`
- `src/lib/blogFrontmatter.mjs`
- `src/lib/blogHeadings.ts`
- `src/lib/blogLoader.mjs`
- `tests/accessibilityInteractions.test.mjs`
- `tests/blogDates.test.mjs`
- `tests/blogHeadings.test.mjs`
- `tests/siteOutput.test.mjs`

No se elimina ningún archivo; F17 retira una propiedad muerta del objeto de datos.
