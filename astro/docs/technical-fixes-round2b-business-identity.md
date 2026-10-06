# Segunda ronda técnica B — F10: identidad comercial

Fecha: **04/10/2026**. Alcance exclusivo: F10 de `full-technical-audit.md`.

## Auditoría previa (registrada antes del refactor)

Se leyeron la auditoría completa, las rondas 1 y 2A, `validation.md`, las reglas del proyecto y los productores/consumidores de identidad. Se guardaron fuentes y hashes antes de editar. `npm run validate` vuelve a pasar con **86 tests, 58 páginas, ocho builds negativos correctos y 0 errores/warnings/hints**. Se conservaron los **74 archivos de dist**, los JSON-LD originales y su normalización por claves.

- **53 bloques JSON-LD / 53 proveedores**: 21 distritos, 25 municipios, cinco servicios, administradores y contacto. Son 30 módulos productores de schema: 21 distritales, Getafe, MunicipalLayout para los otros 24 municipios, cinco servicios, administradores y contacto.
- Home, índice del blog y tres legales no emiten JSON-LD. Se conservará esa ausencia. ArticleLayout es un productor adicional potencial, verificado con fixtures; sus Organization autor/editor ya consumen `business.name` y `Astro.site`.
- **10 módulos reconstruyen manualmente identidad**: `centro`, `arganzuela`, `barajas`, `carabanchel`, `doorOpening`, `lockChange`, `lockRepair`, `masterKey`, `smartLock`, `propertyManagement`.
- **21 imports de centroProvider**: `centroGuide`, 17 distritos adicionales, `getafe`, `contact` y `MunicipalLayout`. Veinte imports son ajenos a Centro. El email de contacto y sus endpoints dependen de Centro; legales y formulario lo consumen indirectamente.
- Datos iguales en los 53 proveedores: nombre, teléfono internacional, email, imagen, URL sin barra y horario estructurado. `business.ts` ya sirve a 31 imports directos y es la fuente natural para ampliarlos.
- Variantes deliberadas: **52 ProfessionalService / 1 Locksmith** (administradores); **48 proveedores con `#negocio` / cinco servicios sin @id**. No se cambia F16.
- Hay cinco órdenes serializados: principal (44 páginas), cinco servicios con @context y sin @id, administradores, Arganzuela, Barajas/Carabanchel. Se conservará la composición ordenada de las excepciones.
- Todos los proveedores tienen únicamente localidad Madrid/país ES en `address`; ninguno publica calle, código postal ni coordenadas. Se conserva esa representación heredada sin reinterpretarla como establecimiento visitable.
- `areaServed` es local al Service: 46 referencias a distrito/municipio y una City Madrid en administradores. Nunca pertenece al proveedor global. Breadcrumbs, nombres de áreas, containsPlace, canonical, descripciones e IDs contextuales seguirán locales.
- Los horarios visibles tienen variantes de presentación deliberadas y existen referencias literales dentro del copy aprobado. No se refactoriza contenido editorial ni legales. El domicilio jurídico permanece aislado en `legal.ts`.

Inventario y baseline de esta sesión: ruta indicada en `/tmp/tcl-round2b-before-path`; contiene `pre-refactor-audit.json`, `providers.json`, `schemas.json`, `schemas-normalized.json`, `hashes.json` y `dist/`. Los resultados finales se documentarán abajo tras la validación.

## Arquitectura resultante

**F10 resuelto sin diferencias públicas.** No se crean páginas, plantillas, factories ni dependencias.

1. `src/data/business.ts` contiene la identidad comercial: nombre, teléfono visible, formatos internacional/tel/WhatsApp derivados del mismo número, email, URL principal, logo, ID estable y horario general/estructurado. Mantiene los valores existentes; se añade `as const` para proteger sus tipos frente a escrituras accidentales.
2. `src/data/businessSchema.ts` contiene dos objetos simples. `businessSchemaIdentity` proyecta los valores compartidos, sin tipo, ID ni contexto local. `businessProvider` conserva la representación ProfessionalService que ya compartían distritos, municipios y contacto. No recibe opciones ni genera composiciones editoriales.
3. Los productores siguen decidiendo tipo, presencia de ID, servicio, área, URL/canonical, nombres, descripción, breadcrumbs y orden. Las excepciones de orden (Arganzuela, Barajas, Carabanchel y administradores) componen propiedades explícitas desde los datos globales. Los cinco servicios mantienen su @context y @type, pero **no reciben un @id que antes no tenían**.
4. `contact.email`, `formAction` y `formEndpoint` obtienen el email directamente de `business`; no se modifica el formulario ni sus endpoints resultantes. La cadena de consumo desde legales sigue intacta, con los mismos valores y sin editar sus archivos.
5. `astro.config.mjs` obtiene `site` de `business.url`. ArticleLayout continúa usando `Astro.site?.href`, con su barra final, y `business.name`; no necesita modificación. El resto de URLs contextuales sigue perteneciendo a cada página.

