# Ciudad Lineal: auditoría y migración

## Legacy revisado

Se lee completa `zonas/ciudad_lineal.html`, con metadatos, encabezados, contenido, enlaces, CTAs, JSON-LD y scripts, antes de crear la página. Se aplican las reglas actuales de `astro/AGENTS.md` y se revisan los componentes locales y los seis distritos aprobados.

| Campo | Valor histórico conservado literalmente |
| --- | --- |
| URL | `/zonas/ciudad_lineal` |
| Title | `Cerrajero Ciudad Lineal` |
| Description | `Tu Cerrajero Local en Ciudad Lineal.` |
| Canonical | `https://tucerrajerolocal.com/zonas/ciudad_lineal` |
| Meta title auxiliar | `Cerrajero en Ciudad Lineal\| Tu Cerrajero Local` |
| Autor | `Tu Cerrajero Local` |
| Keywords | `cerrajero Ciudad Lineal, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |

El H1 original «Tu Cerrajero Local en Ciudad Lineal» pasa al H1 solicitado «Cerrajero en Ciudad Lineal». La marca sigue en la introducción. El H2 «Ofrecemos Servicios de Cerrajería en todos los Barrios de Ciudad Lineal» se compacta conservando cobertura e intención. El segundo H2, «Protección de confianza en Ciudad Lineal», se desarrolla mediante servicios concretos. El teléfono era un H2 de cabecera y el cierre tenía el H3 «¿Necesitas un cerrajero?».

Los nueve H3 locales enumeraban Ventas, Pueblo Nuevo, Quintana, Concepción, San Pascual, San Juan Bautista, Colina, Atalaya y Costillares. Se mantienen todos como H3 en la cobertura, sin repetir «Cerrajero en» delante de cada nombre.

Contenido útil conservado: emergencias de cerrajería, reparaciones, cerraduras nuevas y actualizaciones de seguridad; hogares, negocios y comunidades, estas últimas citadas expresamente en San Pascual; cobertura completa de los nueve barrios y contacto. No había FAQ ni datos concretos de precios, tiempos de llegada, intervenciones o sedes locales.

Se retiran los superlativos, garantías genéricas de seguridad, «en cualquier momento» incompatible con presentar el horario real, y los párrafos sobre ambiente tranquilo, áreas verdes, cultura, parques y comercio como relleno. Se corrige «distrito de Ventas»: es un barrio de Ciudad Lineal. No se traslada la atribución turística de la plaza de toros a ese barrio, porque está en Guindalera, Salamanca.

Se mantienen teléfono 611 754 389, WhatsApp, horario diario 7:00–24:00, presupuesto sin compromiso y `/presupuesto/contacto`. La navegación y el footer comunes utilizan `internalNavigation`; todos los servicios, administradores y vecinos tienen rutas internas, sin alterar sus slugs. Las páginas no migradas conservan sus rutas legacy.

El `ProfessionalService` original se conserva en el grafo: nombre, logo, teléfono, email, horario completo, URL raíz y dirección Juan Pantoja 21, Madrid 28039, ES. Se reutiliza `centroProvider`, que ya contiene esos mismos datos y el identificador del negocio. No representa una oficina en Ciudad Lineal. Se relaciona con `Service`, `AdministrativeArea`, `WebPage` y `BreadcrumbList`, sin propiedades comerciales inventadas.

No se migran la fotografía decorativa, Bootstrap, jQuery, Popper, Font Awesome, script de cookies ni formulario externo del pie antiguo. No se añaden dependencias ni tracking.

## Geografía contrastada

Fuentes municipales consultadas para esta tarea; no se muestran como enlaces documentales en la landing:

- [Relación municipal de mapas de distritos y barrios](https://www.madrid.es/portales/munimadrid/es/?vgnextchannel=b77f8edaa0e1a210VgnVCM1000000b205a0aRCRD&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD): nueve barrios con códigos 151–159. El 154 aparece como «La Concepción»; la [publicación de la Junta Municipal](https://diario.madrid.es/ciudadlineal/2023/07/03/nadia-alvarez-padilla-nueva-concejala-presidenta-del-distrito-de-ciudad-lineal/) también utiliza «Concepción», como el legacy. Se conserva esa forma histórica.
- [Distritos colindantes, Ayuntamiento, página 2](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Salamanca, Chamartín, Hortaleza, San Blas y Moratalaz. Se muestra San Blas-Canillejas con el slug histórico `/zonas/san_blas`. No se añaden Barajas, Retiro ni Fuencarral como colindantes.
- [Nota municipal sobre Costillares](https://diario.madrid.es/blog/notas-de-prensa/la-operacion-asfalto-renueva-el-pavimento-de-mas-de-21-000-m2-del-barrio-de-costillares-en-ciudad-lineal/): identifica Pinar de Chamartín como nombre popular. La FAQ confirma la cobertura en esa zona, sin contar un décimo barrio ni asociarla administrativamente al distrito de Chamartín.
- [Ficha municipal de la Plaza de Toros de Las Ventas](https://www.madrid.es/portales/munimadrid/es/Inicio/Cultura-ocio-y-deporte/Cultura-y-ocio/Direcciones-y-telefonos/Plaza-de-Toros-de-las-Ventas/?vgnextchannel=76f3efff228fe410VgnVCM2000000c205a0aRCRD&vgnextoid=5d7d0713fb71c010VgnVCM1000000b205a0aRCRD): Guindalera, Salamanca. Sirve para retirar el error del legacy, no para añadir una explicación turística a la página.

## Composición y contenido nuevo

El mapa textual de cobertura abre la página tras el hero: nueve nombres visibles, en tres columnas de escritorio y dos de móvil, sin nueve tarjetas grandes. Después se presentan juntos los cinco servicios mediante `ServicesSection`, con textos concisos para reconocer qué se puede solicitar. La atención comunitaria se explica junto a la navegación a los cinco distritos vecinos. Cierran dos FAQ y el CTA.

El contenido de viviendas, locales y oficinas está integrado en los servicios. No se añaden tres bloques independientes de perfiles, otro proceso de contacto por pasos ni un callout genérico de consejos. El horario, presupuesto y contacto permanecen en los componentes comunes; no se repiten como explicaciones extensas.

Las ampliaciones están respaldadas por la oferta existente:

- Aperturas, averías de cierre, desgaste y cambios de ocupantes: páginas de servicios actuales de apertura, reparación y cambio.
- Garajes, trasteros y permisos por despachos: legacy de amaestramiento, que describe llaves con accesos limitados y una llave general para quien precise abrir el conjunto.
- Cerraduras inteligentes: servicio existente, condicionado a las funciones del sistema y el cierre instalado.
- Coordinación de la incidencia con presidente, conserje o contacto facilitado: página aprobada para administradores de fincas. No se trasladan estadísticas ni plazos de resolución.

Las FAQ aclaran Pinar de Chamartín y los permisos de llaves en oficinas. No prometen compatibilidad universal ni atribuyen una concentración de oficinas o una tipología de incidencias a Ciudad Lineal.

## Comparación editorial con los distritos anteriores

- Centro mantiene más desarrollo de proceso y perfiles; Ciudad Lineal se concentra en cobertura y catálogo de trabajos.
- Arganzuela y Carabanchel separan perfiles y contacto; aquí se integran en las descripciones y en un único bloque comunitario.
- Barajas desarrolla instalación y mantenimiento con pasos de solicitud; aquí no se reproduce ese proceso.
- Chamartín separa reparaciones e instalaciones planificadas; Ciudad Lineal reúne los cinco servicios y da más protagonismo a sus nueve barrios.
- Chamberí desarrolla refuerzos de puerta y llaves comunitarias; aquí se evita repetir ese bloque y las FAQ de cerrojos o conservación de llaves.

Se mantienen solo las coincidencias necesarias del servicio y los componentes comunes. No se reutilizan las fórmulas editoriales «indícanos la dirección y el problema», «envía una foto por WhatsApp», «valoramos si reparar o sustituir» o «presupuesto antes de empezar». El presupuesto previo verdadero continúa visible en el hero compartido.

Reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `ServicesSection`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. No se crea ningún componente global ni generador. Nuevos archivos: `src/data/ciudadLineal.ts`, `src/pages/zonas/ciudad_lineal.astro` y esta auditoría.

## Validación final

- `npm run build`: 78 archivos comprobados, 0 errores, 0 advertencias y 0 sugerencias; 14 páginas estáticas generadas.
- Title, description y canonical coinciden literalmente con el legacy; los campos del negocio en JSON-LD se conservan. Un único H1 y 14 identificadores únicos en el HTML generado.
- Se comprueban 66 destinos únicos de enlace y las anclas. Los destinos internos resuelven a 14 rutas Astro y 44 rutas legacy existentes; estas últimas siguen pendientes de migración y no se generan en esta tarea. No hay rutas inventadas, anclas inexistentes ni URLs de localhost en el HTML final.
- Revisión visual en escritorio de 1440 px y móvil de 390 px, con comprobación adicional a 320 px: sin desbordamiento horizontal. Se verifica el salto a FAQ y comunidades, la apertura del acordeón con teclado y la navegación real hacia amaestramiento y Chamartín.
- Comparación de los seis distritos anteriores: sin párrafos ni FAQ copiados literalmente en el contenido editorial nuevo. Una segunda revisión independiente no detecta incidencias de SEO, geografía o afirmaciones comerciales.
- Solo se añaden los tres archivos indicados. Los archivos fuente anteriores permanecen intactos y el contenido y los enlaces de las otras 13 páginas generadas no cambian. Legacy y `paginasamedida` no se modifican.
