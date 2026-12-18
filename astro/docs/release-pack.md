# Empaquetado local de releases

`npm run release:pack -- NOMBRE-NUEVO.tar.gz` prepara un artefacto **solo bajo autorización para generar una release**. No despliega, no conecta con Raiola, no crea commits/tags ni cambia versiones. La implementación y sus tests no generan una RC del proyecto: los tests utilizan directorios y repositorios ficticios temporales.

## Requisitos y uso

- Node 24 o posterior; referencia de desarrollo: **24.21.0**. npm y dependencias instaladas desde el lockfile.
- Python 3 disponible como `python3`, solo biblioteca estándar. Es el mismo mecanismo `tarfile`/`gzip` usado en los RC anteriores, sin dependencia npm adicional.
- Los requisitos de `npm run validate`, incluidos Apache/OpenSSL/curl y el navegador de sus pruebas, deben estar disponibles.
- Fuentes de `/astro` versionadas y limpias, con un commit existente. `.env`, `dist`, cachés y `releases` siguen excluidos de Git; las entradas locales del build deben ser las aprobadas para producción.
- Nombre nuevo terminado en `.tar.gz`, sin rutas. El resultado se guarda en `/astro/releases/`; nunca se sobrescribe un artefacto anterior.

Ejemplo, únicamente cuando se autorice generar una release:

```sh
nvm use
npm run release:pack -- tucerrajerolocal-NOMBRE-NUEVO.tar.gz
```

No hay opción para saltarse la validación. El comando ejecuta `NODE_ENV=production npm run validate`, que reconstruye el artefacto y ejecuta las suites existentes. Un `dist` antiguo, por sí solo, no basta. Si falla cualquier comprobación, termina con código distinto de cero y no publica el paquete final.

## Contrato del paquete

1. Comprobar Git limpio y capturar el commit y su fecha; validar el proyecto completo.
2. Comprobar que las fuentes y el commit siguen iguales tras la validación.
3. Inventariar todos los archivos regulares de `dist`, incluyendo `.htaccess`. Exigir también `index.html`.
4. Rechazar symlinks, archivos especiales, archivos ocultos distintos de `.htaccess`, `.gitkeep`, fuentes, sourcemaps, claves y directorios de desarrollo. **No filtrar ni eliminar archivos silenciosamente:** una anomalía obliga a revisar el build antes de empaquetar.
5. Crear un tar/gzip temporal con rutas relativas directamente en la raíz de publicación, sin directorio contenedor `dist`.
6. Extraerlo en un directorio temporal y comparar conjunto de rutas, número de archivos, tamaño y SHA-256 de cada archivo. No admitir entradas inesperadas, duplicadas, enlaces ni recorridos de directorio.
7. Volver a comprobar `dist` y el estado Git, y publicar el fichero de forma exclusiva: incluso si aparece otro artefacto con el mismo nombre durante el proceso, no se sobrescribe.
8. Mostrar commit completo, Node, resultado de validación, ruta, archivos originales/extraídos, tamaño, SHA-256 del `.tar.gz` e identidad byte a byte. Limpiar los temporales propios.

El paquete contiene exactamente los archivos finales de `dist`, no el manifiesto temporal, fuentes, `.env`, `node_modules`, tests, documentación, configuración de desarrollo ni `.git`. Las carpetas necesarias se reconstruyen al extraer sus archivos; no se preservan carpetas vacías.

## Reproducibilidad y límites

Se ordenan las rutas y se normalizan los metadatos del tar: PAX, UID/GID 0, propietario/grupo vacíos, permisos 0644 y fecha del commit. Gzip usa nivel 9, fecha 0 y cabecera sin nombre. Con los mismos bytes públicos, commit y herramienta de compresión se obtiene el mismo archivo; el manifiesto y la comprobación por archivo permiten verificar el contenido independientemente de una versión futura de zlib.

Las validaciones no certifican el origen de todas las entradas locales ignoradas ni sustituyen una revisión de secretos antes de aprobar un release. El script impide incluir archivos de desarrollo reconocibles y empaqueta únicamente el build validado. No cambia `.env`, tracking ni configuración del sitio.

La comprobación local tampoco sustituye HTTPS/routing real, consentimiento y proveedores en producción, entrega del formulario, conversiones o Search Console. Esas acciones necesitan su autorización y verificación posterior al despliegue.

## Identificación pública

Preparar y versionar los cambios antes de ejecutar el comando. Tras validate, el empaquetador crea dist/version.json con el nombre público del TAR, versión (sin extensión ni prefijo tucerrajerolocal-rc-, conservando sufijos como -r2), commit completo, instante UTC de empaquetado y recuentos de HTML y artículos (blog salvo su índice). Usar nombres públicos sin datos privados. Si ya hay un version.json en el build, el proceso falla para evitar sobrescribirlo.

El archivo queda fuera de los sitemaps y entra en el manifiesto y en la comparación de la extracción. Solo se genera al empaquetar. El instante real cambia los bytes entre empaquetados incluso para el mismo commit. Conservar el SHA-256 externo y el TAR original para rollback.

## Comprobación en producción

1. Subir manualmente la RC por cPanel a la raíz del dominio siguiendo [project-status.md](project-status.md).
2. Consultar https://tucerrajerolocal.com/version.json y comparar todos los campos con el fichero del paquete. Desde astro/ se puede usar:

```sh
tar -xOzf releases/NOMBRE-NUEVO.tar.gz version.json
curl -fsS -D - -H 'Cache-Control: no-cache' 'https://tucerrajerolocal.com/version.json?check=IDENTIFICADOR-UNICO'
```

3. Usar un identificador nuevo. Si difiere, revisar Age y CF-Cache-Status. Cloudflare puede ignorar la query o servir caché. Revalidar o purgar solo esa URL si procede y repetir también sin parámetros. Comprobar la home, una URL cambiada y sus recursos para detectar una subida parcial.
4. Tras confirmar, registrar manualmente el despliegue en [deployments.md](deployments.md). buildDate indica generación, la fecha de subida se registra aparte.
