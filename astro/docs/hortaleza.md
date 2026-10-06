# Hortaleza: auditoría y migración

## Legacy y alcance

Se revisa íntegramente `zonas/hortaleza.html` antes de implementar y se aplica `astro/AGENTS.md`. Las únicas referencias de páginas para calidad visual y editorial son Fuencarral y Ciudad Lineal. Se inspeccionan los componentes existentes, sin convertir ninguna de esas páginas en plantilla.

| Campo | Valor literal conservado |
| --- | --- |
| URL | `/zonas/hortaleza` |
| Title | `Cerrajero Hortaleza` |
| Description | `Tu Cerrajero Local en Hortaleza.` |
| Canonical | `https://tucerrajerolocal.com/zonas/hortaleza` |
| Meta title auxiliar | `Cerrajero en Hortaleza\| Tu Cerrajero Local` |
| Keywords | `cerrajero Hortaleza, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |
| Autor | `Tu Cerrajero Local` |

El H1 original «Tu Cerrajero Local en Hortaleza» pasa al solicitado «Cerrajero en Hortaleza». Los H2 eran «Proporcionamos Servicios de Cerrajería en todos los Barrios de Hortaleza» y «Tus necesidades de seguridad cubiertas en Hortaleza», además del teléfono en la cabecera. Los seis H3 locales enumeraban Palomas, Piovera, Canillas, Pinar del Rey, Apóstol Santiago y Valdefuentes. Todos se conservan como nombres de barrio, sin repetir «Cerrajero en» en cada uno. El H3 final «¿Buscas un cerrajero en Hortaleza?» se reutiliza como título del CTA.

Se conserva el enfoque en urgencias y mejoras de seguridad, apertura de puertas y cambio de cerraduras; la reparación ya constaba en keywords y la oferta del proyecto. Se mantienen hogares y negocios, y comunidades mencionadas expresamente en Pinar del Rey. Se conserva toda la cobertura nominal del legacy y el enlace editorial de contacto `/presupuesto/contacto`.

El legacy no tenía FAQ. No había precios, tiempos concretos, oficinas locales ni trabajos realizados que conservar. Se eliminan las garantías absolutas de seguridad y las alusiones a tranquilidad, crecimiento, calidad de vida o cercanía al aeropuerto que no ayudan a contratar el servicio. La fotografía de una cerrajera delante de un coche era decorativa: no se interpreta como oferta de cerrajería de vehículos.

Se preservan teléfono 611 754 389, WhatsApp y atención diaria 7:00–24:00. El `ProfessionalService` conserva nombre, logo, teléfono, correo, horario semanal, URL raíz y dirección Juan Pantoja 21, Madrid 28039, ES mediante el proveedor compartido existente. La dirección no representa una sede en Hortaleza. Se relaciona en el grafo con `Service`, `AdministrativeArea`, `WebPage` y `BreadcrumbList`.

Header y footer legacy se cargaban por jQuery. No se migran esa dependencia, Bootstrap, Popper, Font Awesome, imágenes decorativas ni el banner/script antiguo de cookies; no se añade tracking.

## Geografía contrastada

Fuentes para documentación interna, sin enlaces externos visibles en la landing:

- [Observatorio municipal: Hortaleza](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Observatorio-de-la-Ciudad/Hortaleza/?vgnextchannel=ec38d941c9b25710VgnVCM2000001f4a900aRCRD&vgnextfmt=default&vgnextoid=00b2139bad714610VgnVCM1000001d4a900aRCRD): confirma los seis barrios del legacy.
- [Nota municipal sobre Sanchinarro](https://diario.madrid.es/blog/notas-de-prensa/sanchinarro-cuenta-con-nuevas-areas-de-juego-infantil-accesibles/): sitúa Sanchinarro en Valdefuentes. Se utiliza el nombre para aclarar cobertura, no como séptimo barrio administrativo.
- [Acuerdo municipal de límites de Barajas y Hortaleza de 29/06/2021](https://diario.madrid.es/blog/notas-de-prensa/el-pleno-del-ayuntamiento-aprueba-los-nuevos-limites-entre-los-distritos-de-barajas-y-hortaleza/): adscripción de la zona residencial de Valdebebas a Hortaleza. El [dataset municipal actual de límites](https://datos.madrid.es/dataset/900012-0-limites-administrativos-mapas/information) mantiene el acuerdo. La FAQ precisa «zona residencial de Valdebebas», sin atribuir indiscriminadamente todo el desarrollo al distrito ni explicar trámites administrativos al visitante.
- [Planes Integrales de Barrio, capítulo Hortaleza](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Chamartin/Participacion-ciudadana/Planes-Integrales-de-Barrio/?idCapitulo=11019000&vgnextchannel=37520a28e4e83310VgnVCM100000171f5a0aRCRD&vgnextfmt=default&vgnextoid=1c510ca52df44810VgnVCM1000001d4a900aRCRD): vecinos Barajas, San Blas-Canillejas, Ciudad Lineal y Fuencarral-El Pardo. Se enlazan sus slugs reales, incluido `/zonas/san_blas`. No se añade Chamartín como colindante. Alcobendas es municipio vecino, pero no es necesario ampliar este bloque de distritos.

## Decisiones editoriales y componentes

El contenido empieza con la necesidad del cliente: apertura destacada y, después, cambio y reparación en filas. El legacy ya daba peso a urgencias y renovación del cierre. La cobertura ocupa el siguiente bloque y reúne los seis barrios con los distritos vecinos.

Las mejoras se explican en dos opciones: organizar permisos con amaestramiento y valorar un acceso inteligente. Las funciones y la compatibilidad quedan condicionadas al sistema y a la puerta. Un apunte integra a administradores/comunidades con su página real y el contacto, sin repetir otro proceso de solicitud.

Se añaden dos FAQ: cobertura en Sanchinarro y la zona residencial de Valdebebas; y valoración previa cuando la llave de la vivienda también abre el portal. Esta segunda consulta se fundamenta en los casos y la compatibilidad documentados en `masterKeyGuide.ts`; no promete conservar cualquier llave con cualquier bombillo.

Comparación con las dos referencias autorizadas: Fuencarral comienza por la cobertura y agrupa servicios por inmueble; Ciudad Lineal comienza por los barrios y reúne cinco tarjetas. Hortaleza abre con los trabajos principales del legacy y separa las mejoras de acceso de las incidencias, con cobertura y FAQ propias. No copia sus preguntas de El Pardo, Pinar de Chamartín, varias fincas o permisos de oficinas, ni sus párrafos. Se mantienen los datos corporativos necesarios en componentes comunes.

Reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `LocalServiceLinks`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceItem`, `FaqSection`, `FinalCta` e `Icon`. No se crean componentes nuevos ni generadores. Solo se añaden datos, página y este documento dentro de `/astro`.

