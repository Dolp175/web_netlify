# Arganzuela: auditoría y migración local

Revisión del 27 de septiembre de 2026. Fuente principal leída íntegramente: `../../zonas/arganzuela.html`. El HTML legacy, las páginas Astro ya aprobadas y `paginasamedida` no se modifican.

## SEO conservado y ajuste del H1

| Elemento | Resultado Astro |
| --- | --- |
| Ruta pública | `/zonas/arganzuela`, sin extensión ni barra final |
| Title | `Cerrajero Arganzuela` |
| Meta description | `Tu Cerrajero Local en Arganzuela.` |
| Canonical | `https://tucerrajerolocal.com/zonas/arganzuela` |
| H1 | `Cerrajero en Arganzuela` (ajuste solicitado el 28/09/2026) |
| Meta title | `Cerrajero en Arganzuela\| Tu Cerrajero Local` |
| Autor | `Tu Cerrajero Local` |
| Keywords | `cerrajero Arganzuela, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |

No se aprovecha esta migración para ampliar ni reformular title o description: se prima continuidad en una página con posicionamiento previo. El H1 se ajusta a «Cerrajero en Arganzuela»; la marca sigue en la primera frase del hero. Se añaden Open Graph y relaciones semánticas JSON-LD siguiendo Centro.

## Inventario completo de encabezados legacy

- H1: Tu Cerrajero Local en Arganzuela.
- H2 del header: 611 754 389 (se conserva el teléfono como contacto, no como encabezado editorial).
- H2: Servicios en Todos los Barrios de Arganzuela (se conserva, ajustando únicamente mayúsculas).
- H3: Cerrajero en Imperial, Cerrajero en Acacias, Cerrajero en Chopera, Cerrajero en Legazpi, Cerrajero en Delicias, Cerrajero en Atocha y Cerrajero en Palos de Moguer.
- H2: El Mejor Cerrajero de Arganzuela.
- H3: Contacta con Nosotros.
- El footer cargado por jQuery añade «Contacto» y «Envía un mensaje».

Los siete barrios siguen presentes y visibles con jerarquía H3 en una lista de cobertura. Los nombres de barrio se mantienen sin repetir «cerrajero en» siete veces. Palos de Moguer no se elimina: sigue en introducción, FAQ y `alternateName` del barrio en JSON-LD, acompañado de su nombre oficial actual, Palos de la Frontera.

«El Mejor Cerrajero» pasa a encabezados de servicios e inmuebles concretos. El superlativo no aporta información comprobable y no se transmite como afirmación. La invitación a contactar se concreta en «Reparaciones de emergencia e instalaciones programadas».

## Contenido textual y decisiones

El inicio legacy presenta al negocio, el servicio en Arganzuela, apertura de puertas, cambio y reparación de cerraduras, instalación de cerraduras inteligentes, horario diario de 7 a 24 y una llegada de 20 minutos. El cierre distingue reparación de emergencia e instalación programada y ofrece contacto para hogar o negocio. Se conservan todas esas necesidades, servicios, usuarios y horario; el nuevo hero mantiene muy de cerca la enumeración inicial y la distinción emergencia/programado.

Los párrafos locales asignaban atención a hogares y negocios en Imperial; comunidades en Acacias; propiedades residenciales y comerciales en Chopera; mantenimiento de cerraduras en Legazpi; servicio para inmuebles en Delicias; hogares, negocios y comunidades en Atocha; y protección de propiedades en Palos de Moguer. Todo ese alcance se conserva en la cobertura y en los tres bloques de accesos. Se sustituye el relleno por operaciones concretas ya descritas en los servicios del proyecto.

Se retiran únicamente:

- La promesa de respuesta en 20 minutos: no se convierte en compromiso de llegada en la nueva web.
- «Líderes», «El Mejor», garantías genéricas de servicio excepcional, precios justos o asequibles sin datos concretos y afirmaciones absolutas sobre proteger o mantener seguras todas las propiedades.
- Historia, proximidad al Manzanares, cultura, arquitectura, Matadero, popularidad de la estación, ambiente y demás descripciones turísticas que no ayudan a resolver una incidencia. No se trasladan Matadero/Manzanares como supuesta zona de trabajos realizados.

No se inventan porcentajes, precios, marcas, taller en el distrito, piezas siempre disponibles ni condiciones nuevas. Las referencias a cerrojos, bombillos, garajes, trasteros y oficinas se apoyan en el contenido ya existente del proyecto; no se añaden barras antipánico, automatismos, persianas o cerrajería de automóvil.

## Enlaces, conversión y funcionalidades originales

En el HTML principal había enlaces a `../index`, dos a `../presupuesto/contacto`, teléfono `tel:611754389`, WhatsApp `https://wa.me/34611754389` y `../legal/politica_cookies`. Se conserva contacto/presupuesto mediante `/presupuesto/contacto`, teléfono normalizado a `tel:+34611754389`, WhatsApp y la navegación compartida a inicio/legal.

