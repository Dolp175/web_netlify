# Evidencia de auditoría visual — 2026-10-04

Evidencia documental de `../../full-visual-responsive-audit.md`. No forma parte de `public/` ni de `dist`.

- `V01-*`: campo vacío y ratios calculados desde colores CSS medidos.
- `V02-*`: fixture temporal, foco fuera de pantalla en TOC sticky a 1440 × 568.
- `V03-*`: aviso inicial superpuesto al menú y al foco a 320 × 568.
- `V04-*`: separación visual opcional del menú a 320.
- `browser-matrix.json`: las 58 rutas × cinco viewports reales.
- `article-matrix.json`: fixture editorial en cinco tamaños.
- `navigation-keyboard.json`: recorrido del menú; `form-*`: estados simulados sin solicitudes al proveedor.
- `validate.log`: ejecución completa del comando existente, sin modificar tests.
- `integrity.json`: comparación respecto a baseline tomada al iniciar esta tarea.
- `independent-capture-review.md`: límites y resultados de segunda revisión visual.

Los fixtures y el mock se construyeron exclusivamente en copias temporales fuera del repositorio. No se guardan mensajes reales ni datos de clientes. Las URLs localhost de los registros describen el entorno de auditoría, no cambian las URLs del sitio.

Las capturas de viewport pueden excluir visualmente el carril de scrollbar. El tamaño CSS real está en los registros; no debe inferirse solo desde las dimensiones del archivo de imagen. El lote completo de capturas de las 58 páginas queda temporalmente en `/tmp/tcl-visual-audit-20261004/`.
