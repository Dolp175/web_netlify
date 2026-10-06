# Cierre de las URLs legacy del blog

> **Actualización F02 — 05/10/2026:** la regla ya está integrada en `public/.htaccess` y se copia a `dist/.htaccess`, con condición de existencia del HTML de destino para no redirigir hacia un borrador ausente. No se debe insertar manualmente el fragmento. La recursión general de slash quedó corregida y probada en Apache. Véase [raiola-routing-audit.md](./raiola-routing-audit.md) para el estado vigente. El informe que sigue conserva la preparación y las pruebas anteriores como historia; sus instrucciones de integración pendiente quedan sustituidas por esta actualización.

Decisión aprobada el **05/10/2026**. Alcance: consolidar la URL de bombines de 2024 mediante un 301 Apache. No se publica ningún artículo, no se despliega y no se cierra F02 en esta tarea.

## Destino y estado editorial

`/blog/mejores-bombines-2024` se retira como artículo independiente. La guía revisada `/blog/mejores-bombines` consolida su intención y contenido útil; no se vuelve a evaluar la convivencia editorial.

`src/content/blog/mejores-bombines.mdx` existe, declara exactamente `slug: mejores-bombines` y conserva `draft: true`. No existe ni se crea `mejores-bombines-2024.mdx`. No se modifican contenido, metadata, fechas, categorías, relacionados o enlaces cruzados de ningún artículo.

| URL histórica | Decisión final | Estado actual en Astro |
| --- | --- | --- |
| `/blog/mejores-bombines` | Conservada y reescrita; destino de la consolidación | MDX en borrador |
| `/blog/mejores-cerrojos` | Conservada y reescrita | MDX en borrador |
| `/blog/mejores-marcas-cerraduras` | Conservada y reescrita | MDX en borrador |
| `/blog/porque-cerrajero-madrid-es-caro` | Conservada y reescrita | MDX en borrador |
| `/blog/mejores-bombines-2024` | 301 permanente a `/blog/mejores-bombines` | Fragmento Apache preparado; activación pendiente de F02 y disponibilidad del destino |

La decisión editorial es definitiva; «borrador» y «pendiente» describen la publicación/integración técnica, no una reconsideración de la consolidación.

## Capa de routing y regla exacta

La auditoría previa confirma:

- El `.htaccess` legacy de la raíz del repositorio tiene reglas de www, HTTPS, eliminación de `.html` condicionada a la existencia del archivo y reescritura interna hacia `.html`.
- No tiene una regla general de eliminación de slash final.
- No existe `.htaccess` en `astro/public` ni en `astro/dist`, ni un mecanismo equivalente de redirects configurado en Astro. **F02 sigue abierto.**
- Se mantienen `build.format: 'file'` y `trailingSlash: 'never'`.

El fragmento preparado es [`deployment/apache/blog-legacy-redirects.conf`](../deployment/apache/blog-legacy-redirects.conf):

```apache
RewriteRule ^blog/mejores-bombines-2024(?:\.html|/)?$ https://tucerrajerolocal.com/blog/mejores-bombines [R=301,L]
```

Es una regla para el **`.htaccess` raíz del document root de Raiola**. El patrón no comienza por `/` porque se evalúa en contexto de directorio. No es una configuración completa ni se debe usar para sustituir el `.htaccess` existente.

No se incluye automáticamente en `public/`/`dist`: un archivo parcial podría reemplazar las reglas generales que resuelven las rutas limpias y el contrato de hosting no está cerrado. El fragmento no crea una infraestructura alternativa, una página Astro, JavaScript, meta refresh ni canonical de redirección. Su inclusión efectiva en el `.htaccess` de producción corresponde al cierre de F02.

### Punto exacto de integración

Insertar el contenido del fragmento **inmediatamente después de `RewriteEngine On`**, antes de la primera regla general:

1. `RewriteEngine On` existente.
2. Regla específica de consolidación anterior.
3. Reglas generales de host y HTTPS.
4. Eliminación genérica de `.html` y, si F02 la incorpora, normalización de slash final.
5. Reescritura interna de las URLs sin extensión hacia el archivo `.html`.
6. Resto de opciones de servidor existentes, sin alterarlas por este redirect.

Así, las tres variantes se redirigen directamente al mismo destino HTTPS sin www, sin `.html` y sin slash final. No se requiere que exista el HTML de origen. La regla específica termina la ronda con `[R=301,L]`; el destino no coincide con su patrón, por lo que no puede volver a redirigirse por ella. Las reglas generales deben distinguir petición externa y reescritura interna, como hace el legacy con `THE_REQUEST` al retirar `.html`.

Si Raiola aplica redirecciones de host/HTTPS en un proxy o virtual host **antes** de procesar `.htaccess`, el orden local no controla esos saltos anteriores. Debe verificarse en el smoke test real; no se acredita aquí la configuración del proveedor.

