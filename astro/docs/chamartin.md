# Chamartín: auditoría y migración

## Legacy y SEO conservado

Revisado completo `zonas/chamartin.html`, incluidos cabecera, contenido, contacto, JSON-LD y dependencias; también la navegación y el pie cargados desde `navbar.html` y `footer.html`.

- URL histórica: `/zonas/chamartin`, sin extensión ni barra final.
- Title literal: `Cerrajero Chamartín`.
- Meta description literal: `Tu Cerrajero Local en Chamartín.`
- Canonical literal: `https://tucerrajerolocal.com/zonas/chamartin`.
- Se conservan el meta title auxiliar, keywords y autor del legacy.
- H1 anterior: «Tu Cerrajero Local en Chamartín». Nuevo: «Cerrajero en Chamartín», siguiendo la regla editorial local. La marca permanece en la introducción.
- H2 originales: «Servicios en Todos los Barrios de Chamartín» y «El Mejor Cerrajero de Chamartín». El primero se conserva con mayúsculas naturales; el superlativo se sustituye por servicios concretos. El teléfono del header era un H2 no editorial.
- H3 originales: «Cerrajero en» El Viso, Prosperidad, Ciudad Jardín, Hispanoamérica, Nueva España y Castilla, además de «Contacta con Nosotros». Los seis barrios siguen como H3 en la cobertura, sin repetir la keyword delante de cada nombre.

Contenido útil conservado: apertura de puertas, cambio y reparación de cerraduras, instalación de cerraduras inteligentes, atención a hogares y negocios, urgencias e instalaciones planificadas. La referencia a Plaza de Castilla se convierte en una FAQ práctica para ubicar un aviso, sin describirla como barrio ni afirmar que todo su entorno pertenece a Chamartín. El legacy no tenía FAQ.

No se trasladan los 20 minutos de respuesta media, superlativos, afirmaciones absolutas sobre seguridad ni adjetivos turísticos o residenciales genéricos. No se añaden oficinas, calles de intervención, clientes o tiempos de llegada. La página no intenta atribuir problemas de cerraduras distintos a cada barrio sin evidencia.

Se conservan teléfono, WhatsApp, horario diario 7:00–24:00, presupuesto sin compromiso y `/presupuesto/contacto`. Los cinco servicios cuentan con enlaces editoriales internos; se añade el servicio existente para administradores y comunidades. Cabecera y pie reutilizan el sistema actual con `internalNavigation`, sin modificar sus archivos ni los de otras páginas. Los destinos pendientes de migración conservan su ruta legacy.

El `ProfessionalService` original mantiene nombre, logo, teléfono, email, horario, URL y dirección de Juan Pantoja 21, Madrid 28039, ES. Se reutiliza el objeto ya exportado como `centroProvider`, cuyos valores coinciden con este legacy, sin editar Centro ni duplicar datos del proveedor. No representa una sede en Chamartín. Se integra en el mismo grafo utilizado por los distritos aprobados, con `AdministrativeArea`, `Service`, `WebPage` y `BreadcrumbList`, sin coordenadas, valoraciones o condiciones inventadas.

No se migran fotografías, Bootstrap, jQuery, Popper, Font Awesome, banner de cookies ni formulario FormSubmit del pie antiguo. No se añaden dependencias o tracking.

## Geografía contrastada el 28/09/2026

Fuentes guardadas únicamente en esta auditoría, sin enlaces documentales visibles en la landing:

- [Ayuntamiento: mapas de distritos y barrios](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Distritos-en-cifras/Mapas-de-Distritos-y-Barrios/?vgnextchannel=27002d05cb71b310VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD): El Viso, Prosperidad, Ciudad Jardín, Hispanoamérica, Nueva España y Castilla. Todos figuraban ya en el legacy.
- [Ayuntamiento: distritos colindantes, página 1](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Tetuán, Fuencarral-El Pardo, Ciudad Lineal, Salamanca y Chamberí. Se conservan los slugs históricos `/zonas/tetuan`, `/zonas/fuencarral`, `/zonas/ciudad_lineal`, `/zonas/salamanca` y `/zonas/chamberi`. Hortaleza no figura como colindante de Chamartín.
- [Ayuntamiento: referencia a Plaza de Castilla](https://diario.madrid.es/blog/notas-de-prensa/el-concurso-suena-madrid-2025-busca-ideas-para-transformar-ocho-areas-de-plaza-castilla-y-aluche-a-antonio-lopez-oporto-y-el-nudo-de-canillejas/): respalda la referencia local ya presente. Se utiliza como entorno, sin adjudicarle límites administrativos nuevos.

## Composición propia y reutilización

Se revisan Centro, Arganzuela, Barajas y Carabanchel antes de escribir. Chamartín comienza por las tres necesidades de apertura, reparación y sustitución. La cobertura reúne los seis barrios y los cinco distritos vecinos. Después desarrolla las instalaciones planificadas que ya mencionaba el legacy: cerraduras inteligentes y organización de accesos. Comunidades y solicitud de presupuesto quedan integradas en ese bloque, en lugar de añadir otra sección de tres perfiles y otro proceso de pasos genérico. Dos FAQ aclaran Plaza de Castilla y la valoración del cierre actual antes de instalar un dispositivo inteligente. Cierra el CTA común.

Reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `LocalServiceLinks`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceItem`, `FaqSection`, `FinalCta` e `Icon`. Los patrones ya adaptados de `FeatureCard` y `BlogTOC` de `paginasamedida` son suficientes; no se crea ningún componente visual nuevo ni un generador de distritos.

La apertura según el cierre instalado y la revisión de bombillos proceden de los servicios de apertura, cambio y reparación del proyecto. No se ofrecen tipos de puertas que no estén documentados comercialmente. Las opciones de acceso con móvil/código se presentan como dependientes del dispositivo y su compatibilidad, conforme al servicio de cerraduras inteligentes. Los permisos comunes/privados están descritos en amaestramiento; la coordinación con la administración procede del servicio B2B aprobado. No se añaden prestaciones comerciales.

Archivos nuevos: `src/data/chamartin.ts`, `src/pages/zonas/chamartin.astro` y esta auditoría. No se modifica ningún distrito anterior.

## Validación final

- `npm run build`: 74 archivos comprobados, **0 errores, 0 warnings y 0 hints**; 12 páginas estáticas generadas.
- HTML contrastado contra legacy: title, description y canonical idénticos; todos los campos originales del proveedor JSON-LD conservados. Un único H1 y 16 IDs sin duplicados.
- Los 66 destinos únicos del documento, incluida navegación y pie, se comprueban contra Astro o archivos legacy. Todas las anclas resuelven y las 12 rutas Astro enlazadas responden HTTP 200 en el preview. Los distritos todavía no migrados, contacto, blog y páginas legales siguen dependiendo del legacy: no se generan en el preview independiente de Astro.
- Revisión visual a 1440 y 390 px; comprobación adicional a 320 px. Sin desbordamiento horizontal. Probados ancla de FAQ, acordeón con teclado y navegación desde la tarjeta de cerraduras inteligentes a su servicio.
- Corregida una herencia de subrayado en las tarjetas mediante CSS limitado a esta página. Los componentes compartidos permanecen intactos.
- Comparación de hashes antes y después: ningún archivo previo de `src`, `docs`, `zonas` o `servicios` cambia. El contenido y los enlaces generados de las otras 11 páginas permanecen idénticos. No se modifica legacy ni `paginasamedida`.
