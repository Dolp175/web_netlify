# Cambio de cerradura: análisis y migración

Fuente revisada completa: `servicios/cambio_de_cerradura.html`. Se usa la navegación y el footer compartidos de Astro, que sustituyen la carga legacy de `navbar.html` y `footer.html` mediante jQuery.

## SEO y contenido

- Title exacto: Cambio de cerradura Madrid.
- Description exacta: Cambio de cerradura en Madrid, servicio ofrecido por Tu cerrajero Local.
- Canonical y ruta: https://tucerrajerolocal.com/servicios/cambio_de_cerradura.
- Conservados author, keywords, meta title y JSON-LD ProfessionalService completo, incluidos dirección, email, teléfono y horario. La referencia remota al logo se mantiene en JSON-LD; no se copian fotografías.
- El legacy no tenía H1. Incluía un H2 de teléfono en cabecera y tres H3: presentación comercial, motivos/frecuencia y contacto. La nueva página tiene un único H1 específico y jerarquía H2/H3 por temas.
- Conservados los motivos: pérdida o robo de llaves, nueva propiedad, cambio de inquilinos, desgaste y daños por manipulación. Se conserva el contexto de seguridad, funcionamiento, Madrid y atención de 7:00 a 24:00 todos los días.
- La revisión cada dos años y valoración del cambio a los 5–7 años proceden del legacy; se presentan como orientación condicionada al uso, calidad, ambiente y estado, no como una obligación.
- Se resumen los superlativos «la mejor opción», «mejores marcas», «máxima calidad» y las afirmaciones absolutas de seguridad; no se añaden precios, tiempos, marcas ni garantías.
- No había FAQs: las cuatro preguntas organizan información del legacy sobre frecuencia, cambio de habitantes, daños y contacto. La comparación bombillo/cerradura y la guía de solicitud son ampliaciones explicativas permitidas, sin nuevas condiciones comerciales.
- Presupuesto, teléfono, WhatsApp, email, Blog, servicios, zonas y páginas legales siguen accesibles. Cambio de cerradura pasa a ruta Astro local en navegación, servicios y enlaces relacionados; los servicios pendientes siguen en producción.

## Composición

Se reutilizan ServiceLayout, ServiceHero, ServiceContentSection, ServiceCases, ServiceSteps, BenefitItem, RelatedServices, FaqSection y FinalCta de Apertura, además del header/footer. Las nuevas opciones de icono, columnas y textos relacionados conservan los valores por defecto usados por Apertura.

La nueva pieza ServiceComparison presenta dos alternativas condicionadas al estado de la puerta. Los motivos forman una cuadrícula 2×2; solicitud y valoración se leen en paralelo en desktop y apiladas en móvil. Esto permite compartir componentes sin imponer la misma composición a todos los servicios.

## Validación

`npm run build`: cero errores y advertencias. Metadatos y JSON-LD contrastados automáticamente con el legacy. Un solo H1. Revisión desktop y móvil, navegación por anclas, acordeón por clic/teclado y ausencia de desbordamiento horizontal a 390 y 320 píxeles. No se modifican legacy ni paginasamedida.
