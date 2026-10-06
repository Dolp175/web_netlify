# Administradores de fincas: página comercial B2B

## Alcance y fuente

Página nueva, sin equivalente legacy, en `/servicios/cerrajero_administradores_de_fincas`. El contenido comercial procede de la descripción facilitada por el propietario para esta tarea. Se ha confirmado expresamente `info@tucerrajerolocal.com` como correo de avisos.

Se comunica la coordinación directa con presidente, conserje, vecino o contacto indicado cuando la administración facilita ese contacto. El proceso visible es Aviso → Contacto → Intervención → Resolución.

La prioridad para avisos de administradores y la alerta móvil generada por el correo se presentan como funcionamiento actual. El dato aproximado del 99 % se atribuye a la experiencia habitual, sin convertirlo en garantía: sus excepciones —materiales, piezas específicas y segunda intervención— aparecen junto al dato y en la FAQ.

La adaptación a aplicaciones, sistemas de seguimiento y expedientes consultables se ofrece como desarrollo a acordar, respaldado por la disponibilidad de un ingeniero informático. El esquema de trazabilidad está identificado como un ejemplo de proceso que se puede adaptar, no como una plataforma ya operativa. No se añaden precios, contratos, plazos de llegada ni funcionalidades no descritas.

## SEO y enlaces

- H1 exacto: «Cerrajeros para administradores de fincas y comunidades en Madrid».
- Title: «Cerrajero para administradores de fincas en Madrid».
- Description: «Cerrajería para administradores de fincas y comunidades en Madrid. Coordinamos la incidencia con la comunidad y nos adaptamos a tu forma de gestionar los avisos.»
- Canonical sin extensión ni barra final; metadatos Open Graph coherentes.
- JSON-LD con Locksmith, Service, WebPage y BreadcrumbList enlazados mediante identificadores. Identifica proveedor, servicio, audiencia, Madrid, contacto y horario. Sin cifras de rendimiento en el marcado ni valoraciones inventadas.
- Breadcrumb visible Inicio → Servicios → Administradores y comunidades.
- Enlaces locales a los cinco servicios Astro. La nueva página se enlaza desde la navegación y el footer, sin añadir una sexta tarjeta a la sección actual de servicios de la home.

## Composición y reutilización

BusinessServiceHero ofrece un hero B2B con el H1 largo, teléfono, WhatsApp y email. El resumen lateral desktop refuerza la coordinación y se omite en móvil para mantener compacto el primer viewport; esa información permanece en el contenido principal.

ContactChannels organiza los cinco canales sin simular integraciones. CaseTraceability usa una lista semántica con cinco fases, horizontal en escritorio y vertical en móvil, inspirada en BlogSteps y BlogCallout de paginasamedida. También se revisó FeatureCard y se reutiliza su adaptación existente a través de ServicesSection/ServiceItem.

Se reutilizan ServiceLayout, ServiceContentSection, ServiceSteps, BenefitItem, FaqSection, ContactActions, ServicesSection y FinalCta. FinalCta acepta textos y email opcionales y conserva los valores anteriores en las demás páginas. Icon incorpora tres SVG adicionales con el trazo actual.

## Verificación

Build estático de siete páginas: 0 errores, 0 advertencias y 0 hints. Comprobados H1, title, description, canonical, Open Graph, relaciones JSON-LD, IDs únicos y destinos de enlaces y anclas. Navegación hacia la página probada desde Servicios. Revisión visual desktop y móvil a 390 y 320 píxeles sin desbordamiento horizontal; FAQ probada con clic y teclado. Cambios limitados a astro, sin dependencias nuevas ni modificaciones del legacy o paginasamedida.
