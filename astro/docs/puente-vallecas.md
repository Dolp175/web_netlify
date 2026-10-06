# Puente de Vallecas: migración y criterio editorial

## Legacy conservado

- Fuente: `zonas/puente_vallecas.html`. Ruta histórica: `/zonas/puente_vallecas`.
- Title: `Cerrajero Puente de Vallecas`.
- Description: `Tu Cerrajero Local en Puente de Vallecas.`.
- Canonical: `https://tucerrajerolocal.com/zonas/puente_vallecas`.
- Se mantienen también meta title, keywords y autor. El H1 pasa de «Tu Cerrajero Local en Puente de Vallecas» a «Cerrajero en Puente de Vallecas», según el encargo.
- El JSON-LD legacy `ProfessionalService` conserva todos sus campos y valores mediante el proveedor compartido. Se integra en el grafo actual con servicio, distrito, página y breadcrumbs. Su dirección no se presenta como una oficina en Puente de Vallecas.
- Se conservan reparación urgente, nuevas instalaciones, atención a viviendas y negocios, los términos de apertura, cambio y reparación, y cobertura en Entrevías, San Diego, Palomeras Bajas, Palomeras Sureste, Portazgo y Numancia.
- Teléfono, WhatsApp, horario y presupuesto sin compromiso siguen disponibles. El enlace editorial a contacto se mantiene como `/presupuesto/contacto`.

Los H2 antiguos eran «Servicio de Cerrajería en todos los Barrios de Puente de Vallecas» y «Cerrajeros de confianza en Puente de Vallecas». Los H3 repetían «Cerrajero en» ante cada barrio y terminaban con «Estamos a tu disposición». Se conserva su intención de cobertura y contacto con encabezados útiles para la nueva composición. El legacy no tenía FAQ ni datos documentados sobre precios, tiempos de llegada, clientes o trabajos realizados en el distrito.

## Cobertura contrastada

El Ayuntamiento identifica Puente de Vallecas como distrito 13 y sus seis barrios: 131 Entrevías, 132 San Diego, 133 Palomeras Bajas, 134 Palomeras Sureste, 135 Portazgo y 136 Numancia.

Limita con Retiro, Moratalaz, Villa de Vallecas, Arganzuela y Usera. Villa de Vallecas es el distrito 18, distinto de Puente de Vallecas. Se enlaza su página propia sin incorporar sus barrios a la cobertura de este distrito.

Fuentes oficiales consultadas el 29 de septiembre de 2026, documentadas aquí sin enlaces externos visibles en la landing:

- [Ayuntamiento: Mapas de Distritos y Barrios](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Distritos-en-cifras/Mapas-de-Distritos-y-Barrios/?vgnextchannel=27002d05cb71b310VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD).
- [Ayuntamiento: UDC Puente de Vallecas, proyecto 2025–2026](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Demografia-y-Poblacion/Unidades-Distritales-de-Colaboracion/?idCapitulo=11989435&vgnextchannel=dfd9ef637004a010VgnVCM100000d90ca8c0RCRD&vgnextfmt=default&vgnextoid=6c0e8a5001ce4810VgnVCM1000001d4a900aRCRD).

## Contenido sustituido y enfoque propio

Se eliminan referencias a historia, diversidad, ambiente familiar, zonas verdes, crecimiento y vida comunitaria utilizadas como relleno. También se descartan «servicios excepcionales», «asequibles» sin respaldo y las promesas de garantizar la seguridad de propiedades o barrios completos.

La reparación urgente del legacy guía el primer bloque: síntomas concretos del cierre, revisión del mecanismo y apertura cuando no se puede entrar. Después se reúnen barrios y distritos colindantes, sin párrafos intercambiables asociados a cada barrio. Las instalaciones se presentan por necesidad: cambiar llaves o piezas, organizar varias puertas y valorar acceso mediante cerradura inteligente.

El bloque comunitario explica avisos de portales, garajes y trasteros, la conveniencia de planificar las llaves comunes y privadas, y la coordinación con administradores. Estos servicios están respaldados por las páginas existentes de reparación, cambio, amaestramiento, cerraduras inteligentes y administradores.

Las dos FAQ son nuevas: una desarrolla fallos intermitentes documentados en reparación; la otra aclara brevemente la atención en Villa de Vallecas y enlaza su ruta. Se omite un proceso genérico de tres pasos. No se atribuyen características especiales o necesidades distintas a cada barrio sin evidencia.

## Reutilización

Se reutilizan sin cambios `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `ServiceItem`, `NeighborhoodCoverage`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. El patrón de tarjetas ya adaptado al proyecto procede de `FeatureCard.astro`; no ha sido necesario consultar o modificar `paginasamedida` de nuevo.

La composición propia combina explicación de reparación y tarjeta de apertura, cobertura compacta, tres opciones de instalación y coordinación comunitaria. Centro y Moncloa se usan como referencia de jerarquía, densidad y sistema visual. No se crea una plantilla automática de distritos.

## Validación

- `npm run build`: 91 archivos analizados; 0 errores, 0 warnings y 0 hints; 20 páginas estáticas generadas.
- Metadata comparada literalmente con legacy, H1 único, IDs únicos y JSON-LD válido, con todos los campos originales del negocio conservados.
- 64 destinos internos únicos comprobados, incluidas anclas, contra las páginas Astro y archivos legacy existentes. Los destinos aún no migrados, entre ellos Villa de Vallecas, Retiro, Usera y Contacto, conservan sus rutas históricas; no se crean páginas adicionales para ellos.
- Inspección visual en escritorio a 1440 px y móvil a 390 px, con comprobación adicional a 320 px. Sin scroll horizontal.
- Comprobadas las cuatro anclas del índice, la FAQ con teclado y navegación real a Reparación, Administradores y Moratalaz.
- Comparación editorial con Centro y Moncloa y comprobación de repeticiones con Moratalaz: sin párrafos largos idénticos o muy similares. Se comparten servicios y datos corporativos respaldados.
- No se añaden fotos, dependencias, tracking, fuentes externas visibles ni URLs de desarrollo al código.
