# Barajas: auditoría y decisiones de migración

## Legacy revisado antes de implementar

Origen: `zonas/barajas.html`, navegación cargada desde `navbar.html` y pie desde `footer.html`. La URL pública histórica es `/zonas/barajas`, sin extensión ni barra final.

| Campo | Valor histórico conservado literalmente |
| --- | --- |
| title | Cerrajero Barajas |
| meta description | Tu Cerrajero Local en Barajas. |
| canonical | https://tucerrajerolocal.com/zonas/barajas |
| meta title auxiliar | Cerrajero en Barajas\| Tu Cerrajero Local |
| autor | Tu Cerrajero Local |
| keywords | cerrajero Barajas, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero, |

Encabezados originales:

- H1: «Tu Cerrajero Local en Barajas».
- H2: «Servicio de Cerrajería en todos los Barrios de Barajas» y «Nuestro Compromiso con Barajas». El teléfono del header también era un H2 ajeno al contenido editorial.
- H3: «Cerrajero en Casco Histórico de Barajas», «Cerrajero en Corralejos», «Cerrajero en Timón», «Cerrajero en Aeropuerto» y «¿Buscas un cerrajero de confianza en Barajas?».

Contenido útil: servicio en todo Barajas para hogares y negocios; los cuatro barrios enumerados; atención a emergencias, instalación de nuevas cerraduras, mantenimiento de las existentes, consultas y presupuesto sin compromiso. No había preguntas frecuentes ni información sobre intervenciones, calles, una sede en Barajas o tiempos de llegada.

El H1 pasa a «Cerrajero en Barajas» y la marca permanece en la primera frase del hero. Se conserva la intención del H2 de cobertura y todos los topónimos; los H3 repetitivos se convierten en nombres de barrios dentro de una lista de cobertura. El H2 «Nuestro compromiso» se sustituye por información concreta de servicios, accesos y consulta previa. No se conserva el relleno («amado y tradicional», «vibrante», «enérgico y creciente»), los superlativos («calidad superior», «tu mejor opción»), ni la garantía genérica de seguridad; no aportaban información verificable sobre el servicio.

### Enlaces, contacto y marcado

El contenido enlazaba a `../presupuesto/contacto`, preservado como `/presupuesto/contacto`. Se mantienen teléfono 611 754 389, WhatsApp `https://wa.me/34611754389`, horario diario 7:00–24:00 y presupuesto sin compromiso. La navegación original enlazaba los cinco servicios, 21 distritos, municipios, blog y contacto. Los servicios ahora también tienen enlaces editoriales propios; el layout conserva navegación, correo y enlaces legales. El pie legacy incluía un formulario FormSubmit: no se copia ni se crea un formulario nuevo en esta landing.

El JSON-LD original era `ProfessionalService`, con nombre, imagen/logo remoto, teléfono, email, horario de lunes a domingo (07:00–24:00), URL raíz y dirección Juan Pantoja 21, Madrid 28039, ES. Se conservan sus datos dentro de un grafo con `AdministrativeArea`, `Service`, `WebPage` y `BreadcrumbList`, siguiendo Centro. La dirección pertenece al proveedor original: no se presenta como establecimiento en Barajas. No se inventan coordenadas, reseñas, precios o tiempos de atención.

El legacy usaba Bootstrap, Font Awesome, jQuery, Popper, imágenes decorativas y banner/script de cookies. No se trasladan a Astro ni se añaden dependencias.

## Geografía verificada el 27-09-2026

