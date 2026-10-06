# F16 — Cerrajería de área de servicio sin establecimiento abierto al público

Fecha de consulta y resolución: **05/10/2026**. Alcance: exclusivamente datos estructurados, sus pruebas y esta documentación. No se despliega.

## Decisión y fuentes oficiales

Se representa **una Organization real que presta Services a domicilio**, con el ID estable `https://tucerrajerolocal.com/#negocio`. No se representa un establecimiento visitable ni se intenta satisfacer artificialmente los requisitos de LocalBusiness.

| Fuente oficial consultada | Conclusión aplicada |
| --- | --- |
| [ProfessionalService](https://schema.org/ProfessionalService) | Continúa deprecado por la confusión con Service. Se retiran sus 52 apariciones públicas. |
| [Locksmith](https://schema.org/Locksmith), [HomeAndConstructionBusiness](https://schema.org/HomeAndConstructionBusiness), [LocalBusiness](https://schema.org/LocalBusiness) | Locksmith hereda de LocalBusiness, que también es Place. No es una alternativa que evite la semántica de establecimiento físico. Se retira la aparición de administradores. |
| [Organization](https://schema.org/Organization) | Identidad del proveedor: nombre, URL, logo, teléfono, email y descripción. No exige una dirección. |
| [Service](https://schema.org/Service), [provider](https://schema.org/provider), [serviceType](https://schema.org/serviceType) | La actividad se describe como Service; provider referencia la Organization. Cada página conserva el tipo de trabajo y su contexto. |
| [areaServed](https://schema.org/areaServed) | Cobertura del servicio mediante entidades geográficas; no equivale a ubicación del negocio. |
| [hoursAvailable](https://schema.org/hoursAvailable), [OpeningHoursSpecification](https://schema.org/OpeningHoursSpecification) | El horario se asigna a Service. `openingHoursSpecification` corresponde a Place, no a Organization. |
| [Time](https://schema.org/Time), [XML Schema time](https://www.w3.org/TR/xmlschema-2/#time) | Medianoche se expresa como 00:00:00; véase la explicación del intervalo más abajo. |
| [ContactPage](https://schema.org/ContactPage) | La página de contacto sigue siendo ContactPage, referida a la organización, sin inventar un séptimo servicio. |
| [Google: Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) | Recomienda identificar la organización en home o una página dedicada; no establece propiedades obligatorias. Esto no garantiza una presentación en Google. |
| [Google: LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) | Exige nombre y dirección física para esa elegibilidad. No se encontró en la documentación consultada una excepción móvil/service-area que permita sustituir address por areaServed. |
| [Google: galería de datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) | Service no dispone de un resultado enriquecido dedicado documentado. Se conservan los breadcrumbs existentes. |

Esta es una decisión semántica del proyecto basada en los tipos y propiedades oficiales; **no se presenta como una receta de Google específica para cerrajeros móviles**. Las normas de Google Business Profile no sustituyen los requisitos de Search Central. No se ha modificado Google Business Profile.

## Baseline y auditoría previa

Antes de editar se ejecutó `npm run validate`: **156/156 tests, ocho builds negativos correctos, 58 páginas, 0 errores, 0 warnings y 0 hints**. Se conservaron los 75 archivos públicos, todos los JSON-LD y una copia/hash de las fuentes para distinguir esta tarea de los numerosos cambios preexistentes sin confirmar.

Inventario completo: **53 bloques JSON-LD en 53 páginas**: cinco servicios, administradores, 21 distritos, 25 municipios y contacto. Home, índice del blog y tres páginas legales no emitían bloques. ArticleLayout es un productor potencial de BlogPosting para los borradores/fixtures, fuera de la modificación.

Había 52 ProfessionalService y un Locksmith; 48 proveedores usaban el ID global y cinco no tenían ID. Todos repetían una dirección reducida a Madrid/ES y un horario de establecimiento. Además existían 47 Service, 47 WebPage, un ContactPage, 48 BreadcrumbList y 46 entidades de cobertura (21 AdministrativeArea y 25 City).

Los productores son 29 módulos de datos más MunicipalLayout para 24 municipios. Se revisaron todos a través de los datos y del HTML generado; no se validó solo una muestra. El inventario de las rutas está al final de este documento.

## Arquitectura final

- **`business.ts` permanece intacto**: fuente de nombre, ID, URL, teléfono, correo, logo y horario real. No contiene domicilio comercial.
- **`businessSchema.ts`** exporta `businessOrganization`, su alias `businessProvider` y `serviceHours`. No se introduce una factory ni una plantilla editorial.
- **Home** define Organization con el ID preexistente. Las otras 53 páginas repiten esa misma definición para que sus grafos sean autosuficientes. Son 54 representaciones idénticas de **una única entidad**, no 54 organizaciones. Google no obliga a repetirla en todas; aquí se conserva el patrón de grafos completos que ya utilizaba el proyecto.
- **Cinco servicios principales:** el proveedor anónimo anterior se sustituye por un grafo Organization + Service. Se añaden IDs contextuales `canonical#servicio` porque no existían, nombre del servicio, serviceType, descripción obtenida de la metadata existente, URL, referencia al proveedor, City Madrid y horario. No se añaden WebPage ni breadcrumbs nuevos por uniformidad.
- **Administradores:** Locksmith se sustituye por Organization; Service mantiene su ID, descripción, audience, City Madrid, WebPage y BreadcrumbList. Solo recibe el horario.
- **21 distritos y 25 municipios:** mantienen Service, sus IDs y toda su cobertura. No se transforman las localidades en sucursales. Cada Service recibe hoursAvailable; los 24 municipios de MunicipalLayout reciben además su descripción de página ya existente, sin nuevo copy visible.
- **Contacto:** el proveedor pasa a Organization; ContactPage, mainEntity y BreadcrumbList permanecen exactamente iguales. No se modifica formulario, endpoints ni canales.

La Organization publica `logo` usando el recurso corporativo real que ya se utilizaba como `image`; la URL y el asset no cambian. Se añade únicamente una descripción factual del servicio a domicilio para viviendas, comunidades y negocios. No se añaden ofertas, precios, moneda, testimonios, valoraciones, perfiles sameAs ni supuestas certificaciones.

### Identidad y privacidad

El ID global `https://tucerrajerolocal.com/#negocio` es el mismo de F10. Todos los 52 Service.provider contienen exclusivamente esa referencia `@id`. Ningún ID anterior de página, servicio, barrio/distrito/municipio o breadcrumb se modifica.

Se elimina la PostalAddress parcial de **los 53 proveedores anteriores**, sin sustituirla por Calle Cactus ni por otro domicilio. No se emite address, streetAddress, postalCode, geo, coordenadas, hasMap, ubicación comercial, branch ni establecimiento. El domicilio jurídico privado permanece únicamente en el contexto legal preexistente, que no se modifica.

### Cobertura

`areaServed` sigue siendo contextual: **46 referencias a los mismos distritos/municipios y sus 46 entidades completas**, con nombres, alias, `containsPlace` y `containedInPlace` geográficos intactos. La jerarquía de un barrio dentro de Madrid es válida y no sitúa al negocio en ese lugar. La prohibición de containedInPlace se aplica a la identidad comercial, no a estas relaciones geográficas ya aprobadas.

El Service de administradores conserva Madrid; los cinco nuevos Service describen Madrid como ya hacen sus páginas. No se amplía territorialmente la cobertura. No se añade un areaServed global: sería opcional en Organization, pero duplicaría el inventario o sugeriría una cobertura regional más amplia. La cobertura continúa perteneciendo a los servicios locales, sin centralizar barrios ni municipios.

### Horario

Los 52 Service publican:

```json
{
  "hoursAvailable": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "07:00:00",
    "closes": "00:00:00"
  }]
}
```

Schema.org documenta expresamente que un cierre inferior a la apertura se interpreta como el día siguiente. Por tanto, este intervalo representa **07:00 hasta medianoche**, equivalente a 07:00–24:00, no 24/7. XML Schema admite léxicamente 24:00:00 con minutos y segundos cero, pero 00:00:00 es la forma canónica de medianoche. No se afirma que 24:00 sea intrínsecamente inválido: se elige una representación completa y compatible con la regla de cruce de día de Schema.org.

`serviceHours` deriva el horario de la fuente comercial, con segundos y normalización de medianoche. El horario visible y `business.ts` no cambian. Organization no recibe `openingHoursSpecification`, ni se inventa un ContactPoint adicional solo para duplicar el horario.

## Validez, Google y comprobación externa

Hay tres comprobaciones distintas:

1. Parser JSON y contrato determinista local: todos los bloques son parseables, identidad y cobertura son las aprobadas, referencias y horarios cumplen el contrato.
2. **validator.schema.org, navegador real, modo «Fragmento de código»:** se enviaron juntos los 54 bloques exactos extraídos del artefacto local (127.255 bytes de markup). Resultado observado: **0 ERRORES, 0 ADVERTENCIAS, 53 ELEMENTOS raíz**: 47 WebPage, un ContactPage y cinco Service. Las Organization y Service vinculadas se resuelven dentro de los grafos; 53 elementos raíz no significa que falte el bloque de home ni que solo se validaran 53 scripts. No se envió HTML legal ni domicilio privado.
3. Para Google se contrastó la **documentación oficial equivalente** de Organization, LocalBusiness y la galería, tal como permite el encargo. No se presenta como un Rich Results Test ejecutado ni se atribuye elegibilidad que no se ha comprobado en producción.

Se renuncia deliberadamente al markup de establecimiento LocalBusiness y a su presentación enriquecida por esta vía. La dirección no se inventa para obtener esa elegibilidad. Organization puede ayudar a identificar el negocio; Service describe su actividad, sin prometer un resultado enriquecido específico. Los 48 BreadcrumbList siguen presentes. Una validación semántica correcta no garantiza indexación, panel de conocimiento ni rich results.

Tras un despliegue autorizado por separado: comprobar el HTML servido real, rastreabilidad del logo y la home, inspección de URL/Search Console y reconocimiento de breadcrumbs; repetir el test de Google sobre URLs desplegadas si resulta útil. No publicar el domicilio para resolver una advertencia de LocalBusiness. No se ha desplegado nada en esta tarea.

## Comparación del artefacto

Comparación contra la baseline de esta tarea, no contra Git HEAD:

| Magnitud | Antes | Después |
| --- | ---: | ---: |
| Páginas / archivos públicos | 58 / 75 | 58 / 75 |
| Bloques JSON-LD | 53 | 54 |
| ProfessionalService / Locksmith | 52 / 1 | **0 / 0** |
| Organization comercial | 0 | 54 representaciones, **un solo ID** |
| Service | 47 | 52 |
| WebPage / ContactPage | 47 / 1 | 47 / 1 |
| BreadcrumbList | 48 | 48, idénticos |
| City / AdministrativeArea de cobertura | 25 / 21 | 25 / 21, idénticos |

**54 HTML cambian únicamente en su script JSON-LD. Los otros 21 archivos públicos son byte-idénticos.** Quitando únicamente las etiquetas `<script type="application/ld+json">…</script>`, los 58 HTML son byte-idénticos, sin normalizar ni reordenar ningún otro byte. No cambian CSS, JS, tracking, consentimiento, formulario, copy, titles, descriptions, canonicals, enlaces, rutas, sitemap, robots, assets ni `.htaccess`. No se crean ni eliminan archivos públicos.

La comparación por propiedades confirma que los 47 Service existentes solo reciben hoursAvailable y, en 24 casos, la descripción ya presente en la página. Los 46 objetos geográficos completos, los 48 breadcrumbs, 47 WebPage y ContactPage son idénticos. Los cinco Service nuevos no reemplazan IDs anteriores: antes solo había proveedores anónimos.

### Inventario: diferencias de los 53 schemas y nueva home

Códigos: **H** home nueva; **S** cinco servicios antes anónimos; **A** administradores; **C** contacto; **L** proveedor global y horario local; **M** variante MunicipalLayout con descripción de la metadata. En todos los casos se retira la dirección parcial del proveedor antiguo, se preserva el ID comercial y el logo pasa de image a logo. «Conservados» se refiere a los IDs y contexto previos, si existían; H añade la definición en home y S añade únicamente IDs de servicio nuevos.

| Ruta | Cambio autorizado | IDs/contexto previos |
| --- | --- | --- |
| `/` | H: Organization nueva | Conservados |
| `/municipios/alcobendas` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/alcorcon` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/arganda-del-rey` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/arroyomolinos` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/boadilla-del-monte` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/coslada` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/fuenlabrada` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/getafe` | L: Organization + horario en Service | Conservados |
| `/municipios/las-rozas` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/leganes` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/loeches` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/majadahonda` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/mejorada-del-campo` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/mostoles` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/paracuellos-del-jarama` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/parla` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/pinto` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/pozuelo-de-alarcon` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/rivas` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/san-fernando-henares` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/san-sebastian-de-los-reyes` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/torrejon-de-ardoz` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/tres-cantos` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/valdemoro` | M: Organization + horario y description de la página en Service | Conservados |
| `/municipios/villaviciosa-de-odon` | M: Organization + horario y description de la página en Service | Conservados |
| `/presupuesto/contacto` | C: proveedor → Organization; ContactPage intacto | Conservados |
| `/servicios/amaestramiento_de_bombillos` | S: Organization + Service explícito | Conservados |
| `/servicios/apertura_de_puerta` | S: Organization + Service explícito | Conservados |
| `/servicios/cambio_de_cerradura` | S: Organization + Service explícito | Conservados |
| `/servicios/cerraduras_inteligentes` | S: Organization + Service explícito | Conservados |
| `/servicios/cerrajero_administradores_de_fincas` | A: Locksmith → Organization; horario en Service | Conservados |
| `/servicios/reparacion_de_cerraduras` | S: Organization + Service explícito | Conservados |
| `/zonas/arganzuela` | L: Organization + horario en Service | Conservados |
| `/zonas/barajas` | L: Organization + horario en Service | Conservados |
| `/zonas/carabanchel` | L: Organization + horario en Service | Conservados |
| `/zonas/centro` | L: Organization + horario en Service | Conservados |
| `/zonas/chamartin` | L: Organization + horario en Service | Conservados |
| `/zonas/chamberi` | L: Organization + horario en Service | Conservados |
| `/zonas/ciudad_lineal` | L: Organization + horario en Service | Conservados |
| `/zonas/fuencarral` | L: Organization + horario en Service | Conservados |
| `/zonas/hortaleza` | L: Organization + horario en Service | Conservados |
| `/zonas/latina` | L: Organization + horario en Service | Conservados |
| `/zonas/moncloa` | L: Organization + horario en Service | Conservados |
| `/zonas/moratalaz` | L: Organization + horario en Service | Conservados |
| `/zonas/puente_vallecas` | L: Organization + horario en Service | Conservados |
| `/zonas/retiro` | L: Organization + horario en Service | Conservados |
| `/zonas/salamanca` | L: Organization + horario en Service | Conservados |
| `/zonas/san_blas` | L: Organization + horario en Service | Conservados |
| `/zonas/tetuan` | L: Organization + horario en Service | Conservados |
| `/zonas/usera` | L: Organization + horario en Service | Conservados |
| `/zonas/vicalvaro` | L: Organization + horario en Service | Conservados |
| `/zonas/villa_vallecas` | L: Organization + horario en Service | Conservados |
| `/zonas/villaverde` | L: Organization + horario en Service | Conservados |

## Pruebas y validación final

Se amplía el sistema existente de F10, integrado en `npm run validate`, sin dependencias ni runner adicional:

- El contrato de `tests/fixtures/business-schema-contract.json` se transforma desde **la baseline previa**, no se acepta ciegamente el output nuevo. Conserva las 46 áreas completas, IDs y 48 breadcrumbs; incorpora los 52 servicios y la identidad autorizada.
- `tests/businessIdentity.test.mjs` pasa de 12 a **15 tests**. Amplía las comprobaciones de identidad, tipo, referencia única de proveedor, intervalos horarios, cobertura, ContactPage y parseabilidad. Añade negativos de direcciones parciales/completas, tipos múltiples incompatibles, sucursales, mapas, reseñas, horario 24/7, cambio de ID y pérdida de barrios o breadcrumbs. Conserva la protección AST frente al acoplamiento con Centro.
- `scripts/lib/business-schema-validation.mjs` aplica el contrato a cada HTML generado. Permite los Organization editoriales de autor/publisher que ya usaba el blog, sin cambiar ArticleLayout.
- `scripts/validate-built-site.mjs` comprueba assets `logo` además de `image`. La prueba negativa nueva de `tests/siteOutput.test.mjs` retira el logo para demostrar que el artefacto falla. Los fixtures de home incorporan Organization; no se debilita la nueva obligación para hacer pasar fixtures antiguos sin schema.
- Total: **cuatro tests netos nuevos**, además de ampliar las aserciones de los anteriores.

| Validación final | Resultado |
| --- | --- |
| `npm run validate` | **PASS**, código de salida 0 |
| Suite completa | **160/160**, 0 fallos / omitidos |
| Astro check | **0 errores, 0 warnings, 0 hints** |
| Build público | **58 páginas**, 75 archivos |
| JSON-LD | **54 bloques parseables**, 52 Service, un ID de Organization |
| Tipos/datos no permitidos | **0 ProfessionalService, 0 Locksmith/LocalBusiness, 0 direcciones, 0 sucursales ficticias** |
| HTML, metadata, enlaces, anclas, recursos, sitemap y robots | PASS |
| Routing estructural del artefacto | PASS; `.htaccess` intacto |
| Integración aislada del blog | PASS; fuentes editoriales y borradores intactos |
| Builds negativos | **8/8** fallan por la causa prevista |
| Comparación pública | 21 archivos byte-idénticos + 54 HTML solo JSON-LD; ningún cambio inesperado |
| Validador oficial Schema.org en navegador | **0 errores / 0 advertencias** sobre los 54 bloques |

Los ocho negativos siguen cubriendo publishDate vacío, fecha YAML imposible, updatedDate vacío, H1 Markdown, H1 HTML, H1 MDX, IDs explícitos duplicados y colisión de heading Markdown/HTML. No se cambian esos tests ni el contenido del blog. No se ejecuta una nueva auditoría visual porque todo el HTML ajeno a JSON-LD, CSS y JS se conserva byte a byte.

## Evidencias y alcance de archivos

Evidencias locales de esta ejecución:

- Baseline: `/tmp/tcl-f16-baseline-validate.log`.
- Build directo: `/tmp/tcl-f16-build.log`.
- Validación final completa: `/tmp/tcl-f16-final-validate.log`.
- Directorio de comparación indicado en `/tmp/tcl-f16-current.txt`: `dist-before/`, `sources-before.json`, `schemas-before.json`, `schemas-after.json`, `inventory-before.json`, `inventory-after.json`, `schema-differences.json`, `final-integrity.json` y copia de fuentes.

La evidencia temporal puede limpiarse por el sistema; este documento conserva el inventario y resultados. El formulario del validador recibió únicamente los schemas públicos, no los documentos privados ni las páginas legales. Se cerraron las pestañas y el servidor local temporal creados para la comprobación.

Los cambios se limitan a los archivos siguientes. `business.ts`, contacto, BaseLayout, ServiceLayout, ArticleLayout, los componentes, CSS, scripts cliente, contenido editorial, legales, dependencias, `.htaccess` y configuración permanecen intactos respecto al inicio de F16. Las variaciones de Git previas a esta tarea no se revierten.

**37 archivos modificados, 1 nuevo, 0 eliminados**, comparados con la copia de inicio:

- `docs/full-technical-audit.md`
- `scripts/lib/business-schema-validation.mjs`
- `scripts/validate-built-site.mjs`
- `src/data/arganzuela.ts`
- `src/data/barajas.ts`
- `src/data/businessSchema.ts`
- `src/data/carabanchel.ts`
- `src/data/centroGuide.ts`
- `src/data/chamartin.ts`
- `src/data/chamberi.ts`
- `src/data/ciudadLineal.ts`
- `src/data/doorOpening.ts`
- `src/data/fuencarral.ts`
- `src/data/getafe.ts`
- `src/data/hortaleza.ts`
- `src/data/latina.ts`
- `src/data/lockChange.ts`
- `src/data/lockRepair.ts`
- `src/data/masterKey.ts`
- `src/data/moncloa.ts`
- `src/data/moratalaz.ts`
- `src/data/propertyManagement.ts`
- `src/data/puenteVallecas.ts`
- `src/data/retiro.ts`
- `src/data/salamanca.ts`
- `src/data/sanBlas.ts`
- `src/data/smartLock.ts`
- `src/data/tetuan.ts`
- `src/data/usera.ts`
- `src/data/vicalvaro.ts`
- `src/data/villaVallecas.ts`
- `src/data/villaverde.ts`
- `src/layouts/MunicipalLayout.astro`
- `src/pages/index.astro`
- `tests/businessIdentity.test.mjs`
- `tests/fixtures/business-schema-contract.json`
- `tests/siteOutput.test.mjs`
- `docs/schema-service-area-business.md`
