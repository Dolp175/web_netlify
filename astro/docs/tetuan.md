# Tetuán: migración y revisión

## Alcance y procedencia

Se migra únicamente `zonas/tetuan.html` a `/zonas/tetuan`. Centro y Moncloa se utilizan como referencias de calidad visual y editorial, sin copiar su composición. No se modifican páginas existentes, componentes compartidos, legacy ni `paginasamedida`.

El usuario confirma que el cerrajero trabaja desde el propio distrito y solicita transmitir proximidad y conocimiento habitual de la zona. Esa es la fuente de la nueva sección «Estamos en Tetuán». No se presenta como tienda o establecimiento visitable, ni se indican tiempos de llegada.

## Auditoría completa del legacy

- Title: `Cerrajero Tetuán`.
- Meta description: `Tu Cerrajero Local en Tetuán.`
- Canonical y URL histórica: `https://tucerrajerolocal.com/zonas/tetuan`.
- Meta title: `Cerrajero en Tetuán| Tu Cerrajero Local`.
- Keywords: `cerrajero Tetuán, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,`.
- Autor: `Tu Cerrajero Local`.
- Se conservan literalmente estos metadatos. Se añaden etiquetas Open Graph que reutilizan title, description y canonical.
- H1 anterior: `Tu Cerrajero Local en Tetuán`. H1 actual solicitado: `Cerrajero en Tetuán`.
- H2 del contenido: `Servicios en Todos los Barrios de Tetuán` y `El Mejor Cerrajero de Tetuán`. El encabezado de teléfono del header no se convierte en una sección editorial.
- H3: servicios en Bellas Vistas, Cuatro Caminos, Castillejos, Almenara, Valdeacederas y Berruguete, más `Contacta con Nosotros`.
- Contenido útil: apertura, cambio de cerraduras, instalación de cerraduras de alta seguridad, averías y atención a viviendas, negocios y comunidades. Se desarrolla la reparación incluida en los términos SEO, junto con los servicios de amaestramiento y cerraduras inteligentes ya documentados en el proyecto.
- Enlaces y CTAs: inicio, contacto/presupuesto, teléfono, WhatsApp y política de cookies. Se mantienen sus destinos públicos mediante rutas internas, datos comerciales y componentes comunes; se añaden enlaces a los servicios actuales, administradores y distritos vecinos.
- Datos comerciales: teléfono 611 754 389, correo del negocio, atención todos los días de 7:00 a 24:00 y presupuesto sin compromiso.
- No había preguntas frecuentes ni precios concretos. Las FAQ nuevas tratan mejoras antes de una avería, puertas comunitarias y particulares, y consulta de trabajos planificados, a partir de información ya respaldada por el proyecto.
- No se trasladan la fotografía decorativa, Bootstrap, Font Awesome, jQuery, Popper ni el script de cookies.

## JSON-LD y dirección

El legacy contiene un `ProfessionalService` con nombre, imagen, teléfono, correo, horario, URL y dirección. Se conserva el proveedor compartido y todos los datos comerciales aplicables. Para esta página se sobrescribe su dirección con ciudad y país exclusivamente.

Por indicación expresa del usuario, **no se publican calle, número ni código postal en el HTML ni en JSON-LD**. No se altera el proveedor de otras páginas. Se añaden `Service`, `AdministrativeArea`, `WebPage` y `BreadcrumbList`, conforme a la arquitectura existente. La cobertura incluye los seis barrios y no implica un local abierto al público.

## Cobertura verificada

Fuentes municipales consultadas el 29 de septiembre de 2026:

| Código | Barrio |
| --- | --- |
| 061 | Bellas Vistas |
| 062 | Cuatro Caminos |
| 063 | Castillejos |
| 064 | Almenara |
| 065 | Valdeacederas |
| 066 | Berruguete |

Los seis barrios coinciden exactamente con el legacy. Los distritos colindantes son Fuencarral-El Pardo, Chamartín, Chamberí y Moncloa-Aravaca; se enlazan sus rutas ya existentes. No se añaden nombres populares ni referencias geográficas para rellenar.

