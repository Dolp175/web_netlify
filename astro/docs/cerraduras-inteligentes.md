# Cerraduras inteligentes: análisis y composición

## Fuentes y SEO

Revisado completo `servicios/cerraduras_inteligentes.html`, incluida la navegación y el footer que carga el legacy.

- Title exacto: `Cerraduras inteligentes Madrid`.
- Description exacta: `Instalación de cerraduras inteligentes servicio proporcionado por Tu Cerrajero Local en Madrid.`
- Canonical y ruta: `https://tucerrajerolocal.com/servicios/cerraduras_inteligentes`.
- Conservados author, keywords, meta title secundario y JSON-LD ProfessionalService completo, incluidos contacto, horario y dirección. El logo permanece como referencia remota en el marcado, sin migrar imágenes.
- El legacy no tenía H1; el nuevo H1 es «Cerraduras inteligentes en Madrid». Se conservan los temas de funcionamiento, ventajas e inconvenientes y servicio de instalación y mantenimiento.
- No había FAQ propia. Las respuestas se fundamentan en el texto legacy y en la FAQ real «¿Instaláis cerraduras inteligentes?» del index.html, que también respalda viviendas turísticas y códigos temporales.

## Contenido y matices

Se conservan acceso móvil, códigos, huella, mención de voz y reconocimiento facial, Bluetooth/Wi-Fi/Z-Wave, gestión remota, monitorización, alertas y cierre automático. Todas las funciones quedan condicionadas al modelo, conexión y configuración; no se presentan como prestaciones universales ni como catálogo de un producto concreto.

Se mantienen los aspectos de compatibilidad con puerta/dispositivos, coste inicial y mantenimiento, baterías, seguridad de red y evaluación del bombillo de doble embrague como alternativa mecánica. Se evitan las promesas absolutas del texto anterior sobre no perder nunca las llaves, apertura garantizada o funcionamiento perfecto.

La nueva composición incorpora casos de uso, una valoración de la instalación, pasos para solicitar el servicio y un esquema de control de accesos. No añade marcas, precios, plazos, garantías, compatibilidades o certificaciones.

El contenido principal legacy no tenía enlaces editoriales. Se conservan contacto, teléfono, WhatsApp, servicios y navegación mediante los componentes compartidos. Los servicios relacionados son cambio, reparación y amaestramiento, con sus rutas Astro existentes.

## Componentes y referencias

- Reutilizados ServiceLayout, ServiceHero, ServiceContentSection, ServiceCases, BenefitItem, ServiceSteps, RelatedServices, FaqSection y FinalCta, con cabecera, footer e iconos actuales.
- AccessMethods adapta la jerarquía icono/título/texto de FeatureCard.astro de paginasamedida a una banda con separadores y SVG propios, sin tarjetas flotantes.
- AccessControlDiagram muestra Móvil/Código → Cerradura inteligente → Tu puerta. Es un esquema conceptual accesible, sin controles ficticios, datos simulados ni JavaScript. Su composición responde al espacio disponible mediante una container query.
- También se revisaron PlatformCard, BlogComparison, BlogSteps y BlogCallout. Se aprovechan los pasos ya adaptados a ServiceSteps y el acento lateral de BlogCallout para la nota de respaldo mecánico.
- ServiceHero amplía únicamente su tipo de icono permitido con smart-lock, sin cambiar los valores por defecto, estilos o resultado de las páginas previas.
- Datos específicos en smartLock.ts y smartLockGuide.ts. No se modifican las otras páginas, los listados compartidos ni el proyecto de referencia.

## Verificación

Build estático de seis páginas con cero errores, advertencias e hints. Title, description, canonical, metadatos adicionales y JSON-LD comparados con el legacy. H1 e IDs únicos, anclas y enlaces internos contrastados con archivos existentes. Revisión visual desktop y móvil a 390 y 320 píxeles, sin scroll horizontal. Acordeón probado con clic y teclado; contraste del nodo central corregido. Sin nuevas dependencias.