### Condición de activación

El destino debe responder **200 en su URL canónica** antes de activar la consolidación. Actualmente está en borrador y el build Astro no genera `blog/mejores-bombines.html`: no se debe subir únicamente este build y activar un 301 que termine en 404.

Al cerrar F02 habrá que coordinar la disponibilidad del destino —conservado en legacy durante la transición o publicado en Astro con autorización— y la inserción de la regla. Esta tarea no cambia `draft`, no publica y no modifica el `.htaccess` legacy.

## Query strings

La sustitución no añade una query, no termina en `?` y no incluye `QSD` ni `QSA`. Apache conserva naturalmente la query de origen al redirigir, sin concatenaciones especiales. Por ejemplo, `?utm_source=prueba` permanece en el `Location`; el path canónico sigue siendo `/blog/mejores-bombines`.

No se añaden cookies, almacenamiento, eventos ni lógica de tracking. Documentación primaria: [tratamiento de query strings de RewriteRule](https://httpd.apache.org/docs/2.4/mod/mod_rewrite.html#rewriterule) y [flags de mod_rewrite](https://httpd.apache.org/docs/2.4/rewrite/flags.html).

## Referencias internas auditadas

Búsqueda completa en `/astro`, con build revisado por separado:

| Lugar previo | Tipo | Tratamiento |
| --- | --- | --- |
| `docs/blog-reference-audit.md` | Inventario histórico | Se conserva |
| `docs/blog-cross-editorial-audit.md` | Auditoría anterior que dejaba pendiente la decisión | Se conserva como historia; esta decisión fechada la sucede |
| `docs/blog-new-article-door-security.md` | Investigación y contraste con el legacy 2024 | Se conserva |
| `docs/blog-architecture.md` | Ejemplo operativo que aún contemplaba crear el slug 2024 | Se sustituye por un ejemplo de `mejores-bombines` y se documenta la decisión nueva |

No había referencias al slug retirado en contenido MD/MDX, navegación, páginas, componentes, relacionados o tests existentes. Por tanto, **cero enlaces editoriales/públicos que corregir**. Las nuevas referencias son el fragmento, sus pruebas y esta documentación; no crean enlaces comerciales hacia una redirección.

La checklist de deployment enlaza ahora este inventario y separa la decisión editorial cerrada de la integración HTTP pendiente. No se borran ni se reescriben auditorías históricas para aparentar que la decisión ya existía.

## Pruebas reproducibles

`tests/blogLegacyRedirects.test.mjs` entra automáticamente en `npm run validate` y comprueba:

- Una única regla, destino canónico aprobado y 301 terminal.
- Coincidencia de las tres variantes y no coincidencia con el destino ni rutas ajenas.
- Existencia y unicidad del slug de destino; ausencia de un artículo con slug 2024 y de referencias editoriales al retirado.

Estas pruebas son validaciones estáticas del contrato: no se presentan como una emulación del motor Apache ni acreditan por sí solas respuestas HTTP en Raiola.

### Apache local real

Probado con **Apache 2.4.62**, configuración independiente, copia de `dist`, `.htaccess` legacy completo y el fragmento insertado en el orden anterior. Todos los archivos de configuración, certificado, PID, mutex, logs y document root se guardan en un directorio temporal. No se modifica la configuración Apache del sistema ni se utiliza `apachectl`.

Las peticiones HTTP/HTTPS se conectan exclusivamente a `127.0.0.1` en puertos altos. `curl --connect-to` remapea tanto el dominio canónico como www, incluidos los destinos al seguir redirects; no se contacta producción. Se confía explícitamente en el certificado temporal con `--cacert`, con resultado de verificación TLS 0; no se desactiva la verificación TLS. El servidor temporal se detiene tras la prueba.

Se comparan dos escenarios:

1. **Build real actual:** sin HTML de destino, porque el MDX sigue en borrador.
2. **Fixture aislado:** se añade exclusivamente en la copia temporal un HTML mínimo en el destino para probar la entrega futura. No se renderiza ni publica el artículo real, no se cambia ningún frontmatter y no se añade el fixture al proyecto.

En esta tabla, **D** significa `https://tucerrajerolocal.com/blog/mejores-bombines`; «—» significa sin cabecera `Location`. Los orígenes sin dominio se solicitan sobre HTTPS canónico.

| Origen | Primer status / Location | Saltos | URL final | Status final: build actual / fixture |
| --- | --- | ---: | --- | --- |
| `/blog/mejores-bombines-2024` | 301 / D | 1 | D | 404 / 200 |
| `/blog/mejores-bombines-2024.html` | 301 / D | 1 | D | 404 / 200 |
| `/blog/mejores-bombines-2024/` | 301 / D | 1 | D | 404 / 200 |
| `/blog/mejores-bombines-2024.html?utm_source=local-audit&utm_campaign=redirect-check` | 301 / D con la misma query | 1 | D con la misma query | 404 / 200 |
| `http://tucerrajerolocal.com/blog/mejores-bombines-2024.html` | 301 / D | 1 | D | 404 / 200 |
| `https://www.tucerrajerolocal.com/blog/mejores-bombines-2024/` | 301 / D | 1 | D | 404 / 200 |
| `http://www.tucerrajerolocal.com/blog/mejores-bombines-2024` | 301 / D | 1 | D | 404 / 200 |
| `/blog/mejores-bombines` | 404 / — en build; 200 / — en fixture | 0 | D | 404 / 200 |
| `/blog/mejores-bombines.html` | 404 / — en build; 301 / D en fixture | 0 / 1 | Origen en build; D en fixture | 404 / 200 |
| `/ruta-inexistente-auditoria-redirect` | 404 / — | 0 | Misma URL solicitada | 404 / 404 |

Las tres variantes aprobadas no generan cadenas ni bucles. La variante `.html` del destino depende de la condición `-f` existente en el legacy: no redirige mientras el archivo no existe; al existir, converge en un único 301. El 404 final del escenario real demuestra por qué la activación necesita disponibilidad del destino y no debe confundirse con un fallo del fragmento.

### Hallazgo adicional de F02, sin corregir

Se completaron **26 casos HTTP**, incluyendo un control con el `.htaccess` legacy original sin el fragmento. El destino con barra final —**`/blog/mejores-bombines/`, no el origen 2024/**— produce 500 por recursión de reescritura interna cuando existe `mejores-bombines.html`. Se reproduce igual sin la regla nueva; no se atribuye al redirect de consolidación. El legacy no normaliza ese slash y su regla genérica de resolución requiere revisión en F02.

| Caso adicional | Status / Location | Saltos externos | URL final |
| --- | --- | ---: | --- |
| Destino con slash, build real sin HTML | 404 / — | 0 | `https://tucerrajerolocal.com/blog/mejores-bombines/` |
| Destino con slash, fixture con HTML y fragmento | 500 / — | 0 | Misma URL con slash |
| Destino con slash, control legacy sin fragmento | 500 / — | 0 | Misma URL con slash |

No se modifica ese comportamiento global en esta tarea. La regla nueva dirige siempre al destino limpio, que responde 200 con el fixture y no reproduce la recursión. Este hallazgo debe resolverse al cerrar F02, antes de considerar verificado el contrato general de URLs en Raiola.

Los resultados, comandos por caso y headers completos están en `apache-http/results.json`, `*.command.json` y `*.headers`, bajo el directorio temporal `tcl-redirect-2024-d9izwidv`. El script `apache-http/run-apache-test.py` reproduce la prueba local. No se guardan certificados ni claves temporales en el repositorio.

## Validación final

`npm run validate`: **PASS** con Node 24.21.0.

- **150/150 tests**; tres pruebas nuevas del contrato de consolidación.
- **8/8 builds negativos** y la integración aislada del blog correctos.
- **0 errores, 0 warnings y 0 hints**.
- **58 HTML públicos**, sin ninguna ruta nueva generada por el redirect.
- **74/74 archivos públicos byte a byte idénticos** a la baseline de esta tarea.
- Sin slug 2024 en ningún archivo público: no hay HTML/canonical propio, índice, LatestPosts, RSS, relacionados o sitemap parcial/global para la URL retirada.
- Los ocho documentos actuales de la colección (siete artículos y el borrador de ejemplo) mantienen `draft: true`; ningún contenido editorial cambia.
- De los 327 archivos preexistentes, solo cambian dos documentos: `blog-architecture.md` y `blog-deployment-seo.md`. Se añaden el fragmento Apache, sus tests y este informe. No se modifica ningún archivo legacy, dependencia, layout, componente, CSS, script cliente o configuración Astro.

El log completo de validación está en `/tmp/tcl-redirect-validate.log`; las huellas anteriores y la comparación final se conservan en el mismo directorio temporal de pruebas.

## Smoke test pendiente en Raiola

Antes de activar o dar por verificado el redirect en producción:

1. Confirmar que D responde 200 y que la transición no elimina el destino mientras sigue en borrador Astro.
2. Integrar el fragmento en el `.htaccess` raíz real según el orden indicado, dentro del cierre de F02; conservar las demás reglas aprobadas.
3. Verificar las tres variantes de origen, con y sin query, y registrar 301, `Location`, un único salto y respuesta 200 final.
4. Verificar HTTP/www por si el proveedor normaliza antes de `.htaccess`, así como destino limpio, `.html`, slash e inexistente. No asumir que el resultado del Apache local acredita las reglas de proxy/virtual host de Raiola.
5. Comprobar sitemap, RSS, canonicals y enlaces al publicar el destino; nunca incorporar la URL 2024 como página indexable.

No se despliega, no se publica y no se continúa con otros hallazgos por este trabajo.
