# Reglas del proyecto Astro

## Alcance y seguridad

- Limitar todos los cambios al directorio `/astro`, dentro de la raíz del repositorio.
- No modificar, mover ni borrar archivos legacy fuera de `/astro`.
- No modificar el proyecto `paginasamedida`; puede consultarse únicamente como referencia visual y de componentes.
- No realizar despliegues ni cambios en producción salvo petición explícita.
- No asumir que una tarea permite modificar páginas o componentes no relacionados. Limitar los cambios al alcance solicitado.
- Si existen cambios previos sin confirmar en el working tree, no deshacerlos ni sobrescribirlos salvo petición explícita.

## Stack técnico

- Utilizar Astro, TypeScript estricto, Tailwind CSS y generación estática.
- No utilizar React, Vue, Svelte, Bootstrap ni jQuery salvo petición explícita.
- Priorizar componentes Astro reutilizables, HTML semántico, CSS/Tailwind e iconos SVG.
- No migrar imágenes decorativas legacy.
- No añadir fotografías genéricas o de stock para rellenar diseño.
- Reutilizar componentes existentes antes de crear otros nuevos, siempre que encajen correctamente.
- Evitar plantillas rígidas: reutilizar componentes no implica que todas las páginas deban tener la misma composición.

## Diseño y experiencia de usuario

- Mantener la identidad visual actual de Tu Cerrajero Local: azul oscuro, azul de acento, fondos claros, tipografía consistente e iconografía SVG.
- Mantener coherencia con las páginas ya aprobadas del proyecto.
- Diseñar desktop y mobile simultáneamente.
- Evitar scroll horizontal, bloques excesivamente largos y componentes innecesariamente altos.
- Priorizar contenido escaneable mediante jerarquía, cards, listas, pasos y bloques visuales cuando aporten valor.
- No crear componentes o secciones únicamente para rellenar espacio.
- Es preferible una página más corta y útil que una página larga con contenido artificial.

## Migración y contenido legacy

- Antes de migrar una página existente, analizar siempre su versión legacy correspondiente.
- Revisar como mínimo:
  - URL
  - title
  - meta description
  - canonical
  - H1/H2/H3
  - contenido textual
  - enlaces internos
  - datos estructurados
  - FAQs
  - datos comerciales relevantes
- Conservar el contenido legacy que siga teniendo valor SEO o comercial.
- No realizar una reescritura agresiva de páginas históricas sin una razón clara.
- Puede reorganizarse, compactarse, corregirse o enriquecerse el contenido cuando mejore significativamente la página.
- No conservar texto mediocre únicamente porque exista en legacy.
- No inventar información para completar huecos.

## Exactitud comercial

- No inventar:
  - precios
  - tiempos de llegada
  - garantías
  - certificaciones
  - estadísticas
  - marcas
  - clientes
  - testimonios
  - trabajos realizados
  - oficinas o locales físicos
  - presencia permanente en una zona
  - compatibilidades técnicas
  - condiciones comerciales
- Evitar afirmaciones absolutas como “cualquier puerta”, “siempre”, “garantizado” o similares salvo que estén expresamente respaldadas.
- Mantener centralizados los datos comunes del negocio cuando exista una fuente de datos para ello, evitando duplicarlos innecesariamente en múltiples archivos.

## SEO

- La home es la landing principal SEO/SEM.
- Conservar las URLs históricas durante la migración.
- Mantener exactamente guiones y guiones bajos de las rutas existentes.
- Las URLs públicas deben publicarse sin extensión y sin barra final, salvo `/`.
- Mantener un único H1 natural por página.
- Mantener title, description y canonical correctos y específicos.
- Los canonicals y datos estructurados pueden utilizar URLs absolutas de producción.
- Evitar keyword stuffing y repeticiones artificiales.
- No añadir texto turístico, histórico o geográfico únicamente para aumentar longitud o diferenciar páginas.
- Priorizar contenido útil para la intención de búsqueda real.
- Mantener y mejorar el enlazado interno cuando aporte contexto al usuario o ayude a relacionar servicios y zonas.
- No crear páginas nuevas masivamente salvo que se solicite expresamente.

## Enlaces

- Para navegación interna utilizar rutas del sitio, por ejemplo:
  - `/zonas/arganzuela`
  - `/servicios/apertura_de_puerta`
