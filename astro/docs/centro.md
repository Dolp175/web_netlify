# Madrid Centro: primera landing local

## Alcance

Se migra únicamente `zonas/centro.html` a `src/pages/zonas/centro.astro`, conservando la ruta pública `/zonas/centro`, sin extensión ni barra final. La página es una referencia de calidad y composición para futuros distritos; no incorpora un generador ni obliga a utilizar los mismos bloques en otras localidades.

Los archivos legacy y el proyecto `paginasamedida` se mantienen como fuentes de consulta, sin modificaciones.

## Auditoría del legacy y decisiones SEO

| Elemento | Legacy | Nueva página |
| --- | --- | --- |
| URL pública | `/zonas/centro` | Conservada exactamente |
| Title | `Cerrajero Madrid Centro` | Conservado exactamente |
| Meta description | `Tu Cerrajero Local en Madrid centro.` | `Cerrajero en Madrid Centro para aperturas, cambio y reparación de cerraduras. Atención de 7:00 a 24:00, todos los días. Presupuesto previo.` |
| Canonical | `https://tucerrajerolocal.com/zonas/centro` | Conservado exactamente |
| H1 | `Tu Cerrajero Local en Madrid Centro` | `Cerrajero en Madrid Centro` |
| Meta title secundario | `Cerrajero en Madri Centro \| Tu Cerrajero Local` | Se corrige la errata: `Cerrajero en Madrid Centro \| Tu Cerrajero Local` |

La descripción se amplía prudentemente con servicios, horario y presupuesto ya presentes en el proyecto. Se conservan author y keywords del legacy. Se añaden metadatos Open Graph coherentes con title, description y canonical.

El legacy tenía dos H2 de contenido: «Servicios en Todos los Barrios de Madrid Centro» y «El Mejor Cerrajero de Madrid Centro». También utilizaba un H2 decorativo para el teléfono. Sus H3 eran «Cerrajero en Palacio», «Cerrajero en Embajadores», «Cerrajero en Cortes», «Cerrajero en Justicia», «Cerrajero en Universidad», «Cerrajero en Sol» y «Contacta con Nosotros».

La nueva jerarquía conserva el tema de cobertura por barrios y organiza el resto en necesidades, contacto, tipos de acceso, distritos próximos y FAQ. Los seis nombres administrativos aparecen como H3, sin repetir «Cerrajero en» en cada elemento. El teléfono deja de ser un encabezado de contenido.

## Contenido conservado y ampliado

Se conservan la atención en Madrid Centro y sus seis barrios, los trabajos de apertura, cambio y reparación de cerraduras, la instalación de cerraduras inteligentes y el servicio para viviendas y negocios. Se mantiene la distinción entre una incidencia urgente y una instalación planificada.

El amaestramiento se incorpora desde el servicio real ya disponible en el proyecto. Las situaciones habituales se presentan como motivos para consultar, sin asignar un diagnóstico antes de valorar el mecanismo. Se explican los datos útiles al contactar: dirección, acceso afectado, posibilidad de entrar al edificio y persona de contacto.

El bloque «Cerrajería para viviendas, comunidades y negocios en Madrid Centro» explica los elementos atendidos en cada tipo de inmueble. La coordinación con administradores enlaza a su página específica dentro del grupo de comunidades. Las recomendaciones se limitan a no forzar la llave y enviar una foto sin desmontar piezas.

Se omiten del legacy:

- La llegada media de «tan solo 20 minutos»: no se traslada como plazo vigente ni como promesa de atención.
- Los superlativos «mejor precio» y «El Mejor Cerrajero», junto con garantías genéricas de seguridad y excelencia.
- Los párrafos turísticos o históricos sobre Palacio, Rastro, Barrio de las Letras, Sol y otros entornos, que no ayudan a organizar una intervención.
- Las fotografías decorativas y las dependencias Bootstrap y jQuery.

El legacy no contenía FAQs. Las nuevas preguntas organizan información respaldada por el proyecto y por fuentes municipales: barrios, nombres habituales de zonas, avisos urgentes, datos de contacto necesarios, comunidades y presupuesto. No añaden precios, tiempos de llegada, testimonios, establecimientos propios ni presencia permanente en Centro.

## Contacto y enlaces

Se conservan el teléfono `611 754 389`, WhatsApp `https://wa.me/34611754389`, la atención todos los días de 7:00 a 24:00 y la consulta de presupuesto sin compromiso. El enlace editorial legacy `../presupuesto/contacto` se mantiene hacia su URL pública `https://tucerrajerolocal.com/presupuesto/contacto`. El proveedor conserva `info@tucerrajerolocal.com`.