`navbar.html`, leído como parte del análisis, enlazaba los cinco servicios, los 21 distritos, los municipios, contacto y blog. `footer.html` incluía teléfono, email, WhatsApp, tres enlaces legales, un enlace externo a `cerrajerochamberi.com` y un formulario FormSubmit (nombre/email/mensaje, destino `info@tucerrajerolocal.com`, retorno `/gracias`). La landing utiliza el header/footer actuales de Astro: no duplica ni migra ese formulario o enlace a otra web.

El legacy cargaba logo y una foto de apertura, Bootstrap, FontAwesome, jQuery para navbar/footer, Popper y el script de cookies. No tenía FAQ editorial ni un marcado FAQ. Se reutiliza SVG/CSS y acordeón nativo ya establecido; sin fotos ni dependencias nuevas.

## Datos estructurados

Se conservan todos los valores del `ProfessionalService` original: nombre, imagen de marca `/images/header/logo.png`, teléfono `+34 611 754 389`, email `info@tucerrajerolocal.com`, sitio raíz, todos los días 07:00–24:00 y dirección Juan Pantoja 21, Madrid 28039, ES. Esa dirección sigue siendo la del negocio; **no se atribuye a una sucursal de Arganzuela**.

Como en Centro, se articula un `@graph` con identificador estable del proveedor, `Service`, `AdministrativeArea` con los siete barrios, `WebPage` y `BreadcrumbList`. El servicio declara Arganzuela como área atendida, no como ubicación física. Las preguntas visibles no añaden promesas a través del schema.

## Geografía verificada

