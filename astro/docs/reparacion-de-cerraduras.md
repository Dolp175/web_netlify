# Reparación de cerraduras: análisis y composición

## Legacy revisado

Fuente: `servicios/reparacion_de_cerraduras.html` completo, incluidos los enlaces de navegación y footer cargados por el legacy.

- Title exacto: `Reparacion de cerradura en Madrid`. Se conserva la grafía original del metadato; el H1 visible lleva tilde.
- Description exacta: `Reparación de cerraduras en Madrid, servicio ofrecido por Tu Cerrajero Local`.
- Canonical y ruta conservados: `https://tucerrajerolocal.com/servicios/reparacion_de_cerraduras`.
- Conservados meta title secundario, author, keywords y JSON-LD ProfessionalService, incluidos nombre, teléfono, email, horario, dirección y referencia remota al logo.
- El legacy no tenía H1: su H2 principal pasa a un H1 específico. Se conserva el contexto de cuándo reparar y solicitar el servicio, con una jerarquía nueva de secciones.
- No había FAQs propias. Las cuatro preguntas organizan información del cuerpo, los servicios ya existentes y las recomendaciones solicitadas.

## Contenido conservado y ampliado

Se mantienen los problemas al girar la llave, cerrojo inmóvil, desgaste por el uso y daños tras un intento de robo. También se conserva la posibilidad de sustituir cuando no sea viable reparar, el presupuesto sin compromiso, teléfono, WhatsApp, email, horario 7:00–24:00 y contacto por mensaje fuera de horario.

Los síntomas adicionales describen el servicio sin establecer diagnósticos. La comparación entre reparar y sustituir depende del estado del mecanismo. Se añaden pasos de solicitud, recomendaciones sin desmontaje y ejemplos de valoración profesional. No se mantienen promesas absolutas sobre reparar cualquier marca o garantizar la seguridad, ni se añaden precios, plazos, marcas o certificaciones.

Los enlaces relevantes siguen apuntando a rutas reales. Apertura y cambio enlazan a las páginas Astro; cerraduras inteligentes continúa en la web legacy. La navegación y los listados compartidos enlazan a la nueva ruta de reparación.

## Arquitectura y referencias

- Reutilizados ServiceLayout, ServiceHero, ServiceContentSection, ServiceCases, ServiceComparison, ServiceSteps, RelatedServices, FaqSection y FinalCta, además de cabecera, footer e iconos.
- ServiceHero y ServiceComparison admiten el icono tools existente; sus valores por defecto no cambian.
- Nuevo ServiceAdvice: recomendaciones breves con checks, inspirado en el acento lateral de BlogCallout.astro de paginasamedida y adaptado a la paleta azul.
- Nuevo ServiceAssessment: filas que relacionan situación, valoración y posible actuación mediante listas y definiciones semánticas. En móvil se apilan sin una tabla ancha ni scroll interno.
- Datos específicos en lockRepair.ts y lockRepairGuide.ts. La página compone los bloques de forma independiente, sin imponer la misma estructura al resto de servicios.

## Verificación

Build estático: cero errores, advertencias e hints. Metadatos y JSON-LD comparados con el legacy; H1 e IDs únicos; anclas y enlaces internos contrastados con rutas existentes. Revisión visual en escritorio y móviles de 390 y 320 píxeles, sin desbordamiento horizontal. Acordeón probado con clic y teclado. Todos los cambios se limitan a astro.