- [Ayuntamiento de Madrid: Barajas y sus barrios](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Barajas/Barajas/?vgnextchannel=4952ca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=4ada8361bc3c4810VgnVCM2000001f4a900aRCRD): Alameda de Osuna, Aeropuerto, Casco Histórico de Barajas, Timón y Corralejos. Se añade Alameda de Osuna, ausente de la enumeración legacy pese a anunciar cobertura de todo el distrito.
- [Ayuntamiento: distritos colindantes, página 1](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Barajas colinda con Hortaleza y San Blas (denominación actual San Blas-Canillejas en el mismo documento). Enlaces `/zonas/hortaleza` y `/zonas/san_blas`, comprobados contra sus archivos legacy. La fuente de colindancia se conserva solo en la documentación; no se enlaza visiblemente en la sección.

«Aeropuerto» se utiliza exclusivamente como nombre del barrio ya citado en el legacy; no se ofrecen servicios especiales en terminales ni se afirma presencia en instalaciones aeroportuarias. No se añaden nombres populares sin necesidad ni contenido turístico.

## Contenido nuevo y evidencia de servicio

- Se desarrolla la instalación y el mantenimiento existentes en casos concretos: puerta cerrada, giro difícil, cerrojo atascado, desgaste y renovación de llaves. Las páginas legacy de apertura, reparación y cambio respaldan estos casos; no se promete que toda avería pueda repararse.
- Cerraduras y bombillos de viviendas, comunidades, portales, accesos a garajes y trasteros, locales y oficinas: respaldados por `index.html` y `servicios/amaestramiento_de_bombillos.html`. Cerrojos adicionales: contenido de la home y FAQ existente.
- Se enlazan amaestramiento y cerraduras inteligentes, ya incluidos en la navegación y oferta general, sin afirmar compatibilidad universal ni funciones de modelos concretos.
- Proceso de tres pasos: consulta con dirección/foto, valoración, presupuesto previo y ejecución si se acepta. Orientación sin desmontajes ni instrucciones técnicas.
- Tres FAQ sustentadas por cobertura y servicios existentes: Alameda de Osuna, una cerradura que aún abre pero falla y asesoramiento antes de instalar. El horario y la coordinación de comunidades ya quedan explicados fuera de FAQ. No se inventan condiciones comerciales.

## Composición y arquitectura

La cobertura aparece inmediatamente después del hero, conservando la prioridad temática del legacy, y agrupa también los enlaces a los dos distritos vecinos. Siguen trabajos, consulta en tres pasos breves, FAQ y CTA. Los detalles útiles de viviendas, comunidades y negocios se integran en los servicios en vez de repetirlos como sección independiente. El orden, preguntas y textos son propios de Barajas, no sustituciones del nombre de Centro.

Reutilizados: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `LocalServiceLinks`, `ServiceSteps`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. Las referencias de `paginasamedida` revisadas fueron `FeatureCard`, `BlogSteps` y `BlogCallout`; se usan mediante los componentes ya adaptados, sin copiar sus colores, efectos o dependencias.

Nuevos archivos: datos y grafo SEO en `src/data/barajas.ts`, composición independiente en `src/pages/zonas/barajas.astro` y esta auditoría. Sin generador masivo, sin nuevos componentes globales y sin cambios a legacy ni a `paginasamedida`.

## Validación final de la tanda

- `npm run build` ejecutado después de la revisión final: **0 errores, 0 warnings y 0 hints**, con 11 páginas estáticas generadas.
- Comparación del HTML generado con el legacy: title, meta description y canonical idénticos; datos originales del proveedor conservados en JSON-LD. Un único H1, IDs sin duplicados y JSON válido.
- Enlaces editoriales y anclas comprobados: cada destino existe en Astro o tiene su archivo legacy. Los distritos vecinos aún no migrados y `/presupuesto/contacto` conservan rutas internas previstas; esas páginas no se generan todavía en el preview independiente de Astro.
- Inspección visual en escritorio (1440 px) y móvil (390 px); comprobación adicional a 320 px sin scroll horizontal en las tres páginas. Apertura de FAQ verificada, incluido uso del teclado.
- Comprobación de regresión: el texto principal de la home, Centro y las seis páginas de servicios anteriores permanece idéntico. La cobertura de Centro mantiene su columna de nombres populares.
- Sin cambios al legacy, a `paginasamedida` ni a dependencias; no se crean otros distritos. Navegación compartida actualizada para enlazar las tres nuevas rutas Astro.


## Revisión editorial conjunta del 28/09/2026

El énfasis en emergencia, instalación y mantenimiento procede del cierre del legacy. Se compactan perfiles y cobertura sin perder barrios ni enlaces; las anclas `#accesos-barajas` y `#cerca-de-barajas` continúan funcionando en sus nuevas posiciones. Se retira el callout de no forzar la llave (el consejo queda únicamente dentro de la FAQ pertinente) y las FAQ de fin de semana y portal, ya cubiertas por el horario y el enlace B2B. No se añaden características aeroportuarias ni supuestos usos locales.


Validación de esta revisión: `npm run build` completado con 0 errores, 0 warnings y 0 hints. H1 único; title, description y canonical idénticos al legacy; datos del proveedor y JSON-LD válidos. Todos los destinos editoriales previos permanecen y las anclas actuales resuelven. Revisión visual en escritorio y móvil, con comprobación a 320 px sin desbordamiento horizontal. La home, Centro, servicios y componentes compartidos no han cambiado. Solo se modifican estas tres páginas y sus datos, la documentación y la regla editorial de `AGENTS.md`.


## Cierre editorial y validación final

Se han comparado de nuevo las tres páginas con sus legacy completos y las reglas actuales de `AGENTS.md`. La información útil original continúa presente: servicios, barrios, necesidades comerciales, horario y formas de contacto. No se recuperan promesas de llegada, superlativos ni relleno turístico.

Las fuentes municipales quedan en los datos y en esta auditoría, sin enlaces visibles de referencia. `NeighborhoodCoverage` permite omitir la fuente; Centro mantiene su comportamiento anterior. La opción `internalNavigation` del layout normaliza la navegación de cabecera y pie usando el origen de `Astro.site`, y solo se activa en estos tres distritos. No altera canonical, schema ni los enlaces legítimos de teléfono y WhatsApp.

Validación final: `npm run build` genera 11 páginas con **0 errores, 0 warnings y 0 hints**. Se comparan metadatos y JSON-LD con la versión anterior y los datos históricos; no hay cambios. H1 único, IDs sin duplicados, rutas y anclas comprobadas. Todos los enlaces internos, incluidos menú y footer, tienen destino Astro o archivo legacy. Los destinos aún no migrados siguen dependiendo del legacy y no se generan en el preview independiente de Astro; esta revisión no amplía la migración.

Revisión visual a 1440 y 390 px y comprobación adicional a 320 px sin scroll horizontal. Probados acordeón con teclado y navegación real a un servicio Astro. La comparación del contenido y enlaces generados confirma que la home, Centro y las seis páginas de servicio conservan sus resultados anteriores.

Se precisan los títulos de cerraduras inteligentes y el texto de reparación, sin dar por seguro que un mecanismo se pueda recuperar. La consulta previa a una instalación habla de necesidades concretas y deja de repetir foto y presupuesto. Permanecen los cinco barrios, los dos vecinos, instalación y mantenimiento como enfoque, las tres FAQ y la composición compacta aprobada.