Los cinco servicios enlazan a las páginas Astro ya existentes: apertura de puertas, reparación, cambio de cerraduras, amaestramiento y cerraduras inteligentes. Se añade el enlace a administradores y comunidades. Los enlaces cercanos conservan los slugs legacy:

- Chamberí: `/zonas/chamberi`.
- Salamanca: `/zonas/salamanca`.
- Retiro: `/zonas/retiro`.
- Arganzuela: `/zonas/arganzuela`.
- Latina: `/zonas/latina`.
- Moncloa-Aravaca: `/zonas/moncloa`.

Estos seis destinos siguen utilizando el dominio de producción porque sus páginas todavía no se han migrado. No se crean URLs ficticias para barrios o nombres populares.

El breadcrumb visible y el marcado estructurado siguen Inicio → Madrid → Centro. Madrid enlaza al bloque de cobertura de la home (`/#zonas-de-trabajo`). La página tiene navegación interna hacia servicios, barrios, proceso y preguntas frecuentes.

## Datos estructurados

Se conserva el proveedor `ProfessionalService` del legacy: nombre, imagen remota del logo, teléfono, email, horario, URL y dirección Juan Pantoja 21, Madrid 28039, ES. Esa dirección identifica el negocio existente; no se presenta como una sede en Centro.

Los campos originales se integran en un `@graph`, con un identificador del proveedor. Se añaden un `AdministrativeArea` para el distrito y sus seis barrios, un `Service` con proveedor y `areaServed`, un `WebPage` y un `BreadcrumbList`. La relación entre proveedor y cobertura evita inventar otro establecimiento local. No se incluyen plazos de llegada, reseñas, valoraciones ni estadísticas.

## Información local y fuentes

Fuentes municipales consultadas para verificar hechos geográficos. Las fechas históricas de algunos documentos no se utilizan para trasladar datos demográficos, normativas de circulación u obras a la página.

