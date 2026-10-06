# Retiro: migración y criterio editorial

## Legacy conservado

- Fuente revisada: `zonas/retiro.html`. Ruta histórica: `/zonas/retiro`.
- Title: `Cerrajero Retiro`.
- Description: `Tu Cerrajero Local en Retiro.`.
- Canonical: `https://tucerrajerolocal.com/zonas/retiro`.
- Se conservan literalmente meta title, keywords y autor. El H1 pasa de «Tu Cerrajero Local en Retiro» a «Cerrajero en Retiro», según el encargo.
- El `ProfessionalService` conserva los valores originales mediante el proveedor compartido: nombre, imagen, teléfono, email, URL, dirección y horario. Se integra en el grafo actual con servicio, distrito, página y breadcrumbs. La dirección del negocio no se presenta como una oficina en Retiro.
- Se mantienen apertura, cambio y reparación de cerraduras, atención a viviendas y negocios, reparaciones urgentes e instalaciones planificadas. La instalación de cerraduras inteligentes aparece expresamente en el legacy y recibe un bloque propio.
- Se conserva la cobertura de Pacífico, Adelfas, Estrella, Ibiza, Jerónimos y Niño Jesús. Se utiliza «Los Jerónimos», denominación del plano municipal, manteniendo el término histórico.
- Teléfono, WhatsApp y horario de 7:00 a 24:00 siguen visibles. Se mantiene el enlace a `/presupuesto/contacto` y se añaden enlaces contextuales a los servicios existentes.

Los H2 antiguos eran «Servicios en Todos los Barrios de Retiro» y «El Mejor Cerrajero de Retiro». Los H3 repetían «Cerrajero en» ante cada barrio y terminaban con «Contacta con Nosotros». Se conserva la intención de cobertura y contacto mediante encabezados útiles para la nueva composición. El legacy no tenía FAQ.

## Contenido descartado

Se eliminan descripciones turísticas del parque, museos y monumentos, referencias genéricas al ambiente de los barrios y afirmaciones de mantener seguras todas sus propiedades. También se descartan superlativos y promesas de precio o calidad sin información concreta que las respalde.

El legacy prometía una respuesta en 20 minutos. No se traslada ese plazo como compromiso comercial sin confirmar su vigencia. Se conserva la atención de urgencias y el horario publicado. No se añaden precios, garantías, trabajos realizados ni presencia permanente en el distrito.

No se migran la fotografía decorativa, Bootstrap, jQuery ni los scripts externos del antiguo montaje.

## Cobertura verificada

Retiro es el distrito 03. Sus seis barrios son 031 Pacífico, 032 Adelfas, 033 Estrella, 034 Ibiza, 035 Los Jerónimos y 036 Niño Jesús.

Se enlazan los distritos con frontera compartida: Salamanca, Centro, Arganzuela, Puente de Vallecas y Moratalaz. Se contrastan con los polígonos oficiales; Ciudad Lineal no se incluye como distrito colindante con frontera lineal, ya que el contacto es puntual.

Fuentes municipales consultadas el 29 de septiembre de 2026, documentadas aquí sin enlaces externos visibles en la landing:

- [Plano del distrito de Retiro, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/03%20-%20Retiro/Distrito03Retiro.pdf).
- [Ayuntamiento: mapas de distritos y barrios](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Distritos-en-cifras/Mapas-de-Distritos-y-Barrios/?vgnextchannel=27002d05cb71b310VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD).
- [SIGMA: polígonos oficiales de distritos](https://sigma.madrid.es/hosted/rest/services/CARTOGRAFIA/LIMITES_ADMINISTRATIVOS/MapServer/26), vinculados al [conjunto municipal de distritos](https://datos.madrid.es/dataset/300497-0-distritos-municipales-madrid/downloads).

## Composición y contenido propio

La página empieza por los trabajos de apertura, reparación y cambio. Después desarrolla la instalación de cerraduras inteligentes mencionada en el legacy, con tres aspectos de elección: puerta existente, forma de apertura y personas que utilizarán el acceso. Las funciones dependen del modelo; no se promete compatibilidad universal ni apertura remota en todos los dispositivos.

Los seis barrios y los distritos próximos se reúnen en un bloque de cobertura compacto, sin párrafos decorativos por barrio. El bloque de accesos compartidos diferencia la coordinación con administradores de los permisos de llaves en locales y oficinas, enlazando administradores y amaestramiento.

Las dos FAQ son nuevas y se apoyan en `smartLockGuide.ts`: diferencia entre apertura con móvil y apertura a distancia, y alimentación y alternativas de apertura. No se repite un proceso genérico de tres pasos ni una FAQ local basada solo en cambiar el nombre del distrito.

Centro y Moncloa sirven como referencias de jerarquía, profundidad y calidad, sin trasladar su orden de bloques ni sus párrafos.

## Componentes reutilizados

Se reutilizan sin cambios `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `ServiceItem`, `BenefitItem`, `NeighborhoodCoverage`, `CoverageGroup`, `PropertyServiceList`, `FaqSection`, `FinalCta` e `Icon`. No se crea un componente compartido nuevo ni una plantilla de distritos.

La nueva página y su archivo de datos contienen la composición propia. No se modifica ninguna página aprobada, archivo legacy ni `paginasamedida`.

## Validación

- `npm run build`: 93 archivos analizados; 0 errores, 0 warnings y 0 hints; 21 páginas estáticas generadas.
- Revisión editorial completa, con ajustes finales en las frases sobre pedir un cambio de bombillo y explicar el mantenimiento antes de instalar el dispositivo.
- Inspección visual de escritorio a 1440 px y móvil a 390 px; comprobación adicional a 320 px. Sin scroll horizontal ni elementos del contenido fuera del ancho disponible.
- Comprobadas las cuatro anclas del índice y la apertura de la FAQ con teclado.
- Navegación real comprobada a Cerraduras inteligentes, Administradores y Puente de Vallecas, con retorno correcto a Retiro.
- Un H1, IDs únicos, metadata idéntica al legacy y JSON-LD válido con todos los datos originales del negocio conservados. Los 96 enlaces internos, con 64 destinos distintos, resuelven en las páginas Astro o en los archivos legacy, incluidas las anclas.
- Sin URLs de desarrollo ni fuentes externas visibles; los únicos enlaces externos visibles son los de WhatsApp. Sin párrafos largos copiados de Centro o Moncloa, excluyendo elementos corporativos comunes.
- Comparación con el estado inicial: los archivos preexistentes y el contenido y enlaces de las 20 páginas ya generadas permanecen sin cambios.
