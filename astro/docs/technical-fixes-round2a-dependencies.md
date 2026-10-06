# Segunda ronda técnica A — F05: dependencias y advisories

Fecha de comprobación: **04/10/2026**. Alcance exclusivo: F05 de [full-technical-audit.md](./full-technical-audit.md). Referencias de la línea base: [technical-fixes-round1.md](./technical-fixes-round1.md) y [validation.md](./validation.md).

**Resultado:** actualizado únicamente `devalue`, de **5.9.2 a 5.9.4**, eliminando sus seis advisories. Se conserva `http-cache-semantics@4.2.0` con **un advisory alto residual explícito**: la candidata 4.3.0 reproduce el mismo comportamiento señalado por el aviso. No se fuerza una actualización que solo saque el paquete del rango registrado. F05 queda parcialmente resuelto, no cerrado como libre de vulnerabilidades.

La validación completa pasa: **86/86 tests, ocho builds negativos rechazados por su causa prevista, 58 páginas y 0 errores/warnings/hints**. Todo el artefacto público y el de fixtures son idénticos byte a byte a la línea base. No se ha desplegado nada.

## 1. Entorno y versiones iniciales

Antes de editar se leyeron los documentos indicados, `AGENTS.md`, `package.json`, el lockfile completo mediante JSON, `astro.config.mjs`, el workaround MDX y el runner de integración. Se guardó una copia de las fuentes y hashes; se volvió a ejecutar `npm run validate` y se conservó su `dist` antes de actualizar.

| Comprobación inicial | Resultado |
| --- | --- |
| `node --version`, shell de consulta | `v24.1.0` |
| `npm --version`, shell de consulta | `11.3.0` |
| Registro npm | `https://registry.npmjs.org/` |
| Node utilizado explícitamente para build/validación | `v24.21.0` |
| npm de ese runtime de validación | `11.19.0` |
| Astro | `7.3.3` |
| `@astrojs/mdx` | `8.0.2` |
| `devalue` | `5.9.2` |
| `http-cache-semantics` | `4.2.0` |
| Lockfile | Versión 3; 412 paquetes, más la entrada raíz |

Se distinguen deliberadamente los binarios: la consulta inicial por nombre resolvió `/usr/local/Cellar/node/24.1.0/bin/node`; las validaciones utilizaron explícitamente `/Users/jordi/.nvm/versions/node/v24.21.0/bin/node` y su npm. No se cambiaron `engines`, shell, runtime ni configuración del proyecto.

La primera consulta de audit dentro del sandbox falló por DNS. Se repitieron `npm audit` y `npm audit --json` con acceso autorizado al registro; los resultados siguientes provienen de esas respuestas correctas, no de la caché de la auditoría anterior.

## 2. Árbol inicial y origen de los paquetes

Resultado de `npm ls astro @astrojs/mdx devalue http-cache-semantics`:

```text
tu-cerrajero-local-astro@0.0.0
├─┬ @astrojs/mdx@8.0.2
│ └── astro@7.3.3 deduped
└─┬ astro@7.3.3
  ├── devalue@5.9.2
  └── http-cache-semantics@4.2.0
```

Ambas dependencias son **transitivas**, introducidas directamente por Astro. Su manifest instalado admite `devalue: ^5.8.1` y `http-cache-semantics: ^4.2.0`. No hay otro padre de esas versiones en el árbol examinado. MDX declara Astro como peer y usa la misma instalación; no introduce una segunda copia.

## 3. Advisories iniciales

`npm audit` devolvió código 1 y **dos paquetes con severidad alta**. El JSON contiene **siete advisories**; el contador de dos corresponde a paquetes afectados, no al número de avisos individuales.