`centro.ts` conserva exclusivamente su metadata local. `centroGuide.ts` importa esa metadata editorial legítima y el nuevo proveedor global por separado. **Imports de centroProvider: 21 → 0**; desaparece también su exportación. No hay alias de compatibilidad que perpetúe la dependencia.

### Duplicación eliminada y límites deliberados

Las diez definiciones manuales de valores comerciales de schema se sustituyen por referencias a una fuente común. El horario estructurado, email, logo y teléfono de los 53 proveedores ya no tienen copias independientes. Se eliminan ocho reconstrucciones idénticas de la localidad del proveedor: cinco distritos (Tetuán, Usera, Vicálvaro, Villa de Vallecas y Villaverde), Getafe, contacto y MunicipalLayout.

Permanecen locales, deliberadamente:

- Los 46 ámbitos de cobertura distrital/municipal y sus barrios/zonas; el Service de administradores conserva su City Madrid. **Ningún areaServed se traslada al proveedor global**.
- Los tipos y los IDs de entidades contextuales: `#distrito`, `#municipio`, `#servicio`, `#pagina`, `#breadcrumb`, y los del blog.
- Servicios, nombres de página, descripciones, metadatos, copy, listas, FAQs y composiciones visuales.
- Formatos visibles del horario, referencias literales dentro del contenido editorial y datos fiscales/jurídicos. No se convierten párrafos aprobados en interpolaciones masivas por motivos ajenos a F10.

## Domicilio, @id y F16

`business.ts` no contiene domicilio ni importa datos legales. La representación heredada en `businessSchema.ts` conserva exactamente este objeto, presente en los 53 proveedores anteriores:

```json
{"@type":"PostalAddress","addressLocality":"Madrid","addressCountry":"ES"}
```

No se añade calle, código postal, geo, coordenadas, hasMap, oficina, tienda ni establecimiento. La dirección privada de Calle Cactus permanece únicamente en el contexto jurídico ya existente. Tampoco se reintroduce el domicilio antiguo. Conservar el objeto reducido de localidad/país es una decisión de **equivalencia con la baseline**, no una resolución ni validación semántica de F16.

El único ID comercial emitido sigue siendo `https://tucerrajerolocal.com/#negocio`, construido a partir de la URL raíz y conservado en sus **48 apariciones**. Los **cinco servicios sin ID siguen sin él**. Las entidades distintas no se fusionan ni cambian su ID. Se mantienen **52 ProfessionalService y un Locksmith** (administradores), así como Organization en autor/editor del blog de fixtures. **F16 no se modifica.**

## Equivalencia del resultado y orden del CSS

Se compararon los SHA-256 y los nombres de todos los archivos del artefacto, no una muestra. Los JSON-LD se extrajeron mediante el parser HTML del proyecto, se parsearon como JSON y se compararon completos, tanto con orden serializado como normalizando las claves de objetos. Se conserva el orden de los arrays.

| Comprobación | Antes | Después | Diferencias |
| --- | ---: | ---: | ---: |
| Páginas públicas | 58 | 58 | 0 |
| Archivos públicos de dist | 74 | 74 | **0: 74/74 byte-idénticos** |
| Bloques JSON-LD reales | 53 | 53 | **0: serializados y normalizados idénticos** |
| Proveedores con ID / sin ID | 48 / 5 | 48 / 5 | 0 |
| ProfessionalService / Locksmith | 52 / 1 | 52 / 1 | 0 |
| Archivos del build aislado del blog | 99 | 99 | **0: 99/99 byte-idénticos** |

No queda ninguna diferencia pública por justificar. Titles, descriptions, canonicals, rutas, enlaces, texto, CSS, JS cliente, assets, sitemap, robots, tracking, consentimiento y formulario permanecen exactamente iguales. La comparación de los fixtures cubre también los Organization del blog, RSS y artículos que aún no existen en el build real.

Durante el trabajo, la primera versión agrupaba todos los objetos en business.ts y fusionaba los dos imports de datos de MunicipalLayout. Astro calcula el orden del CSS a partir del grafo y de los índices de imports; esa fusión adelantaba municipal.css respecto a TerritoryGroups en 17 HTML. Aunque los JSON-LD ya eran idénticos, **no se aceptó esa diferencia**. Separar datos comerciales y representación schema en dos pequeños módulos mantiene dos imports reales y recupera exactamente el orden original. No se añadieron imports vacíos, cambios CSS, plugins ni parches de output. Esta es también una razón concreta para la separación de business.ts y businessSchema.ts.

## Pruebas y puerta de calidad

Se reutiliza `npm run validate`. No se crea otro runner ni se cambian package.json, lockfile, tests existentes, infraestructura o dependencias.

**12 tests nuevos** en `tests/businessIdentity.test.mjs` cubren:

