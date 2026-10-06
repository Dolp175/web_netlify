# Chamberí: auditoría y migración

## Alcance y legacy revisado

Página de origen: `zonas/chamberi.html`, leída completa antes de implementar, junto con las reglas actuales de `AGENTS.md` y los componentes locales. Se comparan Centro, Arganzuela, Barajas, Carabanchel y Chamartín como referencia de calidad, estructura y contenido, sin utilizarlos como plantilla editorial. No se consulta ni se utiliza contenido de cerrajerochamberi.com.

| Dato | Valor literal conservado |
| --- | --- |
| Ruta histórica | `/zonas/chamberi` |
| Title | `Cerrajero Chamberí` |
| Description | `Tu Cerrajero Local en Chamberí.` |
| Canonical | `https://tucerrajerolocal.com/zonas/chamberi` |
| Meta title auxiliar | `Cerrajero en Chamberí\| Tu Cerrajero Local` |
| Autor | `Tu Cerrajero Local` |
| Keywords | `cerrajero Chamberí, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |

Encabezados originales:

- H1: «Tu Cerrajero Local en Chamberí». Se cambia prudentemente por «Cerrajero en Chamberí» y se mantiene la marca en la introducción.
- H2: «Servicios en Todos los Barrios de Chamberí» y «El Mejor Cerrajero de Chamberí». El primero se conserva con capitalización natural; el superlativo deja paso a servicios y mejoras concretas. El teléfono era también un H2 en la cabecera.
- H3: «Cerrajero en» Gaztambide, Arapiles, Trafalgar, Almagro, Ríos Rosas y Vallehermoso, más «Contacta con Nosotros». Los seis barrios siguen siendo H3 de cobertura, sin repetir la keyword en cada uno.

El contenido útil original comprende apertura de puertas, reparación, cambio de cerraduras e instalaciones de seguridad; cobertura de los seis barrios; atención a hogares, negocios y comunidades, mencionadas expresamente en Arapiles; contacto y consulta de presupuesto. No contiene FAQ ni casos reales de intervenciones. No se atribuyen necesidades comerciales exclusivas a un barrio ni se trasladan las frases turísticas, las garantías absolutas de seguridad o los superlativos. El legacy no fija un tiempo de llegada concreto; la nueva página tampoco lo hace.

Se mantienen teléfono 611 754 389, WhatsApp, horario diario 7:00–24:00, presupuesto sin compromiso y `/presupuesto/contacto`. Los servicios y administradores tienen enlaces editoriales; el layout mantiene las rutas de navegación, contacto y legales usando `internalNavigation`. Las páginas que aún no se generan en Astro conservan su ruta legacy.

El JSON-LD original es `ProfessionalService`, con nombre, logo, teléfono, email, horario semanal, URL raíz y dirección Juan Pantoja 21, Madrid 28039, ES. Se reutiliza el objeto `centroProvider`, idéntico a esos datos salvo el identificador añadido del negocio. La dirección no se presenta como una sede en Chamberí. Se integra en un grafo con `AdministrativeArea`, `Service`, `WebPage` y `BreadcrumbList`, igual que la arquitectura local aprobada. No se inventan coordenadas, precios, reseñas ni propiedades comerciales.

No se trasladan la fotografía de la llave, Bootstrap, jQuery, Font Awesome, Popper, el script de cookies ni el formulario externo del pie legacy. No se incorporan dependencias ni tracking.

## Información local verificada

Consulta municipal para esta tarea. Las fuentes quedan en esta documentación, sin enlaces visibles de referencia en la página:

- [Mapa municipal del distrito Chamberí, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/07%20-%20Chamber%C3%AD/Distrito07Chamberi.pdf): Gaztambide, Arapiles, Trafalgar, Almagro, Ríos Rosas y Vallehermoso. Todos estaban correctamente enumerados en el legacy; no se añaden barrios.
- [Distritos colindantes, Ayuntamiento de Madrid, página 1](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Moncloa-Aravaca, Tetuán, Chamartín, Salamanca y Centro. Se usan los slugs históricos `/zonas/moncloa`, `/zonas/tetuan`, `/zonas/chamartin`, `/zonas/salamanca` y `/zonas/centro`. No se incluyen Retiro ni Fuencarral como colindantes.
- [Nota municipal sobre la plaza de Olavide](https://diario.madrid.es/blog/notas-de-prensa/almeida-estrena-la-renovada-plaza-de-olavide-un-espacio-mas-peatonal-ordenado-y-accesible-tras-su-reforma-integral/): confirma su ubicación en Chamberí. La nueva FAQ reconoce ese entorno como referencia para solicitar el servicio, sin tratarlo como otro barrio ni añadir información turística, obras, locales físicos o intervenciones atribuidas al negocio.

## Contenido nuevo y composición propia

La cobertura de los seis barrios y la navegación a distritos cercanos se agrupan al principio. Las tres tarjetas de apertura, reparación y cambio permiten identificar el servicio según lo ocurrido. El énfasis del legacy en mejoras de seguridad se desarrolla después en dos ámbitos: puerta de vivienda/local y llaves de comunidad/oficina. El presupuesto y la coordinación con administradores se integran en ese bloque, sin repetir un proceso de contacto en pasos ni una sección corporativa genérica.

Las ampliaciones se apoyan en el proyecto:

- Cierres atascados y renovación de llaves: servicios existentes de reparación y cambio; sin diagnóstico automático ni promesa de que toda avería puede recuperarse.
- Valorar un cerrojo adicional según la puerta: oferta de asesoramiento e instalación en la FAQ de la home legacy. No se añaden marcas ni garantías de resistencia.
- Acceso con móvil o código: servicio de cerraduras inteligentes, sujeto al sistema y a su compatibilidad.
- Permisos distintos en portal, garaje, trasteros y despachos: legacy de amaestramiento. La FAQ sobre conservar llaves al cambiar un bombillo común desarrolla ese caso con la cautela de comprobar configuración y compatibilidad.
- Coordinación con un contacto de la finca: servicio aprobado de administradores de fincas y comunidades. No se trasladan estadísticas o promesas de resolución a esta página.

Las tres FAQ son Olavide, la posibilidad de añadir un cerrojo y la conservación de llaves en accesos comunes. Se evita repetir las preguntas de fin de semana, dirección/foto o pérdida de llaves usadas en otros distritos. No se presenta ninguna de estas situaciones como particularidad estadística de Chamberí.

Componentes reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceItem`, `FaqSection`, `FinalCta` e `Icon`. El CSS de la composición y de las columnas se limita a esta página. No se crean componentes globales ni generadores; `paginasamedida` no necesita cambios ni nuevas adaptaciones porque sus patrones ya están incorporados en el sistema actual.

