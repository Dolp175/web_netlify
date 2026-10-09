# Validación reproducible de Astro

Actualizado el 04/10/2026 como parte de F11, limitado a la puerta de calidad local. No añade CI externo, hosting ni despliegue.

Desde `astro/`, con las dependencias ya instaladas y **Node 24 o posterior** (comprobado con 24.21.0):

```sh
npm run validate
```

El comando se detiene ante el primer fallo y ejecuta, en orden:

1. Todos los `tests/*.test.mjs`, incluidos consentimiento, eventos, formulario, reglas editoriales y compatibilidad MDX. Los proveedores y los envíos están simulados.
2. `npm run build`: Astro check y generación estática del contenido real. Las advertencias de Astro hacen fallar la puerta de calidad. No se instalan ni actualizan dependencias.
3. `scripts/validate-built-site.mjs`: inspección de todas las páginas del artefacto. Exige H1 y main únicos, IDs únicos, metadata/canonical, relaciones ARIA, rutas, anclas y assets válidos, incluidos los candidatos de `srcset`; rechaza navegación propia absoluta y URLs locales permanentes. Comprueba JSON-LD parseable y sus imágenes locales, pertenencia exacta del sitemap global y robots con rastreo permitido. Además exige el contrato versionado de publicación e indexabilidad descrito debajo.
4. `scripts/validate-routing.mjs`: exige `dist/.htaccess` idéntico a `public/.htaccess` y comprueba el contrato estructural de F02 (orden, guards, index, .html, slash, directorios y redirect editorial condicionado).
5. `scripts/test-publication-contract.mjs`: dos builds temporales reproducen un `noindex` accidental en la home con sitemap coherente y la conversión a `draft` de un artículo histórico. En ambos casos la validación del artefacto **debe fallar por el contrato SEO**. No altera el contenido real.
6. `scripts/test-blog-build.mjs`: copia temporal sin la colección real, con fixtures propios y contrato de rutas explícito para esos fixtures. Comprueba las publicaciones, borradores y futuros, RSS, fechas, sitemap parcial, metadata, schema, TOC, imágenes y CSS. Incluye ocho builds que **deben fallar** por sus errores de fechas/H1/IDs. Después restaura un build válido de fixtures y confirma por hash que no modificó el proyecto original.
7. Desde la investigación RC del 06/10/2026: Apache real y Chrome/Chromium sobre el mismo artefacto (`scripts/test-routing-apache.mjs --browser`). Ejecuta routing y pruebas físicas de primer clic, menús, contactos, preferencias, persistencia, teclado y touch. Desde el 09/10/2026 añade el TOC con banner visible/aceptado/rechazado a alturas 900/568 y el formulario con carga normal o bundle bloqueado a 1440/390/320 px. Las capturas y matrices se guardan en una carpeta temporal, nunca en `public/`. Un fallo de navegador bloquea la validación.

Esta última comprobación requiere Apache 2.4, curl, OpenSSL y Chrome/Chromium. En macOS utiliza Google Chrome instalado; `BROWSER_BIN` permite indicar otro ejecutable. Como alternativa, instalar el navegador de la dependencia de desarrollo fijada: `npx playwright install chromium`. No se omite silenciosamente la prueba si falta una herramienta. Los overrides de Apache se documentan en `scripts/test-routing-apache.mjs` (`APACHE_BIN`, `APACHE_MODULE_DIR`, `APACHE_MIME_TYPES`).

`npm run test:browser` repite la matriz Apache + navegador sin reconstruir `dist`. `-- --dist /ruta/a/artefacto --evidence /ruta/temporal` permite probar un RC archivado sin sustituir el build actual. El navegador conserva el origen HTTPS para probar cookies Secure, pero todas sus solicitudes propias se sirven desde Apache loopback con certificado verificado. Se interceptan todos los destinos externos; los SDK se sustituyen por respuestas vacías y los enlaces de contacto se cancelan **por el test, después** de comprobar si la aplicación los canceló. No se envía ningún formulario. No sustituye las pruebas de SDK ni la configuración efectiva de Raiola.

Desde el 09/10/2026, `engines.node` exige Node 24 o posterior, igual que la validación y la integración del blog. `.nvmrc` fija **24.21.0** como referencia de desarrollo y reproducción: si utilizas nvm, ejecuta `nvm use` desde `astro/`. Este ajuste no actualiza dependencias ni cambia la versión del proyecto.

## Build y artefactos

La integración `site-output-validation` ejecuta la comprobación de H1/IDs sobre el HTML final durante cualquier build. Después genera `dist/sitemap.xml` y `dist/robots.txt`. El sitemap incluye las páginas públicas construidas con canonical definitivo, excluye `noindex` y toma la última fecha editorial en artículos; no inventa `lastmod` para el resto. Los borradores, futuros y previews editoriales ya quedan fuera de las rutas públicas por las reglas de la colección. Los fixtures nunca se copian al build real.

El sitemap parcial `/blog/sitemap.xml` permanece disponible. No es necesario mantener manualmente listas globales ni sumar ambos sitemaps. Los archivos globales son salida de build: se revisan en `dist` o con `npm run preview`, no como endpoints de `npm run dev`.

### Contrato de migración SEO

