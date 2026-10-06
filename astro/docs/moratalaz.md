# Moratalaz: migración y criterio editorial

## Legacy conservado

- Fuente: `zonas/moratalaz.html`. Ruta histórica: `/zonas/moratalaz`.
- Title: `Cerrajero Moratalaz`.
- Description: `Tu Cerrajero Local en Moratalaz.`.
- Canonical: `https://tucerrajerolocal.com/zonas/moratalaz`.
- Se mantienen también meta title, keywords y autor. El único H1 pasa a ser `Cerrajero en Moratalaz`, según el encargo.
- El objeto `ProfessionalService` conserva todos los valores del JSON-LD legacy mediante el proveedor compartido. Se añaden referencias de servicio, cobertura, página y breadcrumbs siguiendo la arquitectura actual. La dirección original del negocio no se presenta como una oficina en Moratalaz.
- Se conservan la intención de aperturas urgentes, la instalación de cerraduras, la atención a viviendas y negocios, los términos de cambio y reparación, la cobertura de los seis barrios, teléfono, WhatsApp, horario y enlace a `/presupuesto/contacto`.
- El legacy no tenía FAQ ni información documentada sobre precios, tiempos de llegada, clientes o trabajos locales.

## Cobertura verificada

Barrios oficiales: Pavones, Horcajo, Marroquina, Media Legua, Fontarrón y Vinateros. Distritos colindantes: Ciudad Lineal, Vicálvaro, Puente de Vallecas y Retiro. Se utilizan sus rutas legacy existentes, sin crear otras páginas.

Fuentes municipales consultadas el 29 de septiembre de 2026; se documentan aquí, sin enlaces visibles en la landing:

- [Ayuntamiento de Madrid: planos de distrito y barrios de Moratalaz](https://www.madrid.es/portales/munimadrid/es/Inicio/Vivienda-urbanismo-y-obras/Urbanismo/Gestiones-y-tramites/Moratalaz/?vgnextchannel=1f3ac8eb248fe410VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=66ab8361bc3c4810VgnVCM2000001f4a900aRCRD).
- [Diagnóstico comunitario de Moratalaz, página 16: límites del distrito](https://diario.madrid.es/moratalaz/wp-content/uploads/sites/21/2018/02/Informe-Diagn%C3%B3stico-Moratalaz_Versi%C3%B3n-definitiva.pdf).

## Selección y composición del contenido

Se descartan las descripciones decorativas de barrios, referencias a zonas verdes y ambiente familiar, calificativos como «vibrante», «excepcionales» o «primera calidad» y promesas absolutas de seguridad. No se atribuyen necesidades diferentes a cada barrio sin evidencia.

El enfoque parte de las aperturas urgentes presentes en el legacy. Primero se presentan tres necesidades: entrar, recuperar el funcionamiento del cierre y cambiar llaves o cerradura. Después se reúnen los seis barrios y los cuatro distritos vecinos en un mismo bloque de cobertura. La instalación y mejora de cierres se desarrolla en viviendas y negocios; las cerraduras inteligentes se integran como opción condicionada a la puerta y al modelo. El bloque de comunidades relaciona coordinación con administradores y organización de llaves mediante amaestramiento.

Las tres FAQ amplían información ya respaldada por las páginas de apertura, reparación, cambio y amaestramiento: llave por dentro, conservación de llaves del portal y mejora de una cerradura que aún funciona. No introducen condiciones comerciales nuevas. Se omite un proceso genérico de tres pasos y no se repiten las FAQ ni los párrafos de Centro o Moncloa.

## Componentes

Reutilizados sin modificaciones: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `LocalServiceLinks`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceCases`, `FaqSection`, `FinalCta` e `Icon`.

Solo se crean los datos y la composición de Moratalaz; no se añade un generador de distritos ni se modifica ningún componente compartido o página aprobada.

## Validación

- `npm run build`: 89 archivos analizados, 0 errores, 0 warnings, 0 hints; 19 páginas estáticas generadas.
- Metadata comparada literalmente con el legacy, H1 único, JSON-LD válido y todos los campos originales del proveedor conservados.
- 64 destinos internos únicos revisados, incluidas anclas. Todos corresponden a páginas Astro o archivos legacy existentes. Contacto, Vicálvaro, Puente de Vallecas, Retiro y otros destinos del menú/footer siguen pendientes de migración a Astro; se preservan sus rutas históricas.
- Inspección visual en 1440 y 390 px; comprobación adicional en 320 px. Sin desbordamiento horizontal.
- Navegación real a Apertura, Administradores y Ciudad Lineal; cuatro anclas del índice comprobadas y FAQ operable con teclado, con cierre del ítem anterior.
- Comparación editorial con Centro y Moncloa: sin párrafos largos idénticos o muy similares; se mantienen únicamente componentes, datos del negocio y servicios comunes.
- Sin URLs de desarrollo, enlaces visibles a fuentes geográficas, fotografías, dependencias nuevas o scripts de tracking.