## Validación final

- `npm run build`: 83 archivos comprobados, 0 errores, 0 advertencias y 0 sugerencias. Se generan 16 páginas estáticas.
- Title, description y canonical coinciden literalmente con el legacy; todos los campos originales del proveedor JSON-LD se conservan. H1 único y 15 identificadores sin duplicados.
- Se comprueban 66 destinos únicos: 16 rutas Astro y 42 rutas legacy existentes. Todas las anclas tienen destino. No hay URLs de localhost en el HTML generado ni enlaces documentales externos; la navegación externa se limita a WhatsApp.
- Las rutas legacy todavía no migradas, como `/presupuesto/contacto` y `/zonas/san_blas`, conservan sus destinos históricos. No tienen salida en el build Astro. La apertura local de Contacto fue bloqueada por el navegador (`ERR_BLOCKED_BY_CLIENT`); no se afirma que esas páginas funcionen dentro de esta vista previa ni se crean sustitutos fuera del alcance solicitado.
- Revisión visual en escritorio de 1440 px y móvil de 390 px, con comprobación adicional a 320 px: sin desbordamiento horizontal. Se prueban las cuatro anclas del índice, el FAQ con teclado y la navegación real a apertura de puertas, administradores de fincas y Barajas.
- Comparación de los párrafos editoriales de más de 95 caracteres con Fuencarral y Ciudad Lineal: ninguna copia literal ni similitud superior al 82 %. La revisión independiente de contenido, geografía, afirmaciones y schema no encuentra incidencias.
- Ningún archivo existente modificado. Solo se crean esta auditoría, `src/data/hortaleza.ts` y `src/pages/zonas/hortaleza.astro`. El contenido y los enlaces de las otras 15 páginas generadas permanecen iguales. `git diff --check` sin incidencias.