| Paquete | Advisory | Problema | Severidad de npm |
| --- | --- | --- | --- |
| devalue | [GHSA-j22f-vq7h-c4qm](https://github.com/advisories/GHSA-j22f-vq7h-c4qm) | Serialización de memoria compartida ajena al buffer visible | Alta |
| devalue | [GHSA-hx4r-w6wj-j8fg](https://github.com/advisories/GHSA-hx4r-w6wj-j8fg) | Amplificación de CPU con arrays dispersos en `uneval` | Moderada |
| devalue | [GHSA-mcm9-63f2-9j32](https://github.com/advisories/GHSA-mcm9-63f2-9j32) | Expansión cuadrática de cadenas repetidas | Alta |
| devalue | [GHSA-wf3x-273g-mvxv](https://github.com/advisories/GHSA-wf3x-273g-mvxv) | Asignación excesiva al evaluar arrays dispersos | Baja |
| devalue | [GHSA-x5rw-q4pp-hg5g](https://github.com/advisories/GHSA-x5rw-q4pp-hg5g) | Rechazo interno no manejado en `stringifyAsync` | Alta |
| devalue | [GHSA-4q55-j62x-fr9h](https://github.com/advisories/GHSA-4q55-j62x-fr9h) | Claves malformadas que eluden la comprobación de `__proto__` | Moderada |
| http-cache-semantics | [GHSA-ch52-4w7c-c8xp](https://github.com/advisories/GHSA-ch52-4w7c-c8xp) / CVE-2026-93748 | Reutilización de respuestas de caché compartida mediante `max-stale` | Alta |

El rango agregado de npm era `devalue <=5.9.2` y `http-cache-semantics <=4.2.0`, con `fixAvailable: true` en ambos. La estrategia no se decide únicamente a partir de ese booleano.

## 4. Investigación de versiones corregidas

### devalue

El [aviso del mantenedor](https://github.com/sveltejs/devalue/security/advisories/GHSA-j22f-vq7h-c4qm) identifica **5.9.3** como primera versión corregida. Las [notas oficiales de 5.9.3](https://github.com/sveltejs/devalue/releases/tag/v5.9.3) documentan las correcciones de memoria, expansión, arrays dispersos, claves malformadas y rechazos asíncronos. [5.9.4](https://github.com/sveltejs/devalue/releases/tag/v5.9.4) añade una anotación para eliminar operaciones no utilizadas durante el empaquetado.

Se consultaron `npm view devalue version versions dist-tags --json` y los metadatos de 5.9.3/5.9.4. El registro anuncia `latest: 6.0.2`, pero esa major no es necesaria. **5.9.4 es el último parche compatible de la misma rama 5.9**, satisface el rango ya declarado por Astro y no añade dependencias. No requiere actualizar una dependencia directa ni Astro.

### http-cache-semantics

`npm view` anuncia **4.3.0** como última versión publicada y no muestra un parche 4.2.x posterior. 4.3.0 cabe en el rango de Astro. Sin embargo, la [ficha vigente del advisory](https://github.com/advisories/GHSA-ch52-4w7c-c8xp), actualizada el 02/10/2026, no identifica versión corregida. La [incidencia del repositorio #56](https://github.com/kornelski/http-cache-semantics/issues/56) está cerrada como *not planned*.

Se descargó el tarball oficial 4.3.0 con `npm pack --ignore-scripts`, exclusivamente a una carpeta temporal, sin instalarlo en el proyecto. Su SHA-512 coincide con `npm view`:

```text
sha512-M5t5LlJpS1UHMjvwRQVdFHvPISGeLAxNcrWuJkeGh0KxsqCHZ1O3NXZU/8x7cD0BDcGW8kapxMKTvwlqrNkHkA==
```

La comparación de `index.js` 4.2.0/4.3.0 muestra cambios de estado de respuesta y comprobaciones de `Vary`, pero no una corrección del tratamiento de `max-stale` del aviso. Se comprobó además la conducta con objetos locales, sin peticiones de red ni datos reales:

| Versión | Respuesta sintética | `storable()` | `maxAge()` | Reutilizar sin `max-stale` | Reutilizar con `max-stale=3600` |
| --- | --- | --- | --- | --- | --- |
| 4.2.0 | `Set-Cookie`, sin `public` | true | 0 | false | **true** |
| 4.2.0 | `proxy-revalidate` | true | 0 | false | **true** |
| 4.3.0 | `Set-Cookie`, sin `public` | true | 0 | false | **true** |
| 4.3.0 | `proxy-revalidate` | true | 0 | false | **true** |

Se usó `shared: true`, una URL reservada `.invalid`, una cookie ficticia y un reloj avanzado un segundo. Se consultó `satisfiesWithoutRevalidation()`, como en el caso descrito por el advisory. Esto demuestra la conducta de la biblioteca, **no una filtración en esta web**.

Aunque 4.3.0 quede fuera del rango textual publicado `<=4.2.0`, no puede considerarse una solución efectiva de este problema a la vista de la reproducción. No se actualiza únicamente para silenciar npm.

## 5. Estrategia aplicada

Se realizó primero una simulación y después la actualización dirigida:

```sh
npm update devalue --dry-run --ignore-scripts --no-audit --no-fund --json
npm update devalue --ignore-scripts --no-audit --no-fund
```

El resultado conserva todos los rangos de `package.json`. No se ha añadido devalue como dependencia directa, no hay overrides, no se ha usado `audit fix` ni `--force`, y no se ha regenerado el lockfile desde cero. La actualización se limita al parche compatible de la dependencia transitiva.

Se conserva la caché en 4.2.0 porque **no hay una corrección efectiva verificada** entre las versiones disponibles examinadas. No se parchea internamente Astro, no se sustituye su biblioteca y no se cambia a otra major para eludir el aviso.

## 6. Cambios exactos del lockfile

Solo cambia `packages["node_modules/devalue"]`, en tres campos:

| Campo | Antes | Después |
| --- | --- | --- |
| `version` | `5.9.2` | `5.9.4` |
| `resolved` | `https://registry.npmjs.org/devalue/-/devalue-5.9.2.tgz` | `https://registry.npmjs.org/devalue/-/devalue-5.9.4.tgz` |
| `integrity` | SHA-512 del tarball 5.9.2 | SHA-512 del tarball 5.9.4, contrastado con npm |

Integridad final:

```text
sha512-sPAT4pztbu6586/hrhOnMKS17IJrvg12mXiSPSS3W5qDeN2RGgvZ0diZCm31dBbnevfVmujNO3IM2wrS4Y2Rhg==
```

No existe una actualización directa causante: Astro permanece en 7.3.3 y ya admitía esta versión transitiva. El árbol bloqueado mantiene **412 paquetes**, sin nodos añadidos ni eliminados. Ninguna otra entrada ni metadato del lock cambia.

La operación npm informó de 113 paquetes añadidos físicamente a `node_modules` además del paquete cambiado. Su simulación enumeraba artefactos opcionales de plataformas que **ya estaban en el lockfile**. No son 113 dependencias nuevas del proyecto ni ampliación de su grafo: la comparación de todas las entradas y `npm audit` confirman el mismo total de 412. El árbol instalado se comprobó también con `npm ls --all --omit=optional`, sin errores.

## 7. Versiones finales y audit

```text
tu-cerrajero-local-astro@0.0.0
├─┬ @astrojs/mdx@8.0.2
│ └── astro@7.3.3 deduped
└─┬ astro@7.3.3
  ├── devalue@5.9.4
  └── http-cache-semantics@4.2.0
```

`npm audit` y `npm audit --json` finales se ejecutaron contra el registro. Resultado: **un paquete vulnerable, severidad alta, un advisory: GHSA-ch52-4w7c-c8xp**. Salida 1 esperada por ese residual; no es un fallo de conexión. Los seis advisories de devalue ya no aparecen. No se detectaron nuevos advisories.

## 8. Riesgo residual y exposición concreta

`astro.config.mjs` mantiene `output: 'static'`. El proyecto no configura servidor SSR, Actions ni sesiones. Astro usa devalue para las colecciones y tiene usos adicionales de servidor que aquí no se activan.

La única importación de `http-cache-semantics` en el código instalado de Astro está en `node_modules/astro/dist/assets/build/remote.js`. Allí se calculan plazos de imágenes remotas mediante `storable()` y `timeToLive()`; **no se invoca `satisfiesWithoutRevalidation()` ni `evaluateRequest()`**. El sitio no incorpora imágenes remotas facilitadas por visitantes ni una caché compartida que reciba sus cabeceras. Las imágenes editoriales de prueba y el logo son locales.

No se ha identificado una vía de explotación remota del advisory en los HTML estáticos actuales. Esa exposición limitada no borra el aviso ni acredita seguridad en una futura configuración de servidor. Queda pendiente revisar una corrección upstream efectiva antes de habilitar una caché compartida, SSR o un uso diferente de la biblioteca. No se modifica esa arquitectura en esta tarea ni se acepta el riesgo en nombre del titular.

## 9. Workaround MDX

También se ejecutó, tras actualizar devalue:

```sh
node scripts/test-blog-build.mjs --without-content-directive-compat
```

El check de la copia temporal pasa; su build termina generando los archivos, pero emite **cinco warnings `MODULE_LEVEL_DIRECTIVE`** asociados a `use astro:head-inject` en wrappers de los cinco fixtures MDX. El runner devuelve 1 por su aserción contra warnings. No llega a las pruebas positivas posteriores ni a los ocho negativos en este modo: no se afirma que haya pasado la suite sin workaround.

Con el workaround, la integración sí pasa completa, incluidas todas las pruebas negativas. Los **99 archivos** generados por el build de fixtures con y sin el plugin son idénticos byte a byte; aun así, la condición de build limpio sin él no se cumple. **Se conserva el plugin exactamente como estaba**, junto con su configuración y tests. La reproducción confirma que todavía es necesario para mantener la puerta de calidad sin warnings.

## 10. Validación completa

Se utilizó la infraestructura existente, sin duplicar `validate` ni crear un framework nuevo:

| Prueba | Resultado después del cambio |
| --- | --- |
| `npm run validate` | **PASS**, código 0 |
| Tests completos, ejecutados por validate | **86/86**, 0 fallos |
| `npm run build`, ejecutado por validate | **58 páginas**, 195 archivos comprobados; **0 errores, 0 warnings, 0 hints** |
| Inspección del artefacto | 58 páginas/58 URLs de sitemap; HTML, rutas, anclas, metadata, schema, assets y robots correctos |
| Integración completa del blog | PASS con 3 publicaciones, 1 borrador y 1 futura en copia aislada |
| Builds negativos | **8/8** rechazados por su causa concreta esperada |
| Integridad de fuentes en integración | Hashes de originales conservados |
| Test sin workaround | Falla deliberadamente al reaparecer el warning; plugin conservado |
| `npm ls` final | Versiones previstas, sin dependencias inválidas |
| `npm audit` final | 1 advisory alto residual de caché; 6 de devalue eliminados |

El build normal y la integración con sus ocho negativos se ejecutaron tanto antes como después de la actualización. No se han añadido pruebas que dependan de atacar servicios externos. No hubo envíos reales de formularios, cambios en cuentas de tracking ni despliegues.

## 11. Comparación de output antes/después

Se compararon listas de archivos y SHA-256 de **todos** los archivos, no solo proyecciones de metadata:

| Artefacto | Antes | Después | Diferencias |
| --- | --- | --- | --- |
| Build público | 74 archivos, 58 HTML | 74 archivos, 58 HTML | **0** |
| Build aislado de fixtures | 99 archivos, 61 HTML | 99 archivos, 61 HTML | **0** |

Por tanto se mantienen exactamente rutas, titles, descriptions, canonicals, enlaces, JSON-LD, sitemap global y parcial, robots, RSS, texto, CSS, JS cliente y assets relevantes. Se conservan íntegros tracking, consentimiento, formulario y los resultados del blog. No se detectó ninguna modificación interna del HTML que necesitara una excepción semántica: la igualdad es byte a byte. Los hashes de `src`, configuraciones y tests también permanecen intactos.

La equivalencia del artefacto junto con las pruebas no sustituye una auditoría de cuentas externas ni resuelve hallazgos ajenos a F05. En esta ronda no se ha repetido una auditoría visual de todas las páginas, puesto que HTML/CSS/JS y assets no han cambiado.

## 12. Registro local de ejecución

Logs de esta sesión, temporales y no necesarios para ejecutar el proyecto:

- `/tmp/tcl-round2a-initial-audit.json`
- `/tmp/tcl-round2a-baseline-validate.log`
- `/tmp/tcl-round2a-final-validate.log`
- `/tmp/tcl-round2a-final-audit.json`
- `/tmp/tcl-round2a-without-compat.log`
- `/tmp/tcl-round2a-cache-reproduction.json`
- `/tmp/tcl-round2a-lock-diff.json`
- `/tmp/tcl-round2a-output-comparison.json`
- `/tmp/tcl-round2a-blog-comparison.json`

Las salidas relevantes y los criterios de decisión están reproducidos en este documento; no dependen de conservar esos temporales. El comando habitual de validación sigue siendo `npm run validate`, con Node 24 o posterior.

## 13. Archivos modificados y alcance final

Únicamente:

1. `package-lock.json`: entrada devalue, tres campos.
2. `docs/technical-fixes-round2a-dependencies.md`: este informe nuevo.

`package.json`, Astro/MDX, el workaround, configuración, scripts, tests, copy, diseño, schemas, tracking, consentimiento, formulario, legales y rutas no se modifican. La documentación y auditorías anteriores se conservan como historia. No se abordan F01, F02, F06, F07, F10, F16 ni F21. No se continúa con ningún otro hallazgo.
