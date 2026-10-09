# F02 — contrato de URLs Apache incluido en el artefacto Astro

Fecha: **05/10/2026**. Alcance: routing y entrega estática. Sin despliegue, publicaciones, cambios editoriales, dependencias, CSS, componentes, tracking, consentimiento, formulario o schema.

## Causa de F02

Astro genera `ruta.html` mediante `output: 'static'`, `build.format: 'file'` y `trailingSlash: 'never'`, mientras navegación y canonicals utilizan `/ruta`. Las reglas Apache necesarias estaban únicamente en `../.htaccess`, fuera del build. Un `dist` aislado no conservaba por sí solo el contrato de producción.

La solución mantiene esas tres opciones Astro y todas las URLs históricas. `public/.htaccess` contiene el contrato completo; Astro lo copia sin transformaciones a `dist/.htaccess`. El build real ha confirmado la preservación del dotfile: no hace falta un hook de copia adicional ni recordar un paso manual de publicación.

## Auditoría del legacy, línea por línea

Se leyó íntegramente `web_netlify/.htaccess`; permanece sin modificar.

| Líneas legacy | Función y decisión |
| --- | --- |
| 1–2 | Comentario y `RewriteEngine On`: se conserva la activación. |
| 3–6 | Separador y www → HTTPS sin www: se sustituye por canonicalización a un dominio fijo. El host no se toma de una captura arbitraria. |
| 7–10 | Separador y HTTP → HTTPS: se combina con el control de host después de las normalizaciones específicas, evitando cadenas para páginas válidas. |
| 11–15 | Quitar `.html` externo cuando existe el archivo: se conserva el contrato y la distinción mediante `THE_REQUEST`. El destino absoluto canónico resuelve también host/protocolo en el mismo 301. |
| 16–20 | Resolver URL limpia mediante `.html`: se corrige el patrón amplio, se añade `!-f`, se mantiene `!-d`, se verifica el candidato completo desde la captura de la ruta y se usa `[END]`. |
| 21–23 | Separador y `Options -Indexes`: se conserva. Se añade `-MultiViews` para que la negociación de contenidos no resuelva otras extensiones antes de las reglas. |
| 24–28 | Comentario y `Header set Connection keep-alive`: se retiran; esa cabecera no configura el KeepAlive del servidor y no es necesaria para el routing estático. |
| 29–45 | Compresión DEFLATE por MIME: se conserva para texto, HTML, CSS, JS, JSON, XML, RSS y SVG. Se eliminan WOFF2 ya comprimido y MIME legacy redundantes; no se añade Brotli ni módulos nuevos. |
| 46–60 | Expires para imágenes/fuentes durante un año y CSS/JS durante un mes: se sustituye por una política que distingue nombres versionados por hash de archivos con nombre estable. |

El legacy no contiene normalización de slash, regla de `/index`, Brotli, CSP, HSTS, redirecciones editoriales ni fallback de aplicación. Tampoco tenía un `Cache-Control` explícito, aparte del que genere `mod_expires`. No hay reglas que sea necesario copiar por depender de un artículo HTML legacy concreto.

## Reproducción de la recursión y solución

Antes de editar reglas se sirvió una copia del build con **el `.htaccess` legacy exacto** en Apache 2.4.62 aislado, incluyendo TLS real:

| Petición | Resultado previo |
| --- | --- |
| `/zonas/carabanchel` | 200 |
| `/zonas/carabanchel.html` | 301 a limpia, después 200 |
| `/zonas/carabanchel/` | 500, `AH00124: Request exceeded the limit of 10 internal redirects` |

Apache separa el slash final como `PATH_INFO`; `REQUEST_FILENAME` puede continuar apuntando al prefijo `carabanchel`, por lo que el test `REQUEST_FILENAME.html -f` sigue siendo verdadero. El patrón `^(.*)$` vuelve a incorporar el path completo y añade `.html` repetidamente. `[L]` termina solo la ronda actual de reescritura, no la siguiente pasada de `.htaccess`.

