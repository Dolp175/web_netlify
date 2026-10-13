# Favicon y diagnóstico HTTP de tráfico

Fecha: 13 de octubre de 2026. Base: `4837d1beb258b923aa9562c5e2b2907d5bd3d4d5`.

## Corrección acotada del favicon

El legacy declaraba `../images/header/favi.png` (`index.html:42` y las páginas interiores). El recurso existe y está versionado: PNG oficial de 222 × 222 píxeles, con transparencia. SHA-256 del original: `a4b39707a7b8851b9cc8e6895d5193eb5c4a3fe4317970d0f1d9b1b9f1eea109`.

La búsqueda de recursos y referencias en el repositorio, seguida del análisis de las 66 páginas generadas, confirmó que Astro no había incorporado ese favicon: no había ICO, `<link rel="icon">`, apple-touch-icon ni manifest. Los logos corporativos existentes son recursos distintos. La petición automática a `/favicon.ico` no encontraba ningún archivo y terminaba en el 404 normal.

Se añade únicamente `public/favicon.ico`, obtenido del PNG legacy: mismo dibujo, proporciones y transparencia, con representaciones PNG de 16, 32, 48 y 64 píxeles dentro de un ICO. Conversión local con Sharp 0.35.4 ya instalado como dependencia transitiva de Astro; no se instala nada ni se inventa un diseño. Se inspeccionaron visualmente el original y la representación de 64 píxeles.

- Tamaño: 19.405 bytes.
- SHA-256: `1ce1e8606886ef56da1f74da4e1f86bc06110e127c13f0abfdece502be95cc33`.
- Astro lo copia a `dist/favicon.ico`; no hay edición manual de `dist`.
- No necesita JS, HTML adicional ni redirect. No existían referencias modernas que hubiera que sustituir.
- `scripts/validate-built-site.mjs` comprueba el ICO obligatorio antes de validar las páginas: presencia, contenido no vacío, cabecera de formato y copia byte-idéntica al recurso público. Esta comprobación está en la ruta de `npm run validate` y, por tanto, en la validación obligatoria de `release:pack`.
- `tests/favicon.test.mjs` cubre la copia válida, ausencia (incluido el comando real de validación), vacío y truncado; además verifica las cuatro entradas PNG del ICO.
- `tests/release-pack.test.mjs` utiliza el ICO real en el paquete de fixture y comprueba su extracción byte-idéntica mediante el manifiesto existente. Solo se generan paquetes temporales de pruebas, no una RC.
- La suite Apache existente ya inspecciona cada recurso del build, incluido `.ico`: estado, redirects, cuerpo y MIME. No se modifica `.htaccess` ni su configuración de caché.

Tras desplegar este build, `/favicon.ico` quedará disponible como archivo estático. El 200 y MIME se verifican en Apache local; no se afirma haber comprobado producción. Si la CDN conserva un 404 anterior, su expiración/revalidación debe comprobarse al desplegar, sin cambiar ahora Cloudflare.

## Qué sabemos de los logs y qué no

Los accesos con parámetros publicitarios, UptimeRobot y proxy de Chrome son observaciones aportadas por el usuario. En esta tarea no se han recibido muestras completas de access logs ni se ha accedido a Raiola o producción. No es posible determinar desde el repositorio qué cabeceras llegan intactas al origen o cuáles conserva hoy Raiola.

El único `LogFormat`/`CustomLog` localizado está en `scripts/test-routing-apache.mjs`: registra datos de petición, estado, bytes y campos Host/Location/archivo para el servidor temporal local. **No es la configuración de producción** y no incluye las cabeceras Fetch Metadata/Purpose. `public/.htaccess` no configura logging. No se añade telemetría cliente, almacenamiento ni eventos.

## Señales interpretables sin nuevo tracking