- **Barrios administrativos:** Palacio, Embajadores, Cortes, Justicia, Universidad y Sol. [Ayuntamiento de Madrid: Centro, Planes Integrales de Barrio](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Carabanchel/Planes-Integrales-de-Barrio/?idCapitulo=11016479&vgnextchannel=a48aca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=1c510ca52df44810VgnVCM1000001d4a900aRCRD). Aunque la ruta del portal contiene Carabanchel, el capítulo enlazado y su contenido corresponden a Centro.
- **Distritos colindantes:** Moncloa-Aravaca, Chamberí, Salamanca, Retiro, Arganzuela y Latina. [Ayuntamiento: Distritos colindantes, PDF, página 1](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf).
- **Lavapiés en Embajadores:** [Ayuntamiento: obras en el entorno de Lavapiés](https://diario.madrid.es/centro/2018/07/25/comienzan-las-obras-del-plan-de-renaturalizacion-en-el-entorno-de-lavapies/). Se utiliza únicamente la relación geográfica.
- **Chueca en Justicia:** [Ayuntamiento: Un nuevo Chueca para vivir mejor](https://diario.madrid.es/blog/notas-de-prensa/un-nuevo-chueca-para-vivir-mejor/). Se utiliza únicamente la relación geográfica.
- **Malasaña en Universidad:** [Memoria municipal de la Zona de Protección Acústica Especial del Distrito Centro, páginas 21–22](https://www.madrid.es/UnidadesDescentralizadas/Sostenibilidad/Ruido/ZonProtec/ZPAE/ZPAECentro/ZPAECentro2012/MemoriaZPAECentrodefinit.pdf). Se utiliza únicamente la pertenencia de Malasaña a Universidad.

Lavapiés, Chueca y Malasaña se explican en cobertura como nombres de zonas que ayudan a identificar un aviso, no como tres barrios administrativos adicionales. Solo se muestra la referencia general de barrios al Ayuntamiento; las fuentes específicas de esas tres zonas se conservan en los datos y en esta documentación. La fuente de distritos colindantes se conserva aquí para documentar la verificación, sin enlace externo visible en el bloque comercial de distritos cercanos. No se utiliza un mapa ficticio ni se atribuyen trabajos realizados a calles concretas.

## Composición y componentes

Reutilizados: `ServiceLayout`, `ServiceContentSection`, `ServiceSteps`, `CoverageGroup`, `FaqSection`, `FinalCta`, `ContactActions`, `Icon`, cabecera y footer. El consejo ante bloqueos utiliza ahora un callout compacto dentro del bloque de inmuebles, sin modificar `ServiceAdvice` en las demás páginas.

Nuevos:

- `LocalHero`: breadcrumb local, H1, contacto y horario; resumen del distrito en escritorio sin alargar el primer bloque móvil.
- `LocalServiceLinks`: lista visual de necesidades enlazadas a servicios, con iconos y separadores; evita copiar la cuadrícula de una página de servicio.
- `NeighborhoodCoverage`: lista de barrios y aclaración de nombres populares mediante un `dl`, con fuentes verificables. Su contrato recibe los nombres y URLs, sin construir contenido geográfico automáticamente.

Los patrones de listas, jerarquía y separadores se apoyan en `CoverageGroup`, `BenefitItem` y en `BlogTOC` de `paginasamedida`. Se adapta su lenguaje visual al sistema azul existente, sin trasladar fotografías, estilos morados o una composición completa de la referencia.

## Patrones para futuros distritos

Son reutilizables el hero local, la presentación de necesidades con enlaces a servicios, el bloque de cobertura documentada, los pasos de contacto, FAQ, CTA y la separación estructurada entre proveedor y área atendida.

Son específicos de Centro la selección y relación de sus seis barrios, los nombres habituales Lavapiés/Chueca/Malasaña, los seis distritos colindantes y las fuentes que justifican estos datos. La composición combina cobertura local, servicios por tipo de inmueble y contacto. Los futuros distritos deberán justificar su propia información local y podrán cambiar el orden, selección y número de bloques.

No se incorpora un generador de páginas ni se migra otro distrito.

## Segunda revisión de contenido · 26/09/2026

Se conserva la composición y se sustituye el enfoque administrativo del bloque de inmuebles por el alcance real de los trabajos. Referencias del legacy que respaldan los elementos incluidos:

- Puertas, cerraduras y bombillos para viviendas y negocios: `servicios/apertura_de_puerta.html:124–130` e `index.html:330–334`.
- Instalación de cerrojos: `blog/mejores-cerrojos.html:462` e `index.html:438–442`.
- Portales, puertas comunitarias, garajes y trasteros: `index.html:384–390`, `index.html:628` y `servicios/amaestramiento_de_bombillos.html:137–140`.
- Organización de llaves para despachos y zonas de oficinas: `servicios/amaestramiento_de_bombillos.html:143–147`.

Se omiten blindadas/acorazadas, perfil europeo, barras antipánico, tiradores, pulsadores, persianas y baños: no se ha encontrado una oferta comercial específica que los respalde. Las menciones editoriales a catálogos de fabricantes no se han convertido en servicios propios.

Las seis FAQ se simplifican manteniendo cobertura, horario, urgencias, contacto, comunidades y presupuesto. La respuesta sobre Lavapiés, Chueca y Malasaña confirma la atención de forma directa, sin explicar divisiones administrativas. El bloque de distritos cercanos conserva sus seis enlaces y elimina el PDF visible.

## Refinamiento final

Se eliminan los tres enlaces «Fuente municipal», manteniendo la referencia general. Los textos de inmuebles se concretan con aperturas, pérdidas de llaves, cierres atascados, cerrojos, cerraduras comunitarias y amaestramiento de accesos comunes o interiores de oficinas. Se mantienen las exclusiones por falta de respaldo comercial señaladas arriba. El consejo ante bloqueos se reduce a un callout de un párrafo y el título de distritos pasa a «También trabajamos en distritos cercanos a Centro». Se conservan la estructura, el H1, los metadatos, el canonical y los enlaces internos.

## Validación

- `npm run build` completado: 0 errores, 0 warnings y 0 hints; ocho páginas estáticas, con Centro como único distrito generado.
- Revisión visual a 1440 px en escritorio y 390/320 px en móvil, sin desbordamientos horizontales. Ajustado el estilo de los enlaces de servicios para evitar subrayar descripciones completas.
- Acordeón nativo comprobado mediante clic y teclado. Navegación por anclas verificada.
- Auditoría inicial de rutas y anclas internas contra las páginas Astro generadas o los archivos legacy correspondientes. Tras retirar el PDF hay 71 destinos distintos; se han vuelto a comprobar las anclas, los seis distritos cercanos y el destino de administradores. Los distritos pendientes siguen enlazando a producción.
- Un único H1, IDs sin duplicados, canonical histórico y datos originales del proveedor conservados. JSON-LD válido y sin nuevos establecimientos ficticios.
- Sin avisos ni errores registrados por el navegador durante la comprobación final.
- Segunda revisión: build con 0 errores y 0 warnings; contenido comprobado visualmente en escritorio (1740 px) y móvil (390 px), sin desbordamiento horizontal. Hero, servicios, cobertura, CTA y componentes compartidos conservados.
- Refinamiento final: build con 0 errores, 0 warnings y 0 hints; revisión visual en escritorio y móvil, con el callout integrado y sin desbordamientos. Se mantienen ocho secciones, un H1 e IDs únicos. Quedan 68 destinos distintos tras retirar las tres fuentes específicas; enlaces internos y metadatos conservados. `NeighborhoodCoverage` solo se utiliza en Centro, por lo que el ajuste no afecta a otras páginas.