Se corrige de forma general, sin excepciones por distrito:

1. La variante `/ruta/` se redirige a `/ruta` únicamente si no es un directorio real y existe `DOCUMENT_ROOT/ruta.html`.
2. La reescritura interna excluye rutas terminadas en slash, archivos físicos y directorios físicos.
3. Se prueba la existencia de `DOCUMENT_ROOT/$1.html`, calculada a partir de la ruta completa capturada, no del prefijo de `REQUEST_FILENAME`.
4. `[END]` evita nuevas rondas per-directory después de resolver la ruta.

Evidencia previa: directorio temporal `tcl-f02-legacy-4phjd5c5`, con configuración, resultados HTTP y trace de `mod_rewrite`. No se aumentó el límite de recursión para ocultar el problema.

## Reglas finales y orden

El archivo íntegro y autoritativo es [`public/.htaccess`](../public/.htaccess). Orden:

1. `Options -Indexes -MultiViews`, `DirectoryIndex index.html`, `RewriteEngine On`.
2. Consolidación de bombines 2024, condicionada a existencia del destino.
3. `/index`, `/index.html`, `/index/` → home, solo si el cliente lo ha solicitado.
4. `.html` externo existente → URL limpia canónica.
5. Slash final de página existente → URL limpia canónica.
6. Canonicalización restante a HTTPS sin www.
7. Resolución interna de URL limpia hacia HTML existente.
8. Compresión y caché moderada.

Fragmentos centrales:

```apache
RewriteCond %{DOCUMENT_ROOT}/blog/mejores-bombines.html -f
RewriteRule ^blog/mejores-bombines-2024(?:\.html|/)?$ https://tucerrajerolocal.com/blog/mejores-bombines [R=301,L]

RewriteCond %{THE_REQUEST} \s/+index(?:\.html|/)?[?\s]
RewriteRule ^index(?:\.html|/)?$ https://tucerrajerolocal.com/ [R=301,L]

RewriteCond %{THE_REQUEST} \s/+[^?\s]*\.html[?\s]
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^(.+)\.html$ https://tucerrajerolocal.com/$1 [R=301,L]

RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+?)/+$ https://tucerrajerolocal.com/$1 [R=301,L]

RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^tucerrajerolocal\.com$ [NC]
RewriteRule ^ https://tucerrajerolocal.com%{REQUEST_URI} [R=301,L,NE]

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^((?:[^/]+/)*[^/]+)$ $1.html [END]
```

`THE_REQUEST` no cambia con la resolución interna, de modo que `/` puede servirse mediante `index.html` sin redirigirse a sí misma. Los redirects específicos preceden al control de host/protocolo y apuntan directamente al destino canónico; no pasan primero por la variante limpia del host incorrecto. Las queries se conservan de forma nativa, sin `QSD`, `QSA`, cookies o tratamiento de tracking.

No hay fallback a `index.html`: una ruta desconocida no se transforma en una página arbitraria.

## Directorios reales y endpoints

Se mantiene **DirectorySlash activado por defecto**. `/blog`, `/images` y `/_astro` son directorios físicos, no páginas canónicas. Apache puede redirigirlos a su variante con slash y denegar el listado mediante `-Indexes`; eso no es un fallo de normalización de páginas. No se crea `/blog/` como duplicado del índice: la página sigue siendo `/blog/indice`.

La condición `!-f` deja pasar CSS, JS, imágenes, fuentes, favicon o cualquier archivo físico existente. `!-d` preserva directorios. Robots y XML se sirven como archivos, no como HTML. No se añade `AcceptPathInfo Off`: el handler estático ya lo rechaza por defecto y se comprueban peticiones con sufijos indebidos en Apache.

