# Reglas del proyecto Astro

- Limitar todos los cambios a `/astro`, dentro de la raíz del repositorio.
- No modificar ni borrar archivos legacy fuera de `/astro`.
- Utilizar Astro, TypeScript estricto, Tailwind CSS y generación estática.
- No utilizar React, Vue, Svelte, Bootstrap ni jQuery.
- En esta fase, mantener únicamente la configuración base, la estructura de carpetas, un layout mínimo y una página de comprobación.
- No diseñar todavía la home ni migrar contenido o páginas antiguas sin una petición posterior explícita.
- No migrar imágenes decorativas antiguas.
- Basar la nueva web principalmente en tipografía, CSS, componentes reutilizables e iconos SVG.
- La futura home será la landing principal SEO/SEM.
- Conservar las URLs actuales cuando llegue la fase de migración, incluidos sus guiones y guiones bajos, sin extensión ni barra final (salvo `/`).
- Mantener generación estática; comprobar las reglas del hosting antes de publicar para conservar las URLs públicas.
- Ejecutar `npm run build` desde `/astro` tras los cambios. Este comando comprueba tipos y genera el sitio estático.
