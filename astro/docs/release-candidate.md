# Release candidate — 6 de octubre de 2026

**Preparado para despliegue manual; no desplegado.** No se ha accedido a Raiola, cambiado DNS, hecho push ni cambiado de rama. Esta nota acredita el artefacto local, no las comprobaciones del entorno real.

## Identificación

- Rama: `astro-rebuild`.
- Commit de fuentes: **`6c415aab95ffec7c01528cc70d39c86f443bc4e7`** (`6c415aa`).
- Mensaje: `release: prepare Astro production release candidate`.
- Node: **24.21.0**; npm: **11.19.0**; instalación determinada por `package-lock.json`.
- Artefacto: `releases/tucerrajerolocal-rc-2026-10-06.tar.gz` (944.267 bytes).
- Ubicación local: `/Users/jordi/Documents/web_netlify/astro/releases/tucerrajerolocal-rc-2026-10-06.tar.gz`.
- SHA-256: **`56f874adca9deb4ebe039c19be10c43e3244273f7ad6ebee6dfccbc1c45f9b9d`**.
- Manifiesto individual: `releases/tucerrajerolocal-rc-2026-10-06.manifest.sha256`.
- SHA-256 del manifiesto: `cae0fef254e360b4fe1eeb76a7133b2be6201186f10457f7b65ac749c9942690`.

La nota se versiona en un commit documental posterior para poder citar el commit real de fuentes y el hash final sin referencias circulares. Ese segundo commit no cambia el código ni el artefacto. El archivo comprimido contiene **82 archivos directamente en su raíz/rutas de publicación**, incluida `.htaccess`; no contiene una carpeta contenedora `dist`, fuentes, documentación, dependencias, `.env`, credenciales ni fixtures.

## Git e inclusiones

Inicio: **14 archivos modificados, 308 nuevos, 0 eliminados**, todos dentro de `astro`; índice vacío. El commit de fuentes incluye **322 archivos cambiados**: 15 modificados (incluido el ajuste de exclusiones de `.gitignore`) y 307 nuevos. El proyecto Astro queda con 336 archivos versionados antes de esta nota.

Se incluyen fuentes y contenido aprobados, configuración y lockfile, scripts de validación, tests y fixtures consumidos por estos, documentación y evidencia histórica permanente citada por las auditorías. Las 21 capturas y sus mediciones documentales no forman parte del artefacto público. `.env.example` solo contiene tres nombres de variables públicas con valores vacíos. Los patrones de autenticación encontrados en tests son datos sintéticos negativos; no se detectaron credenciales reales, claves privadas o symlinks entre los candidatos.

Excluidos: `.env` y variantes locales, `node_modules/`, `.astro/`, `dist/`, `*.log`, `.DS_Store`, `docs/visual-fixes-round1-evidence/validate-final.txt` (log generado pese a su extensión), `releases/` y temporales externos de ejecución. Se mantienen en local, sin añadirlos a Git. No hay cambios funcionales, editoriales, de dependencias, tracking, formulario, schema, diseño, SEO o routing en esta preparación; solo exclusiones de Git y esta nota.

## Comprobaciones ejecutadas

| Comprobación | Resultado |
| --- | --- |
| `npm run validate`, proyecto principal | **PASS: 163/163 tests; 8/8 builds negativos** |
| `NODE_ENV=production npm run build`, después del commit | **PASS; 0 errores, 0 warnings, 0 hints** |
| `npm run test:routing-apache -- --evidence /tmp/tcl-rc-apache-20261006` | **239/239 PASS**, Apache 2.4.62, HTTP y TLS reales sobre loopback |
| Instalación limpia desde el commit y `npm run validate` | **PASS: 163/163 tests; 8/8 negativos; 0 errores, warnings o hints** |
| Páginas / JSON-LD | **65 páginas públicas / 61 bloques válidos** |
| Blog real | **7 artículos publicados**; ejemplo en draft excluido |
| Sitemap global / sitemap blog / RSS | **65 URLs / 8 URLs / 7 entradas** |
| Robots y `.htaccess` | Robots permite crawling y referencia sitemap global; `.htaccess` idéntico a `public/.htaccess` |
| Reproducibilidad | **82/82 archivos byte-idénticos** entre el build validado, el build posterior al commit y la exportación limpia |
| Archivo comprimido | 82 archivos regulares; sus hashes coinciden con `dist` y el manifiesto; sin rutas absolutas, symlinks ni recorridos `..` |

La suite Apache comprueba las **65 rutas limpias → 200**, variantes `.html`/barra final → 301 canónico, `/index`, `/index.html`, `/index/` → `/`, HTTP/www, queries conservadas y `/blog/mejores-bombines-2024` → `/blog/mejores-bombines` con destino publicado 200. También verifica 404 reales, ausencia de listado de directorios y los 15 recursos públicos no HTML (XML, robots, CSS, JS, logo/favicon), con cuerpo, MIME, caché y compresión. Las variantes se prueban en una matriz representativa y en el redirect legacy; la cobertura de rutas limpias sí incluye todas las páginas. No se ha presentado esta prueba local como validación de Raiola.

