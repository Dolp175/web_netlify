# Salamanca: migración y criterio editorial

## Legacy conservado

- Fuente: `zonas/salamanca.html`. Ruta histórica: `/zonas/salamanca`.
- Title: `Cerrajero Barrio de Salamanca`.
- Description: `Tu Cerrajero Local en Barrio de Salamanca.`.
- Canonical: `https://tucerrajerolocal.com/zonas/salamanca`.
- Se mantienen también meta title, keywords y autor. Se elige un único H1: «Cerrajero en el distrito de Salamanca». La introducción identifica Madrid y conserva la denominación habitual «barrio de Salamanca», sin confundirlo con la ciudad del mismo nombre.
- El `ProfessionalService` mantiene todos los valores del negocio original mediante el proveedor compartido: nombre, imagen, teléfono, email, URL, dirección y horario. Se integra en el grafo actual con servicio, distrito, página y breadcrumbs. La dirección no se presenta como sede en Salamanca.
- Se conservan apertura de puertas, reparación y cambio de cerraduras, instalación de cerraduras inteligentes, atención a viviendas y negocios, reparaciones urgentes e instalaciones planificadas. Se desarrolla la referencia útil a reparación de cerraduras antiguas, sin atribuir ese tipo de cerraduras a todas las viviendas de un barrio.
- Se conservan los seis barrios del legacy, el teléfono, WhatsApp, horario de 7:00 a 24:00 y el enlace a `/presupuesto/contacto`. Los servicios tienen enlaces internos a las páginas ya migradas.

El H1 antiguo era «Tu Cerrajero Local en Barrio de Salamanca». Los H2 eran «Servicios en Todos los Barrios del Barrio de Salamanca» y «El Mejor Cerrajero del Barrio de Salamanca». Los H3 repetían «Cerrajero en» ante los seis barrios y terminaban con «Contacta con Nosotros». Se conserva la intención de cobertura y contacto, sustituyendo encabezados repetitivos y superlativos. El legacy no contenía FAQ.

## Cobertura contrastada

Salamanca es el distrito 04 de Madrid. Sus barrios son 041 Recoletos, 042 Goya, 043 Fuente del Berro, 044 Guindalera, 045 Lista y 046 Castellana; coinciden con el legacy.

Los distritos colindantes enlazados son Chamartín, Chamberí, Centro, Retiro y Ciudad Lineal. Los nombres se verifican en el plano municipal y las colindancias en la descripción geográfica municipal. No se ha realizado un cálculo geométrico sobre polígonos.

Fuentes consultadas el 29 de septiembre de 2026, registradas aquí sin enlaces externos visibles en la landing:

- [Plano municipal del distrito de Salamanca, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/04%20-%20Salamanca/Distrito04Salamanca.pdf).
- [Ayuntamiento: descripción geográfica de Salamanca, sección 4.1](https://www.madrid.es/UnidadesDescentralizadas/Sostenibilidad/Ruido/MapaRuido/MapaRuido2006/Ficheros/Distrito_04_Salamanca.pdf).

## Contenido sustituido y composición propia

Se descartan el supuesto promedio de llegada de 20 minutos sin confirmar su vigencia, «disponibles en todo momento» frente al horario publicado, promesas de garantizar la protección de todos los espacios y referencias a calidad o precios excepcionales sin datos que las respalden.

Se retiran las descripciones de barrios bellos, vibrantes, familiares o tranquilos, las referencias decorativas al parque y zonas verdes y los perfiles de actividad o residentes que no aportaban información del servicio. No se añaden referencias al carácter exclusivo del distrito, presencia física, clientes ni trabajos locales.

La composición diferencia la necesidad de abrir o reparar una puerta de los cambios que se pueden preparar con antelación. La cobertura se presenta de forma compacta. Después se desarrollan cambio de bombillo, cerraduras inteligentes y amaestramiento con condiciones prudentes de compatibilidad. Un bloque de comunidades y negocios enlaza a administradores y contacto sin repetir un proceso genérico de tres pasos.

Las FAQ son nuevas y responden a dos consultas previas a una instalación: elegir una cerradura y organizar llaves con permisos diferentes. Se apoyan en las páginas de cambio, cerraduras inteligentes y amaestramiento; no inventan condiciones comerciales. No se reutilizan literalmente las preguntas de Centro o Moncloa.

## Arquitectura y revisión editorial

Se crean `src/data/salamanca.ts` y `src/pages/zonas/salamanca.astro`. Se reutilizan sin modificaciones `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `ServiceItem`, `LocalServiceLinks`, `NeighborhoodCoverage`, `CoverageGroup`, `PropertyServiceList`, `FaqSection` y `FinalCta`.

Centro y Moncloa sirven como referencias de calidad, sin copiar sus párrafos ni composición completa. No se crea una plantilla de distritos ni un componente compartido nuevo.

La pasada editorial precisa «reparación de cerraduras» en lugar de reparación general de puertas, elimina una introducción obvia y emplea «puertas de uso compartido» y «cambios de personal» en los bloques de comunidades y negocios.

## Validación

- `npm run build`: 95 archivos analizados; 0 errores, 0 warnings y 0 hints; 22 páginas estáticas generadas.
- H1 único, 16 IDs únicos, metadata literal y JSON-LD válido con todos los datos del negocio legacy conservados.
- 96 enlaces internos, 64 destinos únicos, comprobados contra páginas Astro o archivos legacy, incluidas las anclas.
- Inspección visual a 1440 y 390 px y comprobación adicional a 320 px: sin scroll horizontal ni elementos del contenido fuera del ancho disponible.
- Cuatro anclas del índice y FAQ verificadas con teclado. Navegación real a Reparación de cerraduras, Administradores y Retiro, con retorno correcto.
- Sin párrafos largos duplicados o muy similares a Centro y Moncloa. Sin URLs de desarrollo ni fuentes externas visibles; WhatsApp se conserva como contacto externo.
- Los archivos preexistentes y el contenido y enlaces de las 21 páginas anteriores permanecen sin cambios.
