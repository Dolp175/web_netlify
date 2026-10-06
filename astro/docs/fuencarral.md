# Fuencarral-El Pardo: auditoría y migración

## Revisión previa

Se lee íntegramente `zonas/fuencarral.html`, se aplica `astro/AGENTS.md` y se revisan los siete distritos migrados y los componentes locales, de servicios, FAQ, navegación y contacto. No se modifica legacy, `paginasamedida`, producción ni las páginas aprobadas.

| Campo | Valor literal conservado |
| --- | --- |
| URL | `/zonas/fuencarral` |
| Title | `Cerrajero Fuencarral` |
| Description | `Tu Cerrajero Local en Fuencarral.` |
| Canonical | `https://tucerrajerolocal.com/zonas/fuencarral` |
| Meta title auxiliar | `Cerrajero en Fuencarral\| Tu Cerrajero Local` |
| Autor | `Tu Cerrajero Local` |
| Keywords | `cerrajero Fuencarral, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |

El H1 «Tu Cerrajero Local en Fuencarral» pasa al H1 solicitado «Cerrajero en Fuencarral-El Pardo». Se conserva «Fuencarral» como denominación de búsqueda en title, metadata e introducción, sin repetirla delante de cada barrio.

Los H2 originales eran «Servicios en Todos los Barrios de Fuencarral» y «Confía en el Servicio de Cerrajería de Fuencarral». El teléfono también tenía un H2 en el header. Los H3 enumeraban El Pardo, Fuentelarreina, Peñagrande, Pilar, La Paz, Valverde, Mirasierra y El Goloso, más «Estamos a tu disposición». Se conservan los ocho barrios como H3 y la intención de cobertura completa; los encabezados genéricos se sustituyen por cobertura y tipos de acceso concretos.

Contenido útil preservado: apertura de puertas, cambio de cerraduras, instalaciones para mejorar la seguridad, atención a hogares y negocios y a comunidades citadas en La Paz. La reparación ya estaba en keywords y en la oferta del proyecto. Se mantienen todos los nombres locales del legacy y el enlace editorial a `/presupuesto/contacto`, teléfono 611 754 389, WhatsApp y horario diario 7:00–24:00.

Se eliminan las garantías absolutas de seguridad, las alusiones genéricas a encanto, tradición, diversidad o espíritu comunitario y la afirmación no acreditada «Somos parte de la comunidad de Fuencarral». No había FAQ, tarifas, plazos concretos ni oficinas locales que conservar.

El `ProfessionalService` se mantiene dentro del grafo mediante `centroProvider`, con los mismos nombre, logo, teléfono, email, URL raíz, horario semanal y dirección Juan Pantoja 21, Madrid 28039, ES. No se presenta esa dirección como sede en el distrito. Se enlazan `Service`, `AdministrativeArea`, `WebPage` y `BreadcrumbList`, sin inventar propiedades comerciales.

La navegación y footer legacy se cargaban mediante jQuery. La página incluía Bootstrap, Popper, Font Awesome, script de cookies e imágenes decorativas; no se trasladan. No hay nuevas dependencias ni tracking.

## Cobertura verificada

Las fuentes se guardan aquí, sin enlaces documentales externos en la landing:

- [Relación municipal de mapas de distritos y barrios, actualización 28/06/2025](https://www.madrid.es/portales/munimadrid/es/?vgnextchannel=b77f8edaa0e1a210VgnVCM1000000b205a0aRCRD&vgnextoid=240d64c49579f410VgnVCM1000000b205a0aRCRD): los ocho barrios coinciden con el legacy. Se muestra «Pilar (Barrio del Pilar)» para reconocer la denominación habitual; el dato administrativo conserva «Pilar».
- [Publicación municipal sobre bibliotecas en Las Tablas y Montecarmelo](https://patrimonioypaisaje.madrid.es/portales/monumenta/es/En-portada/Concurso-de-proyectos-para-tres-nuevas-bibliotecas/?vgnextchannel=e89c3cb702aa4510VgnVCM1000008a4a900aRCRD&vgnextfmt=default&vgnextoid=50fc97d1e6839610VgnVCM1000001d4a900aRCRD): respalda ambas zonas dentro de Fuencarral-El Pardo. Se mencionan por su utilidad para reconocer la cobertura, aparte de los barrios; no se cuentan como barrios administrativos adicionales.
- [Estudio municipal de Tres Olivos](https://www.madrid.es/UnidadesDescentralizadas/UDCMovilidadTransportes/MOVILIDAD/DGGVC/Transparencia/Aparcamientos/Estudiosdemanda/Estudio_demanda_TresOlivos_Fuencarral_ElPardo.pdf): sitúa Las Tablas en Valverde. No es necesario trasladar esa explicación administrativa a la landing. Montecarmelo se presenta como zona del distrito sin limitarlo a un único barrio.
- [Listado municipal de distritos colindantes, página 2](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Moncloa-Aravaca, Tetuán, Chamartín y Hortaleza. Sus rutas históricas se mantienen, incluida `/zonas/moncloa`. Se utiliza «distritos cercanos» sin presentar el bloque como un inventario geográfico exhaustivo.

Un documento de ruido de 2006 mencionaba además un límite con Ciudad Lineal, pero los listados municipales actuales no lo incluyen. No se convierte esa discrepancia en contenido comercial ni se modifica ninguna página anterior.

## Composición propia

La cobertura tiene el primer bloque: lista de ocho barrios, nota comercial breve sobre Las Tablas y Montecarmelo y navegación a distritos próximos. No se añaden descripciones turísticas ni supuestas diferencias de cerraduras entre barrios.

Después se reúnen los servicios por acceso: puertas de vivienda, portales/garajes/trasteros y locales/oficinas. Cada fila relaciona una necesidad con sus páginas de servicio, en vez de repetir un catálogo de cinco tarjetas. Las cinco rutas de servicios aparecen sin cambios.

Las ampliaciones sobre bombillos, cerrojos, averías, llaves comunitarias, despachos y acceso inteligente se apoyan en la oferta de servicios ya publicada en el proyecto. Las funciones digitales se condicionan al modelo y a la compatibilidad, y el amaestramiento a la comprobación de bombillos. No se prometen mejoras absolutas, plazos ni precios.

Las dos FAQ responden a la cobertura de El Pardo y a la coordinación de varias fincas. Esta última enlaza al servicio aprobado para administradores y utiliza su forma de trabajo existente. No se añade un proceso de tres pasos ni bloques reiterados de fotos por WhatsApp, reparación frente a sustitución o presupuesto. Los datos de contacto y el presupuesto previo siguen visibles en el hero común.

Comparación con los otros distritos: se conserva la familia visual, pero no las secuencias largas de proceso/perfiles de Centro y Arganzuela; tampoco los pasos de Barajas o Carabanchel, ni la división entre reparación e instalación de Chamartín, los refuerzos de Chamberí o las cinco tarjetas y FAQ de oficinas de Ciudad Lineal. Se prioriza la cobertura territorial y se compactan los servicios por tipo de acceso, sin atribuir particularidades comerciales a barrios concretos.

Reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `CoverageGroup`, `FaqSection`, `FinalCta` e `Icon`. Se añade `PropertyServiceList`, un componente de filas con varios enlaces por grupo, basado en los separadores de `ServiceAssessment` y enlaces de `LocalServiceLinks`. Estos dos componentes no admitían directamente ese agrupamiento sin cambiar su contrato. El componente nuevo no impone una plantilla de página.

## Validación final

- `npm run build`: 81 archivos comprobados; 0 errores, 0 advertencias y 0 sugerencias. Se generan 15 páginas estáticas, incluida `/zonas/fuencarral`.
- Title, description y canonical coinciden literalmente con el legacy; se verifican todos los campos originales del proveedor JSON-LD. H1 único «Cerrajero en Fuencarral-El Pardo» y 13 identificadores sin duplicados.
- Comprobados 65 destinos únicos de enlace y sus anclas: 15 rutas Astro y 43 rutas legacy existentes. Las rutas todavía no migradas se conservan, pero no se generan en esta tarea. No se detectan rutas inventadas ni anclas inexistentes. La única navegación externa es WhatsApp; no hay URLs de localhost en el HTML final.
- Revisión visual en escritorio de 1440 px y móvil de 390 px, con comprobación adicional a 320 px: sin desbordamiento horizontal. Se comprueban las tres anclas del índice, la apertura del FAQ con teclado y la navegación efectiva hacia cambio de cerraduras, administradores de fincas y Chamartín.
- Comparación de párrafos editoriales con los siete distritos migrados: no se detectan copias literales ni pares con similitud superior al 82 % entre párrafos de más de 95 caracteres. Se revisan también los títulos, FAQ y orden de secciones, manteniendo las coincidencias necesarias de la oferta y los componentes comunes.
- Comparación con el estado previo: ningún archivo existente modificado; solo los cuatro archivos nuevos de esta tarea. El contenido y los enlaces de las otras 14 páginas generadas permanecen iguales. `git diff --check` sin incidencias.