Evidencia de esta ejecución: `/tmp/tcl-rc-validate.log`, `/tmp/tcl-rc-production-build.log`, `/tmp/tcl-rc-clean-validate.log`, `/tmp/tcl-rc-apache-20261006/run-aHm0Ze/summary.json` y `matrix.json`. `/tmp/tcl-rc-current.txt` localiza manifiestos de origen, métricas y copia limpia. Son temporales excluidos del repositorio; los resultados relevantes quedan recogidos aquí.

## Reproducción

Exportar el commit con `git archive 6c415aab95ffec7c01528cc70d39c86f443bc4e7 astro` a un directorio vacío, sin cambiar el working tree. Desde su subdirectorio `astro`, con las versiones indicadas:

```sh
npm ci --ignore-scripts --no-audit --no-fund
PUBLIC_GA4_MEASUREMENT_ID=G-7Z7DRY8V01 \
PUBLIC_GOOGLE_ADS_ID=AW-11297998145 \
PUBLIC_CLARITY_PROJECT_ID=yreuixuypu \
NODE_ENV=production npm run validate
npm run test:routing-apache
```

En esta ejecución se añadió `--offline` y `--logs-dir=/tmp/tcl-rc-npm-logs` a `npm ci`, usando la caché local. La primera instalación notificó scripts de instalación sin aprobación de esbuild/fsevents; se repitió con `--ignore-scripts`, sin cambiar configuración ni dependencias. La instalación y validación reproducibles finalizaron sin esos avisos y sin necesitar ejecutar dichos scripts. No se copia `.env`: los tres identificadores anteriores son entradas públicas aprobadas del build.

El paquete se generó con Python 3 `tarfile` (formato PAX), archivos ordenados por ruta, UID/GID 0, nombres de propietario/grupo vacíos, permisos 0644 y mtime **1791282429** (fecha del commit de fuentes); gzip nivel 9 con mtime 0 y nombre de cabecera vacío. El manifiesto contiene líneas `SHA256  ruta`, ordenadas. Estos parámetros permiten reconstruirlo; el manifiesto identifica además el contenido independientemente de la implementación de compresión. Comprobar la descarga con `shasum -a 256 -c tucerrajerolocal-rc-2026-10-06.tar.gz.sha256` desde `releases/`.

## Pendientes del despliegue y del origen real

No se dan por realizadas estas pruebas al empaquetar. PR05 continúa pendiente: su matriz puede adelantarse en local cuando haya acceso Network/Application, y debe completarse/repetirse sobre HTTPS final. La decisión de mantener FormSubmit con riesgo contractual conocido permanece documentada; este RC no acredita un DPA ni cierra otros pendientes contractuales.

1. **Entrega y HTTPS Raiola:** durante el despliegue autorizado, conservar una copia recuperable anterior y confirmar document root, inclusión de `.htaccess`, módulos/AllowOverride, certificado, proxy/panel y origen final HTTPS sin www. Sustituir las reglas anteriores por el archivo aprobado, sin concatenarlas.
2. **Routing real y recursos:** repetir rutas limpias, `.html`, slash, index, HTTP/www, queries y redirect 2024 con 301 y 200 finales; comprobar 404 auténticas, directorios sin listado, assets/XML/robots, MIME, caché y compresión.
3. **Consentimiento — Network/Application:** primera visita, rechazo, Analítica, Publicidad, ambas, retirada/cambio, dos pestañas, persistencia/caducidad y políticas de URL/referrer. Registrar requests/payloads, cookies y almacenamiento (dominio, ruta, Secure, duración). Sin SDK/pings antes del permiso ni PII/`gclid` bruto en eventos o almacenamiento propios; contacto sin Ads/Clarity incluso con permiso. No confundir pruebas unitarias con evidencia de proveedores reales.
4. **GA4 Realtime:** recepción en `G-7Z7DRY8V01` desde el sitio final, una vista inicial y ausencia de doble cómputo con medición mejorada.
5. **Clarity real:** sesiones consentidas en `yreuixuypu`, masking y eventos permitidos, usando una visita que no quede excluida por IP interna. No esperar grabaciones del formulario de contacto, donde está excluido.
6. **Eventos reales:** verificar `contact_phone_click`, `contact_whatsapp_click`, `contact_email_click`, `contact_form_start`, `contact_form_success` y `contact_form_error`; parámetros permitidos, sin datos personales ni reenvío acumulado previo al permiso.
7. **FormSubmit:** prueba separada y autorizada con datos ficticios; activación, respuesta y recepción efectiva en el buzón Namecheap, variantes de contacto y uso con consentimiento rechazado. Un evento `success` no demuestra recepción del email. No se ha realizado envío real en esta tarea.
8. **SEO servido y blog:** canonicals, indexabilidad, schemas/logo, siete artículos, LatestPosts 3, índice/RSS 7, sitemap blog 8 y global 65; ausencia de drafts y fixtures.
9. **Google Ads después de comprobar eventos:** crear/importar las conversiones web decididas, con formulario principal y clics de contacto secundarios cuando se confirme esa configuración, evitando duplicidad. ID `AW-11297998145`; no confundir estas futuras acciones con “Calls from ads”.
10. **Search Console:** usar la propiedad correcta, enviar/comprobar el sitemap global con autorización, inspeccionar URLs representativas e históricas y seguir indexación, canonical y 404.

No se inicia otra migración ni corrección. El artefacto y la configuración quedan congelados; cualquier cambio posterior que afecte al build requiere regenerar y volver a identificar el RC.