- No utilizar URLs absolutas de producción para navegación interna.
- No dejar URLs `localhost` o `127.0.0.1` en el código final.
- No añadir enlaces externos visibles al Ayuntamiento, Wikipedia, medios, directorios u otras webs únicamente para citar una fuente.
- Se pueden consultar fuentes externas fiables para verificar información, pero verificarlas no implica enlazarlas desde la página.
- Añadir un enlace externo únicamente cuando tenga una utilidad real para el visitante o se solicite expresamente.
- No modificar enlaces externos legítimos existentes sin motivo.

## Páginas de servicios

- Las páginas de servicio deben compartir sistema visual y componentes, pero no ser clones entre sí.
- Conservar la intención SEO y el contenido útil de la página legacy cuando exista.
- Enriquecer el contenido con información útil, casos de uso, proceso, FAQs y servicios relacionados cuando aporte valor.
- Evitar convertir páginas comerciales en tutoriales técnicos.
- No incluir instrucciones detalladas para manipular, vulnerar o desmontar cerraduras.
- Priorizar explicar qué problema puede resolver el servicio y cómo solicitarlo.

## Páginas de distritos y municipios

- Compartir sistema visual y componentes, pero decidir contenido, énfasis, orden y composición según el legacy y la cobertura real de cada zona.
- Analizar siempre la página legacy específica antes de escribir una página local.
- Comparar con las páginas locales ya migradas para evitar duplicación excesiva.
- No crear páginas mediante simple sustitución del nombre de la localidad.
- No obligar a todas las páginas a tener las mismas secciones ni el mismo orden.
- Reutilizar componentes cuando tengan sentido y omitir secciones que no aporten valor.
- Priorizar información local real:
  - barrios oficiales
  - nombres de zona realmente utilizados
  - distritos o municipios colindantes
  - cobertura relevante
  - contenido legacy específico
- No inventar particularidades locales para diferenciar páginas.
- No forzar nombres populares de zonas si no existen o no aportan valor.
- Evitar repetir literalmente en todas las localidades los mismos procesos, consejos y FAQs genéricas.
- La información corporativa común puede repetirse cuando sea útil, pero no necesita aparecer siempre con la misma redacción, posición o protagonismo.
- Usar un H1 natural orientado a la búsqueda principal, por ejemplo `Cerrajero en Arganzuela`.
- Mantener enlaces internos hacia servicios, administradores/comunidades y zonas próximas cuando sean relevantes.
- Crear únicamente los distritos o municipios solicitados en la tarea actual.

## Arquitectura y reutilización

- Antes de crear un componente nuevo, revisar los componentes existentes.
- Los componentes compartidos deben ser suficientemente flexibles para permitir diferencias reales entre páginas.
- No convertir componentes reutilizables en una plantilla editorial rígida.
- Si un componente compartido necesita una pequeña mejora para servir a varias páginas, puede adaptarse sin alterar innecesariamente páginas ya aprobadas.
- Evitar duplicar lógica o markup que pueda resolverse limpiamente mediante un componente o datos compartidos.

## Datos estructurados y metadata

- Conservar los datos estructurados legacy cuando sigan siendo correctos.
- No inventar propiedades de schema.
- No añadir tipos de schema únicamente buscando rich results.
- Mantener consistentes teléfono, horario, nombre comercial y otros datos comunes del negocio.
- No modificar datos comerciales globales sin comprobar primero la fuente central del proyecto.

## Tracking y scripts externos

- No reintroducir Google Analytics, Google Tag Manager, píxeles publicitarios u otros scripts de tracking salvo petición explícita.
- No añadir scripts externos innecesarios.
- Priorizar rendimiento y generación estática.

## Validación

- Ejecutar `npm run build` desde `/astro` después de cada tarea que modifique código.
- No finalizar una tarea con errores o warnings del build.
- Comprobar que las páginas modificadas:
  - tienen un único H1
  - no contienen IDs duplicados
  - no tienen enlaces internos rotos
  - no contienen URLs de localhost permanentes
  - no producen scroll horizontal
  - funcionan correctamente en desktop y mobile
- Cuando una tarea afecte navegación o enlaces, verificar realmente las rutas relevantes y no limitarse a comprobar que el build pasa.
- Un build correcto no sustituye una revisión funcional.

## Forma de trabajar

- Antes de implementar, inspeccionar primero el legacy, los componentes existentes y las páginas aprobadas relevantes.
- No realizar rediseños amplios cuando la petición sea una corrección o refinamiento puntual.
- No ampliar el alcance de una tarea sin necesidad.
- Si una tarea incluye varias páginas, completar el trabajo solicitado sin iniciar páginas adicionales.
- Mantener el proyecto en un estado coherente y buildable.