| Señal, si llega y se registra | Qué permite inferir; límites |
| --- | --- |
| `Sec-Purpose: prefetch` | Carga anticipada, que puede no convertirse en una visita visible. |
| Parámetro `prerender` en `Sec-Purpose` | Preparación de una página oculta; no prueba activación posterior. |
| Parámetro `anonymous-client-ip` | Prefetch con anonimización de IP; no identifica por sí solo al operador. |
| `Sec-Fetch-Mode: navigate` + `Sec-Fetch-Dest: document` | Navegación de documento, también posible en contextos automatizados/especulativos. |
| `Sec-Fetch-User: ?1` | Activación de usuario según el navegador; indicio, no certificado de humanidad. |
| `Sec-Fetch-Site` | Relación del origen iniciador con el destino. `none` puede corresponder a barra de direcciones/marcador; no equivale a bot. |
| `Purpose`, `X-Purpose`, opcionalmente `X-Moz` | Convenciones de implementaciones antiguas/específicas; no son una señal universal obligatoria. |
| User-Agent, método, periodicidad, estado, bytes y duración | Corroboran monitorización o automatización, sin demostrarla por separado. |

Fuentes primarias: [Fetch Metadata (W3C, borrador)](https://www.w3.org/TR/fetch-metadata/) y [Sec-Purpose (WICG, borrador)](https://wicg.github.io/nav-speculation/prefetch.html#sec-purpose-header). Interpretar tokens/parámetros sin exigir una cadena exacta. La ausencia de cabeceras no demuestra que sea un bot. Los `Sec-*` no pueden establecerse desde JavaScript web normal, pero un cliente HTTP arbitrario puede fabricarlos. [Chrome 141](https://developer.chrome.com/release-notes/141#stop_sending_purpose_prefetch_header_from_prefetches_and_prerenders) retiró el envío legacy de `Purpose: prefetch`: registrar solo ese campo sería insuficiente.

Conviene usar etiquetas compatibles entre sí —navegación probable, prefetch/prerender, monitor corroborado, infraestructura Google, desconocido— y no forzar cuatro grupos excluyentes. Una carga especulativa puede pasar por Google y preceder a una visita humana.

El User-Agent `Chrome Privacy Preserving Prefetch Proxy` sobre `/.well-known/traffic-advice` describe una consulta de control, no prueba una visita a la landing. Para corroborar infraestructura, utilizar los [rangos del proxy publicados por Chrome](https://www.gstatic.com/chrome/prefetchproxy/prefetch_proxy_geofeed), la [verificación oficial de crawlers/fetchers de Google](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) y las [IPs de UptimeRobot](https://uptimerobot.com/help/locations/), sin equiparar cualquier IP de Google con el proxy, una persona o un clic.

## Petición concreta para Raiola —solo propuesta, no ejecutada

`LogFormat` y `CustomLog` admiten configuración de servidor/VirtualHost, **no `.htaccess`**. No se han añadido directivas ni workarounds. [Apache mod_log_config](https://httpd.apache.org/docs/2.4/mod/mod_log_config.html)

Solicitar al proveedor:

1. Formato efectivo del access log, muestra anonimizada y confirmación de las cabeceras que sobreviven a los proxies/CDN.
2. Un log diagnóstico temporal con fecha/zona horaria, host, método, ruta sin query, protocolo, estado final, bytes, duración, User-Agent y los siete headers siguientes.
3. Confirmación de qué peticiones servidas por Cloudflare no llegan al origen; retención corta y acceso restringido.

Ejemplo exclusivamente documental para que el administrador lo evalúe en el VirtualHost:

```apache
LogFormat "%t %v %m \"%U\" %H %>s %B %D ua=\"%{User-Agent}i\" site=\"%{Sec-Fetch-Site}i\" mode=\"%{Sec-Fetch-Mode}i\" dest=\"%{Sec-Fetch-Dest}i\" user=\"%{Sec-Fetch-User}i\" purpose=\"%{Purpose}i\" sec_purpose=\"%{Sec-Purpose}i\" x_purpose=\"%{X-Purpose}i\"" traffic_diag
CustomLog "logs/traffic_diag.log" traffic_diag
```

El ejemplo omite query, IP, cookies, autorización y Referer bruto. `%r`/`%q` incorporarían parámetros publicitarios: no usarlos en este nuevo diagnóstico. `%U` omite query, pero no elimina datos que alguien introduzca en la propia ruta. No registrar todas las cabeceras indiscriminadamente.

Antes de interpretar IPs ya disponibles, pedir su significado: `%a` puede haber sido reinterpretada por `mod_remoteip`; `%{c}a` es el peer de conexión. Confiar en `X-Forwarded-For`/`CF-Connecting-IP` exige proxies autorizados; no aceptar cualquier emisor. No se cambia esa configuración. [Apache mod_remoteip](https://httpd.apache.org/docs/2.4/mod/mod_remoteip.html)

## `/.well-known/traffic-advice`

**Recomendación: conservar el 404 por ahora.** El [explainer del protocolo](https://github.com/buettner/private-prefetch-proxy/blob/main/traffic-advice.md) lo contempla como ausencia de instrucciones y continuación del comportamiento predeterminado. No es un fallo de la landing.

[Chrome documenta](https://developer.chrome.com/blog/private-prefetch-proxy#traffic-control) que un JSON con `user_agent: "prefetch-proxy"` y `fraction` entre 0 y 1 permite reducir este tráfico; `disallow: true` permite rechazarlo. Requiere `application/trafficadvice+json` y UTF-8. La fracción no equivale a peticiones por segundo; el recurso puede cachearse. No es un mecanismo universal contra robots.

Solo habría motivo para incorporarlo si se midiera una carga o coste especulativo relevante. Aquí no se dispone de esa evidencia. Desactivarlo podría perder la ventaja de precarga en ciertas navegaciones; no hay base para prometer cambios en facturación de Ads o resolución de discrepancias analíticas. No se crea el archivo ni se modifica navegación, Ads o Cloudflare.

## Un GET con GCLID/GBRAID no acredita una persona

La URL puede ser precargada, reutilizada, copiada o solicitada por automatización. Google indica que en ocasiones el [GCLID se genera en la impresión](https://support.google.com/google-ads/answer/3095550?hl=en-AU). Su presencia no demuestra un clic humano, una página visible o un clic facturable; su repetición tampoco demuestra fraude.

Además, una navegación posterior puede reutilizar la respuesta del prefetch sin un segundo GET inequívoco; el proxy oculta la IP del usuario. [Chrome para administradores de red](https://developer.chrome.com/docs/privacy-security/private-prefetch-proxy-for-network-admins). Los logs describen peticiones, no personas ni sesiones completas. No se almacenan identificadores publicitarios adicionales ni se altera la atribución existente.

## Validación y alcance final

- Node 24.21.0. `npm run build`: PASS, 0 errores, 0 warnings, 0 hints.
- `npm run validate`: PASS; 206/206 tests unitarios (202 anteriores + 4 del favicon), integración del blog, 8/8 builds negativos editoriales, 2/2 regresiones SEO bloqueadas, 244/244 comprobaciones Apache y 108/108 escenarios de navegador.
- Las cuatro comprobaciones HTTP añadidas automáticamente a la matriz corresponden al nuevo recurso en los cuatro orígenes previstos. En el origen HTTPS canónico, `/favicon.ico` devuelve 200 directo, MIME `image/x-icon`, sin redirects y cuerpo byte-idéntico al ICO. Los otros tres orígenes mantienen la normalización aprobada de host/HTTPS.
- 66 páginas, 8 artículos publicados, 62 JSON-LD, 66 URLs protegidas/en sitemap. La comparación conserva los **82 archivos previos byte a byte** y añade únicamente `favicon.ico`: total **83 archivos**. Sin eliminaciones ni cambios en HTML, bundles, sitemap, RSS, robots, canonical, titles, descriptions o schemas.
- La RC anterior no se toca: `tucerrajerolocal-rc-2026-10-13.tar.gz` mantiene SHA-256 `ea27305fe041421f61cad9f623f0701ea6d9d6402662431e8344da07912fcb9c`. No se ejecuta `release:pack` sobre el proyecto real.

Archivos de esta tarea: `public/favicon.ico`, `scripts/validate-built-site.mjs`, `tests/favicon.test.mjs`, `tests/release-pack.test.mjs` y este informe. No se modifican páginas, metadata, schema, código cliente, consentimiento, proveedores, dependencias ni `.htaccess`. No se prepara RC ni se despliega.