Archivos nuevos: `src/data/chamberi.ts`, `src/pages/zonas/chamberi.astro` y esta auditoría. No se modifica ningún distrito aprobado.

## Validación final

- `npm run build`: **0 errores, 0 warnings y 0 hints**, 76 archivos comprobados y 13 páginas estáticas generadas.
- Comparación con el legacy: title, description y canonical literales; todos los datos del proveedor original conservados. Un único H1, JSON válido y 15 IDs sin duplicados.
- Revisados 66 enlaces únicos del HTML, incluidos menú y footer, y sus anclas: todos corresponden a archivos Astro o legacy y las anclas existen. Navegación real probada desde la FAQ al amaestramiento y desde cobertura a Chamartín. Los destinos pendientes de migración no se generan todavía en el preview independiente de Astro.
- Inspección visual de escritorio a 1440 px y móvil a 390 px; comprobación adicional a 320 px. Sin desbordamiento horizontal. Probados el ancla de preguntas frecuentes y el acordeón mediante teclado.
- Auditoría editorial independiente sin hallazgos pendientes. No se añaden servicios o condiciones sin respaldo en el proyecto.
- Comparación antes/después: ningún archivo previo de `src`, `docs`, `zonas` o `servicios` cambia. El contenido y los enlaces generados de las otras 12 páginas permanecen idénticos. No se toca producción, legacy ni `paginasamedida`.