1. [Mapas de distritos y barrios, Ayuntamiento de Madrid](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Areas-de-informacion-estadistica/Territorio-y-medio-ambiente/Territorio/Mapas-de-Distritos-y-Barrios/?vgnextchannel=e59b40ebd232a210VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD), actualizado 28/06/2025: Imperial, Acacias, Chopera, Legazpi, Delicias, Palos de la Frontera y Atocha.
2. [BOAM 9239/2842, acuerdo de 27/09/2022](https://sede.madrid.es/portal/site/tramites/menuitem.b4c91589e7f6a5d829da39e5a8a409a0/?vgnextchannel=741d814231ede410VgnVCM1000000b205a0aRCRD&vgnextoid=f5377fbaac7a3810VgnVCM2000001f4a900aRCRD): verifica el cambio de Palos de Moguer a Palos de la Frontera. Algunas fichas municipales antiguas aún usan el nombre previo; se priorizan este acuerdo y el mapa actualizado. No se incorpora la historia del cambio a la landing.
3. [Distritos colindantes, Ayuntamiento de Madrid, página 1](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Centro, Retiro, Puente de Vallecas, Usera, Carabanchel y Latina. Enlaces a sus slugs históricos internos, incluido `/zonas/puente_vallecas`. Sin fuente PDF visible en el bloque comercial.

## Composición propia y reutilización

La cobertura aparece primero, como en el contenido legacy; después se desarrollan los servicios. Se distinguen operaciones para puertas domésticas, portales y accesos de negocio. El contacto distingue una avería que impide abrir o cerrar de una instalación programada, conforme al legacy. En desktop se combina con los seis distritos colindantes. En móvil estos contenidos se apilan.

Se reutilizan `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `LocalServiceLinks`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. Los patrones locales ya incorporan referencias de `BlogTOC` y componentes de `paginasamedida` estudiados en Centro; no hace falta importar otro patrón ni modificar aquella biblioteca.

Los nuevos archivos son la página, sus datos y esta auditoría. No se crea componente visual ni generador de distritos. La adaptación compartida de `NeighborhoodCoverage` permite presentar barrios sin una columna de alias vacía. La página tiene una composición y FAQs propias: cobertura Palos/Atocha y urgencias de fin de semana. La decisión entre reparar y sustituir se explica en el bloque de servicios. La consulta de instalaciones programadas se desarrolla en el bloque de contacto para no repetirla en FAQ.

## Validación final de la tanda

- `npm run build` ejecutado después de la revisión final: **0 errores, 0 warnings y 0 hints**, con 11 páginas estáticas generadas.
- Comparación del HTML generado con el legacy: title, meta description y canonical idénticos; datos originales del proveedor conservados en JSON-LD. Un único H1, IDs sin duplicados y JSON válido.
- Enlaces editoriales y anclas comprobados: cada destino existe en Astro o tiene su archivo legacy. Los distritos vecinos aún no migrados y `/presupuesto/contacto` conservan rutas internas previstas; esas páginas no se generan todavía en el preview independiente de Astro.
- Inspección visual en escritorio (1440 px) y móvil (390 px); comprobación adicional a 320 px sin scroll horizontal en las tres páginas. Apertura de FAQ verificada, incluido uso del teclado.
- Comprobación de regresión: el texto principal de la home, Centro y las seis páginas de servicios anteriores permanece idéntico. La cobertura de Centro mantiene su columna de nombres populares.
- Sin cambios al legacy, a `paginasamedida` ni a dependencias; no se crean otros distritos. Navegación compartida actualizada para enlazar las tres nuevas rutas Astro.


## Revisión editorial conjunta del 28/09/2026

Comparados los tres legacy y las tres páginas Astro antes de editar. Se conserva la enumeración inicial de servicios, los siete barrios y Palos de Moguer, las urgencias e instalaciones programadas. Se cambia únicamente el H1 entre los elementos SEO principales. Se sustituye el proceso genérico por dos situaciones de contacto, se acortan los perfiles y se retiran el consejo repetido de no forzar la llave, el recordatorio intermedio de horario y una FAQ ya explicada en el cuerpo. Los enlaces importantes permanecen, incluido el de amaestramiento trasladado de esa FAQ al bloque de instalación.


Validación de esta revisión: `npm run build` completado con 0 errores, 0 warnings y 0 hints. H1 único; title, description y canonical idénticos al legacy; datos del proveedor y JSON-LD válidos. Todos los destinos editoriales previos permanecen y las anclas actuales resuelven. Revisión visual en escritorio y móvil, con comprobación a 320 px sin desbordamiento horizontal. La home, Centro, servicios y componentes compartidos no han cambiado. Solo se modifican estas tres páginas y sus datos, la documentación y la regla editorial de `AGENTS.md`.


## Cierre editorial y validación final

Se han comparado de nuevo las tres páginas con sus legacy completos y las reglas actuales de `AGENTS.md`. La información útil original continúa presente: servicios, barrios, necesidades comerciales, horario y formas de contacto. No se recuperan promesas de llegada, superlativos ni relleno turístico.

Las fuentes municipales quedan en los datos y en esta auditoría, sin enlaces visibles de referencia. `NeighborhoodCoverage` permite omitir la fuente; Centro mantiene su comportamiento anterior. La opción `internalNavigation` del layout normaliza la navegación de cabecera y pie usando el origen de `Astro.site`, y solo se activa en estos tres distritos. No altera canonical, schema ni los enlaces legítimos de teléfono y WhatsApp.

Validación final: `npm run build` genera 11 páginas con **0 errores, 0 warnings y 0 hints**. Se comparan metadatos y JSON-LD con la versión anterior y los datos históricos; no hay cambios. H1 único, IDs sin duplicados, rutas y anclas comprobadas. Todos los enlaces internos, incluidos menú y footer, tienen destino Astro o archivo legacy. Los destinos aún no migrados siguen dependiendo del legacy y no se generan en el preview independiente de Astro; esta revisión no amplía la migración.

Revisión visual a 1440 y 390 px y comprobación adicional a 320 px sin scroll horizontal. Probados acordeón con teclado y navegación real a un servicio Astro. La comparación del contenido y enlaces generados confirma que la home, Centro y las seis páginas de servicio conservan sus resultados anteriores.

Se simplifica la respuesta de Palos de Moguer/Atocha: el nombre histórico sigue en cobertura, pregunta y schema, sin repetir su explicación administrativa en la respuesta. La FAQ genérica sobre reparar frente a sustituir se elimina porque ya lo explica el servicio de reparación. Las dos preguntas restantes se centran en cobertura y atención urgente. Se retira un recordatorio de presupuesto redundante de la introducción de servicios.
