# Carabanchel: migración local independiente

## Alcance y auditoría previa

Fuente leída completa: `zonas/carabanchel.html`, incluidos los bloques cargados desde `navbar.html` y `footer.html`. Se crea únicamente `src/pages/zonas/carabanchel.astro`, con sus datos en `src/data/carabanchel.ts`. El legacy y `paginasamedida` no se modifican.

| Elemento | Legacy | Decisión |
| --- | --- | --- |
| Ruta pública | `/zonas/carabanchel` | Exactamente igual, sin extensión ni barra final |
| Title | `Cerrajero Carabanchel` | Literal, sin ampliaciones |
| Meta description | `Tu Cerrajero Local en Carabanchel.` | Literal |
| Canonical | `https://tucerrajerolocal.com/zonas/carabanchel` | Literal |
| H1 | `Tu Cerrajero Local en Carabanchel` | `Cerrajero en Carabanchel`; la marca permanece en la introducción |
| Meta title | `Cerrajero en Carabanchel\| Tu Cerrajero Local` | Literal |
| Keywords | `cerrajero Carabanchel, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` | Literal |
| Author | `Tu Cerrajero Local` | Literal |

El legacy contiene los H2 «Servicio de Cerrajería en todos los Barrios de Carabanchel» y «Tu Cerrajero de Confianza en Carabanchel», además de un H2 decorativo para el teléfono. Los dos encabezados de contenido se conservan con capitalización natural; el segundo ahora introduce el proceso y el presupuesto previo. El teléfono no se usa como encabezado editorial.

Los H3 son «Cerrajero en Comillas», «Cerrajero en Opañel», «Cerrajero en San Isidro», «Cerrajero en Vista Alegre», «Cerrajero en Puerta Bonita», «Cerrajero en Buenavista», «Cerrajero en Abrantes» y «Siempre a tu servicio». Los siete barrios permanecen como H3, sin repetir «Cerrajero en» en cada uno. La llamada genérica a contactar se convierte en pasos concretos y CTA.

## Contenido SEO conservado

La introducción legacy habla de hogares y negocios, cerraduras rotas, llaves perdidas e instalación de sistemas de seguridad. Esos motivos se conservan y pasan a cinco entradas enlazadas: reparar un cierre, recuperar el acceso, renovar las llaves, organizar varias puertas y valorar una cerradura inteligente. La reparación ocupa la primera fila, coherente con el énfasis inicial en una cerradura rota.

Se conserva la cobertura de Comillas, Opañel, San Isidro, Vista Alegre, Puerta Bonita, Buenavista y Abrantes. Las referencias comerciales originales a ayuda, seguridad del inmueble y soluciones para hogares o negocios se concretan con los trabajos reales ya presentes en el proyecto.

Los párrafos por barrio del legacy no contienen trabajos específicos ni direcciones del negocio. Se retiran las alusiones a arquitectura, festividad, zonas verdes, hospital, parque, encanto o diversidad. También se eliminan las garantías genéricas de protección y los superlativos «mejor»/«alta calidad», sin convertirlos en promesas nuevas. No se omite ninguna localidad ni dato comercial concreto útil.

El legacy no tiene FAQ ni precios, plazos numéricos de llegada, testimonios o estadísticas. Las cuatro preguntas responden a pérdida de llaves, amaestramiento de accesos compartidos, un cierre que no permite asegurar la puerta y cobertura del PAU. No se añaden condiciones comerciales.

## Servicios y elementos respaldados

Se amplía con servicios documentados en las páginas existentes, sin asumir que son más frecuentes en este distrito:

- Aperturas, reparación y cambio de cerraduras/bombillos: `servicios/apertura_de_puerta.html`, `servicios/reparacion_de_cerraduras.html`, `servicios/cambio_de_cerradura.html` y sus páginas Astro.
- Instalación de cerrojos adicionales: FAQ del `index.html` legacy y su contenido migrado.
- Portal, garaje, trasteros, despachos y permisos de llaves: `servicios/amaestramiento_de_bombillos.html`, especialmente sus ejemplos de comunidad, oficina y hogar.
- Cerraduras inteligentes sujetas a valoración de puerta, uso y compatibilidad: `servicios/cerraduras_inteligentes.html` y su migración existente.
- Coordinación con la persona indicada por una comunidad: página de administradores ya aprobada en Astro.

No se anuncian persianas, automatismos de garaje, barras antipánico, tiradores, pulsadores, baños o tipos concretos de puertas sin respaldo comercial. «Accesos a garajes» se refiere a los bombillos y cerraduras documentados, no a reparación de motores ni instalaciones ajenas al servicio descrito.

## Información local nueva y fuentes

Comprobación el 27 de septiembre de 2026 mediante fuentes municipales:

1. [Ayuntamiento de Madrid: Planes Integrales de Barrio, Carabanchel](https://www.madrid.es/portales/munimadrid/es/Planes-Integrales-de-Barrio/?idCapitulo=11017584&vgnextchannel=ce069e242ab26010VgnVCM100000dc0ca8c0RCRD&vgnextoid=1c510ca52df44810VgnVCM1000001d4a900aRCRD): confirma exactamente los siete barrios ya nombrados en el legacy. Solo se utiliza la división territorial, sin copiar historia o cifras.
2. [Banco de Datos del Ayuntamiento, correspondencias de barrios](https://servpub.madrid.es/CSEBD_WBINTER/seleccionSerie.html?numSerie=0504030000153): las observaciones relacionan Buenavista y PAU de Carabanchel con el barrio oficial 116, Buenavista. Respalda una nota compacta que confirma la cobertura del PAU y permite al cliente usar ese nombre al dar la dirección. No se toman precios ni datos del mercado inmobiliario. No se usa una propuesta ciudadana como autoridad geográfica.
3. [Plan municipal de arbolado viario de Carabanchel](https://transparencia.madrid.es/UnidadesDescentralizadas/ZonasVerdes/TodoSobre/PlanInfraestructuraVerdeYBiodiversidad/PlanesDistrito/PlanesArboladoViarioDistrito/Plan%20arbolado%20viario%20Carabanchel.pdf): corroboración de la relación entre Buenavista y el PAU. No se trasladan datos demográficos, comerciales ni medioambientales a la landing.
4. [Ayuntamiento: Distritos colindantes, primera página](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Carabanchel limita con Latina, Arganzuela y Usera. Los tres tienen archivo legacy y ruta prevista.

Las fuentes municipales se conservan en esta documentación. No hay referencias externas visibles en cobertura ni en distritos cercanos. No se crean páginas para los barrios ni enlaces ficticios al PAU, ni se afirma una sede o presencia permanente en Carabanchel.

## Enlaces y contacto

El único enlace editorial legacy es `../presupuesto/contacto`, conservado como ruta interna `/presupuesto/contacto`. Se mantienen teléfono `611 754 389`, WhatsApp `https://wa.me/34611754389`, horario todos los días de 7:00 a 24:00 y presupuesto sin compromiso, ya presentes en la cabecera original.

Los cinco servicios enlazan a sus slugs históricos exactos mediante rutas internas. Se añade `/servicios/cerrajero_administradores_de_fincas` para la coordinación comunitaria y `/zonas/latina`, `/zonas/arganzuela`, `/zonas/usera` para cobertura colindante. No se genera ningún destino pendiente solo por enlazarlo. El shell existente conserva la navegación general, blog, municipios y enlaces legales.

Se conserva la navegación a Inicio y Madrid en el breadcrumb; Madrid lleva a `/#zonas-de-trabajo`. Las anclas de la página son propias: servicios, cobertura, avisos y dudas. No se trasladan dependencias Bootstrap, jQuery, Popper ni imágenes decorativas del legacy.

## JSON-LD

Se conservan todos los valores del `ProfessionalService` original: nombre, imagen remota del logo, teléfono, email, horario, URL y dirección Juan Pantoja 21, Madrid, 28039, ES. Esa dirección pertenece al proveedor general y no se presenta como una sucursal de Carabanchel.

El proveedor se integra en un `@graph` con `AdministrativeArea` y los siete barrios, `Service` y `areaServed`, `WebPage` y `BreadcrumbList`. Los identificadores y URLs usan el canonical histórico. No se añaden reseñas, precios, garantías ni tiempos concretos.

## Arquitectura y diferencias respecto a Centro

Se reutilizan `ServiceLayout`, `LocalHero`, `LocalServiceLinks`, `ServiceContentSection`, `NeighborhoodCoverage`, `ServiceSteps`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. No se crea un componente exclusivo ni un generador de distritos.

La composición propia es: hero → incidencias y servicios → tipos de inmueble con listas concretas → siete barrios y nota del PAU → proceso de contacto en dos columnas → tres distritos próximos → cuatro FAQ → CTA. El proceso utiliza tres pasos verticales; las listas de inmuebles preceden a cobertura y no copian los párrafos de Centro. La incidencia de reparación ocupa la fila principal y las FAQ responden a las situaciones originales de Carabanchel.

Los patrones visuales se apoyan en los componentes existentes y en `BlogSteps`, `BlogCallout` y `FeatureCard` de `paginasamedida`, leídos como referencia. Se prefieren separadores, listas y callouts compactos al sistema de tarjetas moradas de la referencia. No se modifica ese proyecto.

Las únicas adaptaciones compartidas necesarias son las propiedades opcionales de `LocalHero` para personalizar el resumen y la cobertura sin aliases en `NeighborhoodCoverage`, coordinadas por el agente principal. No afectan a las opciones usadas por Centro.

## Validación final de la tanda

- `npm run build` ejecutado después de la revisión final: **0 errores, 0 warnings y 0 hints**, con 11 páginas estáticas generadas.
- Comparación del HTML generado con el legacy: title, meta description y canonical idénticos; datos originales del proveedor conservados en JSON-LD. Un único H1, IDs sin duplicados y JSON válido.
- Enlaces editoriales y anclas comprobados: cada destino existe en Astro o tiene su archivo legacy. Los distritos vecinos aún no migrados y `/presupuesto/contacto` conservan rutas internas previstas; esas páginas no se generan todavía en el preview independiente de Astro.
- Inspección visual en escritorio (1440 px) y móvil (390 px); comprobación adicional a 320 px sin scroll horizontal en las tres páginas. Apertura de FAQ verificada, incluido uso del teclado.
- Comprobación de regresión: el texto principal de la home, Centro y las seis páginas de servicios anteriores permanece idéntico. La cobertura de Centro mantiene su columna de nombres populares.
- Sin cambios al legacy, a `paginasamedida` ni a dependencias; no se crean otros distritos. Navegación compartida actualizada para enlazar las tres nuevas rutas Astro.


En la revisión conjunta se retiró una FAQ sobre una cerradura que aún abre pero falla, redundante con el bloque de servicios de esta página y con una consulta de Barajas. Se mantiene su consejo práctico en el proceso y se distingue el título del bloque de dudas.


## Revisión editorial conjunta del 28/09/2026

Se mantiene la composición propia y el foco legacy en cerradura rota, pérdida de llaves e instalación nueva. Se suprimen las frases genéricas que precedían a las listas de accesos y una introducción redundante de distritos cercanos. El proceso conserva tres pasos centrados en la incidencia; foto y consejo de no forzar se reúnen en un solo callout. La FAQ sobre una puerta que no cierra pide información útil sobre el fallo en vez de volver a enumerar horario y presupuesto. Se conservan los siete barrios, el PAU, todos los destinos internos y las cuatro FAQ.


Validación de esta revisión: `npm run build` completado con 0 errores, 0 warnings y 0 hints. H1 único; title, description y canonical idénticos al legacy; datos del proveedor y JSON-LD válidos. Todos los destinos editoriales previos permanecen y las anclas actuales resuelven. Revisión visual en escritorio y móvil, con comprobación a 320 px sin desbordamiento horizontal. La home, Centro, servicios y componentes compartidos no han cambiado. Solo se modifican estas tres páginas y sus datos, la documentación y la regla editorial de `AGENTS.md`.


## Cierre editorial y validación final

Se han comparado de nuevo las tres páginas con sus legacy completos y las reglas actuales de `AGENTS.md`. La información útil original continúa presente: servicios, barrios, necesidades comerciales, horario y formas de contacto. No se recuperan promesas de llegada, superlativos ni relleno turístico.

Las fuentes municipales quedan en los datos y en esta auditoría, sin enlaces visibles de referencia. `NeighborhoodCoverage` permite omitir la fuente; Centro mantiene su comportamiento anterior. La opción `internalNavigation` del layout normaliza la navegación de cabecera y pie usando el origen de `Astro.site`, y solo se activa en estos tres distritos. No altera canonical, schema ni los enlaces legítimos de teléfono y WhatsApp.

Validación final: `npm run build` genera 11 páginas con **0 errores, 0 warnings y 0 hints**. Se comparan metadatos y JSON-LD con la versión anterior y los datos históricos; no hay cambios. H1 único, IDs sin duplicados, rutas y anclas comprobadas. Todos los enlaces internos, incluidos menú y footer, tienen destino Astro o archivo legacy. Los destinos aún no migrados siguen dependiendo del legacy y no se generan en el preview independiente de Astro; esta revisión no amplía la migración.

Revisión visual a 1440 y 390 px y comprobación adicional a 320 px sin scroll horizontal. Probados acordeón con teclado y navegación real a un servicio Astro. La comparación del contenido y enlaces generados confirma que la home, Centro y las seis páginas de servicio conservan sus resultados anteriores.

Se aclara «si tienes una copia disponible» para una pérdida de llaves y se identifica expresamente el servicio de cerraduras inteligentes. El bloque de cobertura deja de repetir la solicitud de dirección, ya cubierta por los pasos. La nota del PAU de Carabanchel mantiene su relación con Buenavista y explica directamente los servicios disponibles. Permanecen los siete barrios, los tres vecinos, las cuatro FAQ y el énfasis en cerraduras rotas y llaves perdidas.
