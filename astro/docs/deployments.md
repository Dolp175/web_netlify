# Despliegues

## Paquetes generados

Inventario local reconstruido a partir de los TAR de releases/, sus metadatos y docs/release-candidate.md. Fechas según nombre del paquete. Los tres últimos commits se asocian por el historial de preparación y la fecha normalizada del TAR, sin fichero release.json adjunto. SHA-256 calculado sobre cada paquete.

| Fecha RC | Paquete | Commit | Cambios | SHA-256 |
|---|---|---|---|---|
| 2026-10-06 | `tucerrajerolocal-rc-2026-10-06.tar.gz` | `6c415aab95ffec7c01528cc70d39c86f443bc4e7` | Migración Astro | `56f874adca9deb4ebe039c19be10c43e3244273f7ad6ebee6dfccbc1c45f9b9d` |
| 2026-10-06 | `tucerrajerolocal-rc2-2026-10-06.tar.gz` | `7ccc4ce0da39910827147418114a77dca6e2f464` | Navegación | `5fdf2a3eecd6ea8a5e75fafb4c67fd1f8d57cb2197d1ced060e7d9a75a105759` |
| 2026-10-06 | `tucerrajerolocal-rc-2026-10-06-r2.tar.gz` | `d4f3f48210502cfbbbbff8445cd9a95e2492946a` | Rendimiento del banner | `42b99ce6aab06701dac6e7dad3b0b27495b297bb05af277356cacb733e302b82` |
| 2026-10-09 | `tucerrajerolocal-rc-2026-10-09.tar.gz` | `9a8ba6ee22ba868833de302868be7d7900f9287d` | Contrato SEO, índice y formulario | `b89a59b74206097e29a1f1d8e3c4bb534b9a904c22769e39ad10db8c73350ac0` |
| 2026-10-13 | `tucerrajerolocal-rc-2026-10-13.tar.gz` | `4837d1beb258b923aa9562c5e2b2907d5bd3d4d5` | Artículo de otoño | `ea27305fe041421f61cad9f623f0701ea6d9d6402662431e8344da07912fcb9c` |
| 2026-10-13 | `tucerrajerolocal-rc-2026-10-13-r2.tar.gz` | `981c695bf738eb180097cf078c0b1674883110fa` | Favicon | `7dd7f64ca87929602774e2c10bd10d35bdc5e6063af798852db1a963ebeab800` |
| 2026-10-23 | `tucerrajerolocal-rc-2026-10-23.tar.gz` | `af1ed017a955f4af481845a1e5b13c0f65fb7b7d` | ConsentV2 y artículo del bombín | `8a4a13a462bab8a7c5dba36022ed24ffa3aead2777b31de7837924de7a4c0bb3` |
| 2026-12-11 | `tucerrajerolocal-rc-2026-12-11.tar.gz` | `f880550a978cf16d187fccf6c3bade8e5a386663` | Artículo de cerraduras y tres esquemas | `b325048ca4c9b40b892c09e03c718af1dbff544c6297c2220458acf632f9ef15` |

## Producción

El 11/12/2026, antes de preparar la RC de diciembre, la comprobación HTTP encontró 87/87 archivos consultables idénticos a la RC del 23/10. Fecha de subida desconocida. La comparación excluyó .htaccess. Falta confirmación de la subida de diciembre. Estos paquetes históricos carecen de version.json.

Después de cada subida manual, seguir [la verificación](release-pack.md#comprobación-en-producción) y añadir una fila. Usar la fecha real con zona horaria, o «desconocida» si falta evidencia. Indicar fecha de comprobación, resultado y cualquier incidencia. Para una reversión añadir otra fila con el paquete recuperado. El empaquetador nunca escribe en este registro.

| Fecha de despliegue | Release | Commit | Resumen | SHA-256 del TAR si consta | Verificación en producción |
|---|---|---|---|---|---|