Fuentes internas de comprobación, sin enlaces externos visibles en la landing:

- [Mapas municipales de distritos y barrios](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Estadistica/Distritos-en-cifras/Mapas-de-Distritos-y-Barrios/?vgnextchannel=27002d05cb71b310VgnVCM1000000b205a0aRCRD&vgnextfmt=default&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD).
- [Observatorio de la Ciudad: Tetuán](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Observatorio-de-la-Ciudad/Tetuan/?vgnextchannel=ec38d941c9b25710VgnVCM2000001f4a900aRCRD&vgnextfmt=default&vgnextoid=a547fd36c1714610VgnVCM1000001d4a900aRCRD).
- [UDC Tetuán, programa municipal 2025–2026](https://www.madrid.es/portales/munimadrid/es/Inicio/El-Ayuntamiento/Ciudad-Lineal/Unidades-Distritales-de-Colaboracion/?idCapitulo=12686324&vgnextchannel=38f0ca5d5fb96010VgnVCM100000dc0ca8c0RCRD&vgnextfmt=default&vgnextoid=6c0e8a5001ce4810VgnVCM1000001d4a900aRCRD). El marco de la URL menciona Ciudad Lineal; el capítulo consultado es expresamente UDC Tetuán.
- [Memoria municipal AZCA, apartado 5.1](https://www.madrid.es/UnidadesDescentralizadas/Sostenibilidad/Ruido/ZonProtec/ZPAE/ZPAEAzca/MemoriaZPAEn14.pdf), corroboración de los cuatro distritos colindantes.

## Decisiones editoriales y visuales

Se descartan el superlativo «El Mejor Cerrajero», los precios implícitamente «asequibles», las promesas absolutas de seguridad y disponibilidad, así como los párrafos sobre diversidad, equilibrio residencial/comercial, tradición, modernidad y riqueza cultural. No aportan información útil para contratar el servicio.

La presencia real en Tetuán se destaca en un bloque sencillo de fondo azul claro y acento lateral, junto a `NeighborhoodCoverage`. Se adapta el patrón de acento de `ServiceAdvice` y la composición de `BenefitsSection`, sin crear un componente complejo ni modificar los existentes. En móvil el bloque precede a la lista de barrios. El hero solo incorpora una segunda mención breve.

Se reutilizan `ServiceLayout`, `LocalHero`, `LocalServiceLinks`, `ServiceContentSection`, `PropertyServiceList`, `NeighborhoodCoverage`, `FaqSection`, `FinalCta` e `Icon`. Los distritos próximos se muestran en una lista compacta con un único título e introducción. No se añade un proceso repetido ni una FAQ adicional para volver a explicar la base local.

La revisión editorial simplifica la explicación del amaestramiento y concreta el título y la introducción sobre portales, locales y oficinas. Se evitan diagnósticos automáticos, compatibilidad universal y promesas de seguridad.

## Validación

- `npm run build`: 99 archivos comprobados, 24 páginas estáticas; 0 errores, 0 warnings y 0 hints.
- Un único H1, 15 IDs únicos, seis metadatos coincidentes con legacy y JSON-LD válido sin dirección exacta.
- 96 enlaces internos, 64 destinos distintos y siete enlaces con fragmento: resuelven en Astro o legacy. Contacto, blog y páginas pendientes conservan su ruta histórica.
- Sin URLs de localhost, referencias externas visibles ni scripts externos en el HTML final.
- Revisión visual a 1440 y 390 px; comprobación adicional a 320 px, sin scroll horizontal.
- Las cuatro anclas del índice funcionan. FAQ probada con teclado, con expansión exclusiva de la pregunta seleccionada.
- Navegación real comprobada a cambio de cerradura, servicio para administradores y Chamberí, con regreso a Tetuán.
- Comparación editorial con Centro y Moncloa: ninguna coincidencia de 20 palabras o más en el contenido principal, excluyendo elementos corporativos.

No se despliega a producción.