- Identidad global, formatos de teléfono, email, URL, logo, horario e ID estables.
- Email, ruta y endpoints de contacto sin cambio funcional.
- Los 29 schemas realmente exportados por módulos TypeScript; los otros 24 municipios se comprueban sobre su HTML generado.
- Contrato de las 53 rutas: tipos, IDs, vínculos de identidad y cobertura específica, incluyendo nombres/alias y containsPlace. La fixture no contiene copy editorial ni plantillas de página.
- Casos negativos de identidad distinta, cambio de tipo, ID añadido o cambiado, cobertura de otro distrito, pérdida de barrios, domicilio privado, geolocalización y JSON malformado.
- Análisis AST con TypeScript ya instalado contra imports/reexports del antiguo centroProvider, alias, accesos namespace e imports dinámicos estáticamente identificables. Se permiten imports editoriales legítimos de Centro y variables locales con el mismo nombre. No es un analizador de cadenas calculadas arbitrariamente en runtime.

`scripts/lib/business-schema-validation.mjs` realiza las comprobaciones estructurales, integrado en `scripts/validate-built-site.mjs`. Valida cada página presente sin exigir que los fixtures parciales incluyan todo el sitio. El contrato versionado vive en `tests/fixtures/business-schema-contract.json` y recoge solo identidad/estructura/cobertura de la baseline: un futuro cambio comercial o geográfico autorizado debe actualizar explícitamente su expectativa. No genera schemas de producción.

La integración del blog usa el validador desde el proyecto original, como ya hacía, sobre el artefacto temporal. No se copian fixtures al output público ni se incorporan estas comprobaciones al JavaScript cliente.

### Ejecución final

Node **24.21.0**, npm **11.19.0**, mismos binarios de la línea base. Dependencias sin cambios. Comando:

```sh
npm run validate
```

| Prueba | Resultado |
| --- | --- |
| Suite completa | **98/98 tests**, 0 fallos, 0 omitidos |
| Astro check | **198 archivos; 0 errores, 0 warnings, 0 hints** |
| Build normal dentro de validate | **58 páginas** |
| Validador del artefacto | PASS, 58 páginas / 58 URLs de sitemap; incluye todos los schemas |
| Integración completa del blog | PASS, contenido y cachés aislados, fuentes originales intactas |
| Ocho builds negativos existentes | **8/8 rechazados por su causa prevista** |
| Restauración positiva de fixtures | PASS |
| `npm run validate` | **PASS**, salida 0 |

Los ocho negativos mantienen la cobertura de fechas vacías/imposibles, H1 Markdown/HTML/MDX e IDs duplicados. No se relajan las aserciones. Un hint de deprecación de TypeScript en una prueba nueva (`isTypeOnly`) se corrigió usando `phaseModifier` antes de repetir la validación completa; el resultado final está limpio.

No se ha hecho una nueva inspección visual en navegador: los 74 archivos reales y los 99 de fixtures son idénticos, incluidos estilos, scripts y recursos. Tampoco se han enviado formularios reales ni contactado proveedores externos.

## Evidencia y archivos modificados

Evidencia temporal de esta sesión:

- `/tmp/tcl-round2b-baseline-validate.log`
- `/tmp/tcl-round2b-final-validate.log`
- `/tmp/tcl-round2b-output-comparison.json`
- `/tmp/tcl-round2b-schema-comparison.json`
- `/tmp/tcl-round2b-schemas-normalized-after.json`
- `/tmp/tcl-round2b-blog-comparison.json`
- `/tmp/tcl-round2b-source-changes.json`

El inventario siguiente se compara contra los hashes previos de esta ronda, no contra Git HEAD: el árbol ya contenía cambios históricos sin confirmar. **34 archivos modificados, cinco nuevos, ninguno eliminado.**

### Modificados

- `astro.config.mjs`
- `scripts/validate-built-site.mjs`
- `src/layouts/MunicipalLayout.astro`
- `src/data/arganzuela.ts`
- `src/data/barajas.ts`
- `src/data/business.ts`
- `src/data/carabanchel.ts`
- `src/data/centro.ts`
- `src/data/centroGuide.ts`
- `src/data/chamartin.ts`
- `src/data/chamberi.ts`
- `src/data/ciudadLineal.ts`
- `src/data/contact.ts`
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

### Nuevos

- `src/data/businessSchema.ts`
- `scripts/lib/business-schema-validation.mjs`
- `tests/businessIdentity.test.mjs`
- `tests/fixtures/business-schema-contract.json`
- `docs/technical-fixes-round2b-business-identity.md`

No se modifican páginas `.astro`, componentes visuales, CSS, BaseLayout/ArticleLayout, tracking, consentimiento, formulario, legales, contenido editorial, dependencias, auditorías anteriores ni archivos fuera de Astro. El único layout modificado es MunicipalLayout, en imports y composición de datos; su markup no cambia. Se mantienen pendientes F01, F02, F06, F07, F16 y F21. No se despliega ni se continúa con otros hallazgos.
