# Usera: migración y revisión

## Alcance y auditoría del legacy

Se migra únicamente `zonas/usera.html` a `/zonas/usera`. Centro y Moncloa se han revisado como referencias de calidad visual y editorial. No se modifican otras páginas, componentes compartidos, legacy ni `paginasamedida`.

Metadatos conservados literalmente:

- Title: `Cerrajero Usera`.
- Description: `Tu Cerrajero Local en Usera.`.
- Canonical: `https://tucerrajerolocal.com/zonas/usera`.
- Meta title: `Cerrajero en Usera| Tu Cerrajero Local`.
- Keywords: `cerrajero Usera, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,`.
- Autor: `Tu Cerrajero Local`.

Se añaden etiquetas Open Graph coherentes con los metadatos anteriores. La ruta pública mantiene el slug histórico, sin extensión ni barra final. El H1 pasa de `Tu Cerrajero Local en Usera` al solicitado `Cerrajero en Usera`.

El contenido legacy contiene los H2 `Servicio de Cerrajería en todos los Barrios de Usera` y `Cerrajeros de confianza en Usera`, además del teléfono en la cabecera. Sus H3 enumeran los siete barrios con la fórmula `Cerrajero en…` y terminan con `Estamos aquí para ti`. Se conserva la cobertura y se reorganiza la jerarquía sin repetir el nombre del servicio ante cada barrio.

El texto destaca reparación urgente, nueva instalación de seguridad y asesoramiento, además de atención a viviendas y negocios. Los términos SEO incluyen apertura, cambio y reparación de cerraduras. Estos conceptos orientan la nueva composición. No había preguntas frecuentes ni precios concretos.

Se mantienen teléfono 611 754 389, WhatsApp, horario todos los días de 7:00 a 24:00 y presupuesto sin compromiso mediante los componentes y datos comunes. Los destinos de inicio, contacto/presupuesto y política de cookies se conservan con rutas internas. La navegación y el footer compartidos incorporan los servicios y demás enlaces existentes.

Se descartan descripciones decorativas sobre diversidad, vida de barrio, parques o río, afirmaciones genéricas de necesidades de seguridad de cada barrio y promesas absolutas de protección. Tampoco se trasladan superlativos, precios implícitamente asequibles, fotografía decorativa, Bootstrap, jQuery, Popper ni scripts de cookies o tracking.

## Datos estructurados y privacidad

El legacy contiene un `ProfessionalService` con nombre, imagen de marca, teléfono, correo, horario, URL y dirección. Se reutilizan sus datos comerciales desde el proveedor compartido, conservando horario y contacto. Se añaden `AdministrativeArea`, `Service`, `WebPage` y `BreadcrumbList` siguiendo la arquitectura existente.

La dirección del proveedor de esta página incluye exclusivamente Madrid y país. No se vuelven a publicar calle, número ni código postal, conforme a la indicación previa del propietario sobre su domicilio privado. No se modifica el proveedor de otras páginas ni se afirma que exista una sede en Usera. No se añade schema de FAQ.

## Cobertura verificada

Los siete barrios del legacy coinciden con la división municipal del distrito 12:

| Código | Barrio |
| --- | --- |
| 121 | Orcasitas |
| 122 | Orcasur |
| 123 | San Fermín |
| 124 | Almendrales |
| 125 | Moscardó |
| 126 | Zofío |
| 127 | Pradolongo |

Los distritos colindantes son Arganzuela al norte, Puente de Vallecas al este, Villaverde al sur y Carabanchel al oeste. Se enlazan las cuatro rutas históricas. Villaverde sigue en legacy y no se migra en esta tarea.

Fuentes municipales consultadas el 29 de septiembre de 2026, conservadas solo como documentación interna:

- [Mapa oficial del distrito de Usera, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/12%20-%20Usera/Distrito12Usera.pdf).
- [Observatorio de la Ciudad: Usera](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Observatorio-de-la-Ciudad/Usera/?vgnextchannel=ec38d941c9b25710VgnVCM2000001f4a900aRCRD&vgnextfmt=default&vgnextoid=8ac1139bad714610VgnVCM1000001d4a900aRCRD).
- [Unidades Distritales de Colaboración: Usera, programa 2025–2026](https://www.madrid.es/portales/munimadrid/es/Inicio/Vivienda-urbanismo-y-obras/Publicaciones/Unidades-Distritales-de-Colaboracion/?idCapitulo=11921144&vgnextchannel=cf6031d3b28fe410VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=6c0e8a5001ce4810VgnVCM1000001d4a900aRCRD).

No se añaden nombres populares, referencias turísticas ni características locales sin utilidad para la cobertura.

## Composición y reutilización

La página empieza por reparación y apertura, continúa con barrios y distritos próximos en un mismo bloque, y separa después los cambios e instalaciones planificadas. Así desarrolla el énfasis real del legacy en averías, instalaciones y asesoramiento sin repetir un proceso de contacto de otros distritos.

Se reutilizan `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `ServiceItem`, `NeighborhoodCoverage`, `CoverageGroup`, `LocalServiceLinks`, `PropertyServiceList`, `FaqSection` y `FinalCta`. No se crean componentes nuevos ni se modifican los compartidos. Los datos editoriales residen en `src/data/usera.ts` y la composición en `src/pages/zonas/usera.astro`.

Los cinco servicios tienen enlaces propios; portales y negocios incorporan administradores/comunidades y contacto. Las dos FAQ desarrollan la consulta de fallos intermitentes y el asesoramiento antes de elegir una cerradura. No se añaden condiciones comerciales ni se presentan esos problemas como exclusivos de Usera.

La revisión editorial elimina ambigüedades al explicar la apertura, evita repetir la lista de barrios en la introducción y utiliza una formulación natural para facilitar el contacto de la comunidad. Se mantiene el trato singular al visitante.

## Validación

- `npm run build`: 101 archivos comprobados, 25 páginas estáticas, 0 errores, 0 warnings y 0 hints.
- Un H1, 16 IDs únicos, seis campos metadata idénticos al legacy y JSON-LD válido.
- 95 enlaces internos, 64 destinos distintos: 47 enlaces resuelven en dist, 42 en legacy y seis en la propia página. Los siete enlaces con fragmento son válidos.
- Sin URLs locales permanentes, fuentes externas visibles, scripts externos ni dirección exacta en el HTML generado.
- Revisión visual a 1440 y 390 px; comprobación adicional a 320 px, sin desbordamiento horizontal.
- Las cuatro anclas del índice funcionan. El acordeón responde al teclado y cierra la pregunta anterior al abrir otra.
- Navegación real a reparación de cerraduras, administradores/comunidades y Arganzuela, con regreso a Usera.
- Comparación editorial con Centro y Moncloa: ninguna coincidencia de 20 palabras o más en el contenido principal, excluidos navegación y elementos corporativos; coincidencia máxima de siete palabras con cada referencia.

No se despliega a producción ni se crean otros distritos.