Documentación primaria consultada: [DirectorySlash](https://httpd.apache.org/docs/2.4/mod/mod_dir.html#directoryslash), [MultiViews](https://httpd.apache.org/docs/2.4/content-negotiation.html#multiviews), [END y fases de rewrite](https://httpd.apache.org/docs/2.4/rewrite/flags.html#flag_end), [AcceptPathInfo](https://httpd.apache.org/docs/2.4/mod/core.html#acceptpathinfo).

## Redirect 2024 y borradores

La regla aprobada se integra antes de cualquier normalización genérica. El fragmento `deployment/apache/blog-legacy-redirects.conf` se conserva como referencia y un test exige que coincida con el bloque integrado; **no se copia manualmente ni se incluye con `Include` desde un archivo externo**.

La condición `-f` es deliberada: con el build actual, el destino está en `draft: true` y no hay HTML; por tanto, no se activa un 301 hacia un 404. Cuando una publicación autorizada incluya `blog/mejores-bombines.html` en el release, las tres variantes de origen irán directamente al destino limpio en un único 301. No hace falta modificar el `.htaccess` ni ningún flag adicional al publicar.

Se prueba por separado la activación en una copia temporal con un HTML mínimo de destino. Ese fixture no es un artículo publicado y nunca entra en el `dist` principal. La disponibilidad del fichero no sustituye la aprobación editorial; el pipeline de contenido sigue controlando qué borradores se generan.

Al reemplazar un sitio legacy deben revisarse las URLs de artículos que aún se conserven allí: este build no publica automáticamente sus equivalentes en borrador. El despliegue y esa coordinación siguen requiriendo autorización.

## Caché y compresión

- HTML, XML y TXT —incluido robots— reciben `Cache-Control: no-cache` para permitir almacenamiento con revalidación, sin congelar contenido.
- Los recursos con nombre que contiene un hash de al menos ocho caracteres y extensión de asset reciben `public, max-age=31536000, immutable`. Los assets generados actuales de Astro cumplen ese patrón; el logo `logo.png` no.
- Imágenes/fuentes sin hash conservan caché moderada de una semana mediante `mod_expires`, en lugar del año del legacy para nombres estables.
- No se introduce caché larga para redirects ni errores.
- Se conserva gzip para texto y se incorpora SVG; no se recomprimen PNG, AVIF, WebP ni WOFF2. No se instala ni exige Brotli.
- No se añaden CSP, HSTS ni cabeceras complejas; se retira la cabecera `Connection` forzada.

Headers, Expires y Deflate están protegidos con `IfModule`; las reglas esenciales de `mod_rewrite` no se ocultan tras un guard que permitiría servir el sitio con routing incompleto.

## Pruebas automatizadas

`npm run validate` ejecuta una etapa nueva `scripts/validate-routing.mjs` después de comprobar el HTML. Exige que `dist/.htaccess` exista, sea byte a byte idéntico a `public/.htaccess` y preserve el contrato estructural aprobado.

`tests/routing.test.mjs` añade seis pruebas, con mutaciones negativas para reproducir configuraciones incorrectas: dotfile ausente/divergente, redirect específico fuera de orden o sin condición de publicación, pérdida de `[END]`, retorno al patrón que admite slash, pérdida de guardas de archivos/directorios/HTML existente, home sin `THE_REQUEST`, pérdida de `.html`, desactivación de DirectorySlash y manipulación de queries.

Estas pruebas son estáticas, deliberadamente pequeñas; no implementan un segundo motor de Apache. En esta fase original, la semántica de HTTP se comprobaba mediante `npm run test:routing-apache`, separado de la puerta de calidad.

**Estado actual (nota del 09/10/2026):** desde la investigación RC del 06/10/2026, `npm run validate` incluye `scripts/test-routing-apache.mjs --browser`, con Apache real y navegador. Requiere Apache, curl, OpenSSL y Chrome/Chromium; no depende de Docker. `npm run test:routing-apache` sigue disponible como ejecución aislada. Véase [validation.md](./validation.md). La descripción anterior queda conservada como historia de esta auditoría, no como instrucciones vigentes.

## Matriz Apache real y herramienta de pre-release

Desde `astro/`, tras generar el build:

```sh
npm run validate
npm run test:routing-apache
```

Se puede elegir dónde conservar evidencia:

```sh
npm run test:routing-apache -- --evidence /tmp/tcl-routing-evidence
```

El script requiere Node 24, Apache 2.4 con módulos compartidos, curl y OpenSSL. Los valores por defecto corresponden al Apache nativo de macOS usado en esta auditoría. Permite indicar `APACHE_BIN`, `APACHE_MODULE_DIR`, `APACHE_MIME_TYPES`, `OPENSSL_BIN` y `CURL_BIN` si las herramientas están en otro lugar. No instala software ni depende de Docker. La ausencia de una herramienta o módulo hace fallar la prueba explícitamente.

Procedimiento real ejecutado:

- Copia exacta de **todo `dist`**, incluida `.htaccess`, a un directorio temporal. Se comparan sus hashes antes de arrancar.
- Configuración Apache, PID, logs, runtime, certificado y clave exclusivamente temporales; puertos efímeros enlazados solo a loopback. No se altera `/etc/apache2` ni se utiliza `apachectl`.
- **TLS real**, con certificado SAN local confiado explícitamente mediante `curl --cacert`. No se usa `-k` ni headers para simular HTTPS.
- HTTP/HTTPS con y sin www se conectan a `127.0.0.1` mediante `--connect-to`. Cada destino de redirect se valida antes de seguirlo: nunca se contacta producción.
- Máximo tres redirects externos; cualquier exceso, status inesperado o `AH00124` falla la prueba. Los cuerpos 200 se comparan byte a byte con el fichero físico esperado, después de descomprimir gzip.
- Finalización limpia de Apache en éxito, error o señal de interrupción, con comprobación de que el `dist` principal no ha cambiado.

**Resultado: 232/232 casos PASS**, Apache 2.4.62, curl 8.7.1 y OpenSSL 3.6.4 para generar el certificado. Apache terminó con exit 0. La [matriz completa](./raiola-routing-matrix.md) registra por petición: status, Location, saltos, URL final, Content-Type y fichero físico.

| Grupo | Casos | Resultado |
| --- | ---: | --- |
| Todas las páginas públicas limpias | 58 | 200, cero saltos, contenido idéntico al HTML físico, `no-cache` y gzip |
| Home/index y cinco familias de rutas, en cuatro hosts/protocolos | 76 | URL canónica 200; variantes `.html`/slash/host/protocolo convergen en un único 301 |
| Queries con espacios escapados y claves repetidas | 6 | Conservadas, un 301 y respuesta final idéntica |
| Todos los recursos y endpoints disponibles, cuatro hosts/protocolos | 60 | MIME correcto, cuerpo idéntico, caché prevista; binarios sin recompresión |
| Inexistentes y PATH_INFO impropio | 7 | 404 real, sin redirects ni HTML de fallback |
| Directorios físicos `/blog`, `/images`, `/_astro` | 6 | DirectorySlash normal; sin listado (403), sin bucles |
| Tres variantes 2024 sobre build real, destino aún borrador | 3 | 404, cero saltos; protección de publicación activa |
| Destino disponible en fixture aislado, variantes 2024 y destino | 16 | Orígenes 301 directo a URL definitiva; destino 200; slash corregido |

No hay favicon, fuentes ni imágenes optimizadas en el artefacto actual. No se inventaron para engrosar la matriz: se probaron los **15 recursos existentes**, incluyendo el logo PNG, CSS/JS y robots/sitemaps/RSS. Se comprueban además `/zonas/carabanchel.html/extra` y `/images/header/logo.png/extra` → 404.

Máximo observado: **un salto externo**, sin recursiones. El fixture de publicación se añade solo después de completar el escenario exacto del build; nunca se modifica un MDX, su `draft` o el release principal.

Evidencia completa local: directorio temporal `tcl-f02-yuvvy060/apache/run-lF5HoN`, con `matrix.json`, headers y cuerpos por salto, `environment.json`, manifiestos, logs y `server-stopped.json`. La reproducción previa se conserva en `tcl-f02-yuvvy060/legacy-reproduction`. No se incorporan certificados/clave ni cientos de cuerpos HTTP al repositorio; la matriz documental sí se conserva.

## Validación final e integridad

- `npm run validate`: **PASS**.
- **156/156 tests**, incluidos seis tests nuevos de routing y la adaptación del test del fragmento editorial a su condición de existencia.
- Integración aislada del blog y **8/8 builds negativos** correctos.
- **58 páginas públicas**, **53 JSON-LD parseables**, **0 errores, 0 warnings y 0 hints**.
- `dist/.htaccess` presente y byte a byte idéntico a `public/.htaccess`.
- **74/74 archivos públicos anteriores idénticos**; único archivo público nuevo: `.htaccess` (**75 archivos totales**).
- Ninguna diferencia en HTML, canonicals, metadata, sitemap, robots, JSON-LD, copy, estilos, tracking o scripts cliente.
- Todos los artículos continúan en borrador; no se generan nuevos HTML de blog.
- `.htaccess` legacy, configuración Astro y dependencias/lockfile intactos.

El log integral está en `/tmp/tcl-f02-validate.log`; la baseline y comparación de integridad en el directorio temporal `tcl-f02-yuvvy060`.

### Archivos de esta ronda

Nuevos:

- `public/.htaccess`.
- `scripts/lib/routing-validation.mjs`, `scripts/validate-routing.mjs` y `scripts/test-routing-apache.mjs`.
- `tests/routing.test.mjs`.
- `docs/raiola-routing-audit.md` y `docs/raiola-routing-matrix.md`.

Actualizados:

- `package.json`: solo el comando `test:routing-apache`.
- `scripts/validate.mjs`: etapa de comprobación del routing después del build.
- `deployment/apache/blog-legacy-redirects.conf` y `tests/blogLegacyRedirects.test.mjs`: condición de existencia e integración del fragmento.
- `docs/full-technical-audit.md`: nota de resolución fechada, sin eliminar el hallazgo histórico.
- `docs/validation.md`, `docs/blog-deployment-seo.md` y `docs/blog-legacy-redirects.md`: estado actual y procedimiento reproducible.

No hay archivos eliminados y todo `src/` permanece idéntico a la baseline. `dist/.htaccess` es el único resultado público nuevo, generado a partir de `public/`.

## Estado de F02 y comprobaciones exclusivas de Raiola

**F02 resuelto a nivel de artefacto y Apache local.** No se ha desplegado ni acreditado el estado del servidor de producción.

En el despliegue autorizado queda comprobar exclusivamente la integración con el entorno real:

1. Que el document root sea la raíz de este `dist`, se transfieran los dotfiles y el `.htaccess` nuevo sustituya al anterior, sin concatenar reglas duplicadas ni omitirlo desde la herramienta de subida.
2. Que `mod_rewrite` y los permisos `AllowOverride` necesarios estén habilitados; confirmar disponibilidad de Headers/Expires/Deflate y MIME efectivos. No se presupone que el hosting tenga idénticos módulos a la máquina de prueba.
3. Que un proxy, virtual host o panel de Raiola no introduzca redirecciones previas o termine TLS sin comunicar correctamente HTTPS a Apache. No se confía por defecto en `X-Forwarded-Proto` enviado por el cliente. Si el proveedor tiene esa topología, verificar su contrato antes de cambiar reglas.
4. Repetir el smoke test público de `/`, index, rutas limpias, `.html`, slash, HTTP/www, queries, recursos, directorios y 404. Comprobar que caches del proveedor o del navegador no conserven antiguos 301 durante la prueba.
5. Coordinar la transición de los artículos legacy aún en borrador. Confirmar destino 200 antes de considerar activado el redirect 2024; con el build actual la condición lo mantiene inactivo. Ninguna regla publica contenido por sí misma.

No quedan pasos manuales para copiar un fragmento de routing al release. Permanecen fuera de esta tarea F16, FormSubmit y cualquier otro cambio no solicitado.