`scripts/data/published-routes.json` conserva las **65 rutas públicas existentes** al 09/10/2026. Es un contrato independiente del descubrimiento de páginas: no se regenera desde `dist` durante la validación. Cada ruta debe seguir generando HTML, ser indexable y figurar en el sitemap global. Así, reducir simultáneamente HTML y sitemap no oculta una retirada accidental. Las rutas nuevas pueden incorporarse deliberadamente al inventario; el control no consiste en exigir un número fijo de páginas.

Una retirada intencional conserva la ruta en el inventario y añade una entrada a `redirects`, con `from`, `to`, `status: 301`, `reason` y `date` ISO. El destino debe ser otra ruta protegida publicada, sin cadenas. La validación exige que el origen desaparezca del HTML/sitemap y que exista su regla Apache condicionada al destino; la suite HTTP comprueba el 301 y la llegada al destino 200. **Actualmente no hay excepciones ni se han añadido redirects.** No se elimina una ruta del inventario para silenciar un fallo.

Los fixtures unitarios/editoriales pasan su propio contrato explícito al mismo validador. La CLI de producción utiliza siempre el inventario versionado; no hay una opción CLI para desactivar esta protección.

### Empaquetado local

`npm run release:pack -- NOMBRE-NUEVO.tar.gz` ejecuta la validación completa antes de empaquetar y exige fuentes versionadas y limpias. Documentación y requisitos en [release-pack.md](./release-pack.md). No despliega ni crea tags. En esta ronda solo se prueban paquetes ficticios temporales; no se genera una Release Candidate.

Para aislar una comprobación:

```sh
node --test tests/*.test.mjs
npm run build
node scripts/validate-built-site.mjs
node scripts/test-blog-build.mjs
```

La integración del blog imprime la carpeta temporal con logs y preview para diagnóstico. Nunca convierte el borrador real en contenido público ni envía el formulario.

## Límites deliberados

- F02 queda resuelto a nivel de artefacto: el build incorpora `.htaccess` y la matriz de Apache local real verifica las URLs. Desde la ronda RC indicada arriba, sí forma parte de `validate`, junto con el navegador. `npm run test:routing-apache` conserva la ejecución HTTP aislada. Queda el smoke test de la configuración efectiva de Raiola, según [raiola-routing-audit.md](./raiola-routing-audit.md).
- **F16 está resuelto**, según [schema-service-area-business.md](./schema-service-area-business.md): se conserva la decisión de `Organization` y servicios por página, sin representar el domicilio privado como establecimiento abierto al público. La validación comprueba esa estructura; no acredita rich results ni sustituye la decisión semántica documentada.
- F06/F07 añaden pruebas de política de URLs, ciclo de proveedores y sincronización entre dos documentos simulados, con señales, caducidad, fallos de persistencia y protección del formulario. No sustituyen inspección real de Network/cookies, revisión de cuentas de proveedores ni lector de pantalla. La verificación de navegador y sus límites se documentan en [technical-fixes-round2c-tracking-privacy.md](./technical-fixes-round2c-tracking-privacy.md).
- El formulario se prueba con respuestas simuladas. No se hace ningún envío ni se acredita el pendiente contractual de FormSubmit (F01).
- El comando no es una auditoría de dependencias ni cambia su versión (F05). Tampoco implica autorización para producción.

## Comprobación de la ronda del 09/10/2026

- `npm run build` y `npm run validate`: **PASS**, 202 tests unitarios, ocho builds negativos editoriales y dos regresiones negativas de publicación. Astro: 0 errores, 0 warnings y 0 hints.
- Apache local: **239 casos**. Navegador: **108 escenarios**, incluidos los nuevos recorridos del TOC y la carga fallida del bundle de contacto. Las contrapruebas contra el build anterior reproducen los dos solapamientos de TOC y los tres casos de fallback ausente; los 96 escenarios anteriores permanecen correctos.
- Se conservan 65 páginas, siete artículos publicados y 61 JSON-LD. Comparados con `d4f3f48210502cfbbbbff8445cd9a95e2492946a`: mismas rutas, titles, descriptions, canonicals, enlaces y schemas; sitemaps, RSS, robots y `.htaccess` byte-idénticos.
- El artefacto pasa de 82 a **81 archivos** exclusivamente por retirar el marcador vacío `public/.gitkeep`, que no era un recurso utilizado. Cambian los hashes del JS común, del JS del formulario y del CSS de artículos, y sus referencias en HTML. El único cambio de texto HTML es el aviso funcional de fallback; no cambian los textos comerciales.
- Capturas anteriores/posteriores idénticas fuera del caso corregido: home con banner y contacto, artículo, Centro y Getafe con consentimiento rechazado a 1440, 390 y 320 px. En nueve cargas locales instrumentadas de la home se mantiene **CLS 0**, sin eventos de layout forzado atribuidos al bundle de BaseLayout. Es una prueba local, no una medición de usuarios reales ni una promesa de Lighthouse.
- El empaquetador se prueba únicamente con fixtures temporales (13 tests). No se ejecuta sobre el `dist` real en esta ronda: **no se crea una RC, no se despliega ni se crean tags**. Las releases anteriores y `.env` permanecen intactos.
