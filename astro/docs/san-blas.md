# San Blas-Canillejas: migración y revisión

## Alcance

Página `/zonas/san_blas`, creada a partir de `zonas/san_blas.html`. Referencias de calidad: Centro y Moncloa. Solo se añaden la página Astro, sus datos y este documento; no se modifican componentes compartidos, otras páginas, legacy ni `paginasamedida`.

## Auditoría del legacy

- URL pública y canonical: `https://tucerrajerolocal.com/zonas/san_blas`.
- Title conservado literalmente: `Cerrajero San Blas-Canillejas`.
- Description conservada literalmente: `Tu Cerrajero Local en San Blas-Canillejas.`
- Se conservan los metadatos auxiliares de título, keywords y autor. Se añaden etiquetas Open Graph coherentes con los mismos datos.
- H1 anterior: `Tu Cerrajero Local en San Blas-Canillejas`. H1 solicitado: `Cerrajero en San Blas-Canillejas`.
- Los dos H2 antiguos presentaban la cobertura de todos los barrios y el contacto. Los ocho H3 correspondían a Simancas, Hellín, Amposta, Arcos, Rosas, Rejas, Canillejas y Salvador.
- Intenciones útiles: atención a urgencias y averías, mejora de cerraduras existentes, instalación de cerraduras de seguridad, viviendas, negocios y comunidades. Apertura, cambio y reparación también figuraban en los términos SEO del documento.
- No había preguntas frecuentes. Las dos nuevas preguntas desarrollan la mejora del cierre y la diferencia entre amaestramiento y cerraduras inteligentes, con información de servicios ya documentados en el proyecto.
- Se mantienen teléfono, WhatsApp, horario diario 7:00–24:00 y presupuesto sin compromiso mediante los componentes y datos comunes.
- El `ProfessionalService` conserva todos los valores legacy: nombre, imagen, teléfono, correo, horario, web y dirección. Se reutiliza el proveedor compartido y se añade su `@id`, junto con `Service`, `WebPage`, `BreadcrumbList` y cobertura `AdministrativeArea`. La dirección del negocio no se presenta como una oficina en San Blas.
- Se conservan los destinos útiles de inicio, contacto/presupuesto y enlaces legales mediante rutas internas y navegación común. Se enlazan los cinco servicios actuales, administradores y cuatro distritos colindantes.

## Cobertura verificada

Verificación municipal realizada el 29 de septiembre de 2026:

| Código | Barrio |
| --- | --- |
| 201 | Simancas |
| 202 | Hellín |
| 203 | Amposta |
| 204 | Arcos |
| 205 | Rosas |
| 206 | Rejas |
| 207 | Canillejas |
| 208 | El Salvador |

Se conserva la cobertura completa del legacy, precisando `Salvador` como `El Salvador`, según el plano municipal. Se utiliza el nombre oficial `Rosas`. No se añaden nombres populares para acumular términos. Canillejas es uno de los ocho barrios del distrito, no un distrito separado.

Distritos colindantes enlazados: Hortaleza, Barajas, Ciudad Lineal y Vicálvaro. La ruta de Vicálvaro ya existe en legacy y no se migra en esta tarea.

Fuentes de comprobación, documentadas aquí sin enlaces externos visibles en la landing:

- [Plano oficial del distrito, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Territorio,%20Clima%20y%20Medio%20Ambiente/Territorio/Mapas%20de%20dist%20y%20bar/20%20-%20San%20Blas%20-%20Canillejas/Distrito20SanBlasCanillejas.pdf).
- [Descripción municipal del distrito y sus límites, apartado 20.1](https://www.madrid.es/UnidadesDescentralizadas/Sostenibilidad/Ruido/MapaRuido/MapaRuido2006/Ficheros/Distrito_20_San_Blas.pdf).
- [Estudio municipal PIBA 2019, volumen II](https://www.madrid.es/UnidadesDescentralizadas/UDGParticipacionCiudadana/1_Inversion_Territorial/04_Estudios_e_informes_tecnicos/Estudio_PIBA_2019_II.pdf).

## Decisiones editoriales y composición

Se descartan las descripciones sobre historia, tranquilidad, crecimiento, ambiente familiar, zonas verdes y vida comunitaria: no explicaban el servicio. Tampoco se trasladan superlativos ni afirmaciones de seguridad absoluta o de que las cerraduras estarán siempre en perfecto estado.

La cobertura aparece antes de los servicios y muestra los ocho barrios sin inventar características para diferenciarlos. Apertura tiene protagonismo visual, seguida de reparación, cambio, amaestramiento y cerraduras inteligentes. El bloque posterior desarrolla necesidades de portales, administraciones, locales y oficinas; las viviendas ya se tratan en los servicios. Las dos FAQ abordan mejoras del cierre, recuperando esa intención del legacy.

No se fuerza otro proceso de tres pasos, un consejo repetido de enviar fotos ni una pregunta por cada barrio. Se mantienen de forma natural los términos San Blas y Canillejas, sin repetir una landing por cada nombre.

Componentes reutilizados: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `LocalServiceLinks`, `PropertyServiceList`, `CoverageGroup`, `FaqSection` y `FinalCta`. Solo se añaden estilos locales para el índice de anclas, la cuadrícula de ocho barrios en escritorio y la composición de distritos cercanos.

La pasada editorial simplifica las explicaciones de amaestramiento, instalación inteligente y navegación a distritos cercanos. Las opciones técnicas siguen dependiendo de la puerta, los bombillos y el modelo, sin prometer compatibilidad universal.

## Validación

- `npm run build`: 97 archivos comprobados; **0 errores, 0 warnings y 0 hints**. Generación estática de 23 páginas.
- Revisión visual a 1440 y 390 px; comprobación adicional a 320 px. Sin desbordamiento horizontal.
- Las cuatro anclas del índice llegan a sus secciones.
- Acordeón operable con teclado: abrir la segunda pregunta cierra la primera.
- Navegación real comprobada a apertura de puertas, administradores de fincas y Hortaleza, con regreso a la página.
- Auditoría del HTML: un H1, 16 IDs únicos, seis campos metadata idénticos al legacy y ocho campos comerciales originales preservados en `ProfessionalService`. Los 64 destinos internos distintos y todos los fragmentos resuelven en Astro o legacy. No hay URLs de localhost ni enlaces externos de referencia.
- Comparación con Centro y Moncloa: ninguna coincidencia de 20 palabras o más en el contenido principal, excluyendo navegación y contacto corporativo. Los archivos preexistentes y el contenido/enlaces de las otras 22 páginas compiladas permanecen sin cambios.
- El contacto, las páginas legales y los distritos pendientes de migración conservan sus rutas legacy; esta tarea no los crea dentro de Astro.

No se realiza ningún despliegue.
