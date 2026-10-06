# Blog: checklist pendiente para despliegue y SEO

Esta checklist corresponde a la integración final del sitio. No autoriza ni acredita un despliegue, cambios en el legacy o envíos a Search Console. La arquitectura y el flujo editorial están en [blog-architecture.md](./blog-architecture.md).

## Estado preparado en Astro

- `/blog/sitemap.xml` es un sitemap parcial válido: incluye `/blog/indice` y artículos publicados, con URLs absolutas de `https://tucerrajerolocal.com`.
- Excluye `draft: true` y publicaciones futuras. Para los artículos, `lastmod` usa la fecha editorial `updatedDate` o, si falta, `publishDate`; no utiliza la fecha del build. El índice no tiene una fecha artificial.
- Índice, home, RSS, sitemap y relacionados se actualizan desde la colección al reconstruir. No requieren listas manuales.
- Sin artículos publicados, el sitemap parcial contiene únicamente el índice. El borrador y los fixtures de integración no se publican.
- Desde el 04/10/2026, el build genera `/sitemap.xml` global a partir del HTML público final: home, servicios, distritos, municipios, contacto, legales, índice y artículos publicados. `/blog/sitemap.xml` se conserva como sitemap parcial compatible; no necesita incluirse de nuevo en un índice global.
- El build genera `/robots.txt` con rastreo permitido y referencia al sitemap global. No se han cambiado rutas legacy ni infraestructura.

## Antes del despliegue definitivo

- [x] **Integrar el blog en la estrategia global:** sitemap único generado automáticamente, sin listas de artículos mantenidas a mano. Las rutas `noindex` se excluyen; borradores, futuros y previews no se generan en el build público. Los fixtures solo existen en la copia temporal de integración.
- [x] **Generar `robots.txt`:** referencia al sitemap definitivo y rastreo permitido. No se depende de robots para ocultar borradores. Comprobar la entrega HTTP real sigue siendo una tarea de despliegue.
- [x] **Decisión editorial de las cinco URLs legacy:** cuatro conservadas y reescritas, todavía en borrador; `mejores-bombines-2024` consolidada en `mejores-bombines`. Véase el [inventario y fragmento Apache](./blog-legacy-redirects.md).
- [x] **F02 integrado en el artefacto (05/10/2026):** `public/.htaccess` se copia íntegro a `dist/.htaccess`. Incluye el 301 antes de las reglas generales, condicionado a que exista el HTML de destino. No hay que insertar el fragmento manualmente. Build y Apache local verificados; véase [auditoría de routing](./raiola-routing-audit.md).
- [ ] **Smoke test en Raiola:** confirmar reglas efectivas del servidor/proxy y disponibilidad de las URLs al desplegar con autorización. La consolidación se activa cuando el HTML de destino forma parte del release; no publica borradores. Evitar dos versiones indexables de un mismo artículo.
- [ ] Ejecutar build y pruebas de reglas/integración, comprobar que no se incluyan fixtures, borradores o fechas futuras y revisar enlaces, imágenes y metadatos de los artículos reales.

## Después del despliegue autorizado

- [ ] **Verificar canonicals en producción:** dominio HTTPS correcto, slug histórico cuando corresponda, URL final accesible y concordancia entre canonical, `og:url`, schema y sitemap. Comprobar que no quede `noindex` en artículos aprobados ni rutas locales de desarrollo.
- [ ] Verificar por HTTP el sitemap definitivo y `/blog/sitemap.xml`, su XML, URLs de destino y fechas; comprobar también el RSS. Confirmar que no se publique contenido de prueba.
- [ ] **Comprobar Search Console:** utilizar la propiedad correcta, revisar el sitemap definitivo y registrar/enviar el que corresponda solo en esta fase y con autorización. Revisar errores de rastreo, indexación y canonicals elegidos, sin interpretar el envío como garantía de indexación.
- [ ] Confirmar en el sitio desplegado que no existan versiones legacy y Astro duplicadas y que la navegación apunte a las URLs elegidas.

El contrato de routing ya está incluido y probado en el artefacto; la convivencia de contenido aún en borrador con el legacy y el smoke test del hosting real deben coordinarse al desplegar. Los dos archivos globales se generan durante el build y pueden revisarse con `astro preview`; no son endpoints del servidor de desarrollo. `astro preview` no interpreta `.htaccess`: para comprobar respuestas Apache usar `npm run test:routing-apache`. No se ha desplegado ni enviado nada a Search Console. Ejecuta `npm run validate` para comprobar el artefacto y la integración aislada del blog antes de publicar.
