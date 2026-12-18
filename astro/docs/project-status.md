# Referencia operativa de Tu Cerrajero Local

Trabajar en la rama astro-rebuild desde astro/ (en este Mac, `/Users/jordi/Documents/web_netlify/astro`). master conserva la línea legacy y backup-raiola-2026 la copia previa a la migración. La raíz contiene material legacy. GitHub, los paquetes locales y producción se gestionan por separado.

- src/pages contiene las rutas. src/content/blog y src/assets/blog contienen artículos e imágenes. src/components, layouts, data, styles, lib y scripts reúnen presentación, datos y lógica.
- public incluye .htaccess y favicon. integrations participa en el build. scripts y tests cubren validación y empaquetado. docs reúne los procedimientos.
- dist es la salida generada. releases guarda los paquetes locales. Conservar aparte los TAR y sus hashes, ambos directorios están ignorados por Git.

## Trabajo habitual

Desde astro/ usar `nvm use` y `npm ci` si hay que instalar dependencias. Revisar la configuración local siguiendo .env.example. Desarrollo con `npm run dev`, comprobación con `npm run check`, generación con `npm run build` y validación completa con `npm run validate`.

Versionar los cambios y comprobar Git limpio. Ejecutar `npm run release:pack -- NOMBRE-NUEVO.tar.gz` (incluye validación completa). Guardar el resultado y SHA-256.

## Publicación y reversión

Hacer copia recuperable del sitio y confirmar la raíz del dominio en cPanel. Subir y extraer manualmente el contenido del TAR directamente en esa raíz, incluido .htaccess en sustitución del anterior. Preservar archivos propios del hosting. Verificar [version.json](https://tucerrajerolocal.com/version.json), páginas y recursos según [release-pack.md](release-pack.md). Registrar el despliegue en [deployments.md](deployments.md).

Para revertir, restaurar la copia o el paquete anterior verificado, retirando los archivos exclusivos de la versión sustituida. Si el TAR antiguo carece de version.json, retirar también el marcador posterior y contrastar el contenido servido con la copia. Revisar caché, repetir comprobaciones y registrar la reversión.

Referencias: [reglas](../AGENTS.md), [validación](validation.md), [routing](raiola-routing-audit.md), [ConsentV2](clarity-cookieless-consentv2.md).
