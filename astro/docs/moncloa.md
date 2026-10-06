# Moncloa-Aravaca: auditoría y migración

## Legacy conservado

Se analiza íntegramente `zonas/moncloa.html` antes de implementar y se aplica `astro/AGENTS.md`. Las referencias visuales y editoriales son Centro —especialmente su profundidad— y Ciudad Lineal; no se utiliza ninguna como plantilla literal.

| Campo | Valor conservado |
| --- | --- |
| URL histórica | `/zonas/moncloa` |
| Title | `Cerrajero Moncloa y Aravaca` |
| Description | `Tu Cerrajero Local en Moncloa y Aravaca.` |
| Canonical | `https://tucerrajerolocal.com/zonas/moncloa` |
| Meta title auxiliar | `Cerrajero en Moncloa y Aravaca\| Tu Cerrajero Local` |
| Keywords | `cerrajero Moncloa, cerrajero Aravaca, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |
| Autor | `Tu Cerrajero Local` |

El H1 «Tu Cerrajero Local en Moncloa y Aravaca» pasa al solicitado «Cerrajero en Moncloa-Aravaca». Los H2 editoriales eran «Al Servicio de todos los Barrios de Moncloa y Aravaca» y «Tu Cerrajero de Confianza en Moncloa y Aravaca»; el teléfono también era H2 en la cabecera. Los siete H3 locales nombraban Casa de Campo, Argüelles, Ciudad Universitaria, Valdezarza, Valdemarín, El Plantío y Aravaca. Se conservan esos nombres como encabezados de cobertura. El cierre «Nosotros estamos aquí para ti» se sustituye por un CTA concreto.

Se mantienen la intención de búsqueda «cerrajero Moncloa» / «cerrajero Aravaca», la cobertura completa, apertura de puertas, cambio de cerraduras, reparación presente en los metadatos e instalaciones de seguridad. Estas últimas se desarrollan únicamente como servicios documentados del proyecto: amaestramiento y cerraduras inteligentes, con compatibilidad y funciones condicionadas. Se conserva la atención a hogares, negocios y comunidades mencionada en el legacy.

Se preserva el contacto `/presupuesto/contacto`, teléfono 611 754 389, WhatsApp y horario diario 7:00–24:00. El legacy no contenía FAQ, precios, tiempos de llegada, trabajos realizados ni una oficina local que trasladar.

El proveedor compartido mantiene todos los campos originales de `ProfessionalService`: nombre, logo, teléfono, correo, horario semanal, URL y dirección Juan Pantoja 21, Madrid 28039, ES. La dirección corresponde al negocio, no a una sede en Moncloa-Aravaca. El grafo relaciona ese proveedor con `Service`, `AdministrativeArea`, `WebPage` y `BreadcrumbList`.

## Texto antiguo descartado

No se reutilizan los párrafos de barrios: referencias al parque, «barrio vibrante», «historia y modernidad», crecimiento, supuesta prioridad para estudiantes y profesores, garantías genéricas de seguridad y afirmaciones de ser parte integral de la comunidad. Tampoco se trasladan «cualquier inconveniente», «nuestro equipo tiene la solución» ni disponibilidad absoluta. Su sustitución responde a utilidad comercial, no a la necesidad de añadir palabras.

No se migran fotografía decorativa, Bootstrap, jQuery, Popper, Font Awesome ni el antiguo banner/script de cookies. No se introducen dependencias ni tracking.

## Verificación territorial

Fuentes internas, sin enlaces visibles de acreditación en la landing:

- [Plano municipal de octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/09%20-%20Moncloa-Aravaca/Distrito09Moncloa.pdf): confirma distrito 09 y los siete barrios del legacy. Moncloa es una denominación habitual, no un octavo barrio administrativo; Aravaca es parte del distrito.
- [Unidad Distrital de Colaboración de Moncloa-Aravaca](https://www.madrid.es/portales/munimadrid/es/Inicio/Movilidad-y-transportes/Gestiones-y-tramites/Unidades-Distritales-de-Colaboracion/?idCapitulo=11904083&vgnextchannel=34d28fb9458fe410VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=6c0e8a5001ce4810VgnVCM1000001d4a900aRCRD): confirma los colindantes Fuencarral-El Pardo, Chamberí, Centro y Latina. Su resumen omite Tetuán.
- [Unidad Distrital de Colaboración de Tetuán](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Ciudad-Lineal/Unidades-Distritales-de-Colaboracion/?idCapitulo=12686324&vgnextchannel=38f0ca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=6c0e8a5001ce4810VgnVCM1000001d4a900aRCRD): confirma su límite oeste con Moncloa-Aravaca. Se incluye también Tetuán. No se añaden Chamartín, Arganzuela o Carabanchel como colindantes.
- [Plan municipal de arbolado, páginas 4–5](https://transparencia.madrid.es/UnidadesDescentralizadas/ZonasVerdes/TodoSobre/PlanInfraestructuraVerdeYBiodiversidad/PlanesDistrito/PlanesArboladoViarioDistrito/Plan%20arbolado%20viario%20Moncloa-Aravaca.pdf): distingue los barrios occidentales de Aravaca, Valdemarín y El Plantío. La página aclara que forman parte de la cobertura, sin convertir la geografía en promesas de desplazamiento o presencia permanente.

## Composición y contenido nuevo

Se reúne cobertura y distritos próximos al principio. Las incidencias y la renovación de cerraduras se presentan en tres tarjetas. A continuación se explican los accesos de viviendas, portales y negocios con información concreta sobre bombillos, cerrojos, garajes, trasteros y despachos, respaldada por la oferta existente. La coordinación con administradores enlaza el servicio B2B.

El amaestramiento y las cerraduras inteligentes ocupan un bloque propio de instalaciones, con diferencias entre permisos de llaves y formas de acceso. Las tres FAQ tratan instalaciones en Aravaca y El Plantío, sustitución parcial del bombillo y compatibilidad con la puerta existente. No se replica un proceso genérico de contacto ni una sucesión de consejos corporativos.

Reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceItem`, `PropertyServiceList`, `FaqSection`, `FinalCta` e `Icon`. No se crean componentes nuevos ni un generador. Solo se añaden `src/data/moncloa.ts`, `src/pages/zonas/moncloa.astro` y este documento.

## Validación

- `npm run build`: 87 archivos comprobados, 0 errores, 0 warnings y 0 hints; 18 páginas estáticas generadas.
- Title, description y canonical idénticos al legacy, todos los campos originales del negocio conservados en JSON-LD, un H1 y 16 identificadores sin duplicados.
- 66 destinos únicos comprobados: 18 rutas con salida Astro y 40 destinos legacy existentes. Todas las anclas tienen destino. Ninguna URL local permanente ni enlace documental externo; WhatsApp es el único destino web externo de navegación.
- Las rutas pendientes de migración, como `/zonas/tetuan` y `/presupuesto/contacto`, mantienen sus destinos legacy y no se crean páginas adicionales para resolverlas en la vista previa Astro.
- Revisión visual en escritorio de 1440 px y móvil de 390 px; comprobación adicional a 320 px sin desbordamiento horizontal. Las cuatro anclas del índice funcionan; el FAQ responde al teclado y cierra el ítem anterior.
- Navegación real comprobada hacia apertura de puertas, administradores/comunidades y Latina.
- Comparación editorial con Centro y Ciudad Lineal: sin párrafos de más de 95 caracteres con similitud superior al 82 %. La auditoría independiente no encuentra afirmaciones no respaldadas ni clonación editorial.
- Archivos existentes intactos y contenido/enlaces de las otras 17 páginas sin cambios. `git diff --check` sin incidencias.
