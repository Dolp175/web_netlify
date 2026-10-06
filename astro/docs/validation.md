# Validación reproducible de Astro

Actualizado el 04/10/2026 como parte de F11, limitado a la puerta de calidad local. No añade CI externo, hosting ni despliegue.

Desde `astro/`, con las dependencias ya instaladas y **Node 24 o posterior** (comprobado con 24.21.0):

```sh
npm run validate
```

El comando se detiene ante el primer fallo y ejecuta, en orden:

1. Todos los `tests/*.test.mjs`, incluidos consentimiento, eventos, formulario, reglas editoriales y compatibilidad MDX. Los proveedores y los envíos están simulados.
2. `npm run build`: Astro check y generación estática del contenido real. Las advertencias de Astro hacen fallar la puerta de calidad. No se instalan ni actualizan dependencias.
3. `scripts/validate-built-site.mjs`: inspección de todas las páginas del artefacto. Exige H1 y main únicos, IDs únicos, metadata/canonical, relaciones ARIA, rutas, anclas y assets válidos; rechaza navegación propia absoluta y URLs locales permanentes. Comprueba JSON-LD parseable y sus imágenes locales, pertenencia exacta del sitemap global y robots con rastreo permitido.
4. `scripts/validate-routing.mjs`: exige `dist/.htaccess` idéntico a `public/.htaccess` y comprueba el contrato estructural de F02 (orden, guards, index, .html, slash, directorios y redirect editorial condicionado).
5. `scripts/test-blog-build.mjs`: copia temporal sin la colección real, con fixtures propios. Comprueba las publicaciones, borradores y futuros, RSS, fechas, sitemap parcial, metadata, schema, TOC, imágenes y CSS. Incluye ocho builds que **deben fallar** por sus errores de fechas/H1/IDs. Después restaura un build válido de fixtures y confirma por hash que no modificó el proyecto original.
6. Desde la investigación RC del 06/10/2026: Apache real y Chrome/Chromium sobre el mismo artefacto (`scripts/test-routing-apache.mjs --browser`). Ejecuta routing y pruebas físicas de primer clic, menús, contactos, preferencias, persistencia, teclado y touch. Las capturas y matrices se guardan en una carpeta temporal, nunca en `public/`. Un fallo de navegador bloquea la validación.

Esta última comprobación requiere Apache 2.4, curl, OpenSSL y Chrome/Chromium. En macOS utiliza Google Chrome instalado; `BROWSER_BIN` permite indicar otro ejecutable. Como alternativa, instalar el navegador de la dependencia de desarrollo fijada: `npx playwright install chromium`. No se omite silenciosamente la prueba si falta una herramienta. Los overrides de Apache se documentan en `scripts/test-routing-apache.mjs` (`APACHE_BIN`, `APACHE_MODULE_DIR`, `APACHE_MIME_TYPES`).

`npm run test:browser` repite la matriz Apache + navegador sin reconstruir `dist`. `-- --dist /ruta/a/artefacto --evidence /ruta/temporal` permite probar un RC archivado sin sustituir el build actual. El navegador conserva el origen HTTPS para probar cookies Secure, pero todas sus solicitudes propias se sirven desde Apache loopback con certificado verificado. Se interceptan todos los destinos externos; los SDK se sustituyen por respuestas vacías y los enlaces de contacto se cancelan **por el test, después** de comprobar si la aplicación los canceló. No se envía ningún formulario. No sustituye las pruebas de SDK ni la configuración efectiva de Raiola.

El mínimo de `engines` continúa en Node 22.19 porque no se ha abordado F05. El runner integral ya requería Node 24; el comando documenta y comprueba explícitamente ese requisito. Usar Node 24 para la validación completa, aunque se trabaje con otra versión compatible para desarrollo.

## Build y artefactos

La integración `site-output-validation` ejecuta la comprobación de H1/IDs sobre el HTML final durante cualquier build. Después genera `dist/sitemap.xml` y `dist/robots.txt`. El sitemap incluye las páginas públicas construidas con canonical definitivo, excluye `noindex` y toma la última fecha editorial en artículos; no inventa `lastmod` para el resto. Los borradores, futuros y previews editoriales ya quedan fuera de las rutas públicas por las reglas de la colección. Los fixtures nunca se copian al build real.

El sitemap parcial `/blog/sitemap.xml` permanece disponible. No es necesario mantener manualmente listas globales ni sumar ambos sitemaps. Los archivos globales son salida de build: se revisan en `dist` o con `npm run preview`, no como endpoints de `npm run dev`.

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
- Las comprobaciones de JSON-LD no deciden el tipo semántico de la entidad de área de servicio: F16 sigue pendiente.
- F06/F07 añaden pruebas de política de URLs, ciclo de proveedores y sincronización entre dos documentos simulados, con señales, caducidad, fallos de persistencia y protección del formulario. No sustituyen inspección real de Network/cookies, revisión de cuentas de proveedores ni lector de pantalla. La verificación de navegador y sus límites se documentan en [technical-fixes-round2c-tracking-privacy.md](./technical-fixes-round2c-tracking-privacy.md).
- El formulario se prueba con respuestas simuladas. No se hace ningún envío ni se acredita el pendiente contractual de FormSubmit (F01).
- El comando no es una auditoría de dependencias ni cambia su versión (F05). Tampoco implica autorización para producción.
