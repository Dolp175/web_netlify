# Amaestramiento de bombillos: análisis y composición

## Legacy revisado

Fuente: `servicios/amaestramiento_de_bombillos.html` completo, con navegación y footer que el legacy carga mediante jQuery.

- Title exacto: `Amaestramiento de bombillos Madrid`.
- Description exacta: `Servicio de amaestramiento de bombillos proporcionado por Tu Cerrajero Local en Madrid.`
- Canonical y ruta conservados: `https://tucerrajerolocal.com/servicios/amaestramiento_de_bombillos`.
- Conservados meta title secundario, author y keywords.
- JSON-LD ProfessionalService sin cambios: nombre, teléfono, email, URL, horario todos los días 07:00–24:00, dirección Juan Pantoja 21, Madrid 28039 ES y referencia remota al logo. No se copian fotografías.
- No había H1. El H2 principal se convierte en H1 específico; se mantienen como H2 los temas «Qué es» y «Cuándo utilizar». Comunidades, oficinas y hogares pasan de H4 a H3 dentro de las tarjetas.
- No había FAQs propias. Las preguntas nuevas organizan información real del cuerpo: permisos diferenciados, accesos comunes y privados, sustitución de puerta común y contacto fuera de horario.

## Contenido y matices

Se conservan llave maestra, varios accesos, llaves limitadas por usuario, comunidades con portal/garaje/trastero, oficinas por áreas y hogares con acceso principal/trasero/garaje/cobertizo. Los locales se agrupan con oficinas dentro del contexto de negocio del legacy. Se mantienen presupuesto sin compromiso, teléfono, WhatsApp, email y atención fuera de horario por mensaje.

La explicación separa igualamiento (varios bombillos con la misma llave) de amaestramiento (llaves con conjuntos distintos de permisos). La jerarquía general/grupo/individual es un ejemplo conceptual de oficinas, no una instalación real ni una promesa de acceso universal.

Se retiran garantías absolutas de seguridad, rapidez y reducción de pérdidas. La conservación de llaves al sustituir un bombillo común queda condicionada a la configuración y compatibilidad. No se explican técnicas de fabricación o manipulación, ni se añaden precios, marcas, plazos o certificaciones.

## Arquitectura

- Reutilizados ServiceLayout, ServiceHero, ServiceContentSection, ServiceCases, ServiceSteps, BenefitItem, RelatedServices, FaqSection y FinalCta, además de cabecera y footer.
- Nuevo KeyHierarchy: árbol CSS con los iconos SVG existentes, texto visible, listas anidadas y figcaption. En móvil se apilan las ramas conservando su relación con la llave general.
- ServiceHero admite icono key y un tamaño opcional para títulos largos. ServiceSteps admite columnas. RelatedServices distribuye tres elementos en tres columnas desktop. Sus valores por defecto conservan las composiciones anteriores.
- Los patrones ya adaptados de FeatureCard, BlogSteps y BeneficioItem de paginasamedida se reutilizan. También se revisó BlogComparison, sin copiar su esquema de pros/contras, que no encaja con una jerarquía de accesos.
- El contenido específico reside en masterKey.ts y masterKeyGuide.ts. Cada página decide qué bloques utilizar y en qué orden.

La navegación, tarjetas y footer enlazan ahora a la ruta local de amaestramiento. Reparación y cerraduras inteligentes siguen en producción; no se migran.

## Verificación

Build estático con cero errores, warnings e hints. Metadatos y JSON-LD comparados con legacy; H1 e IDs únicos; anclas y enlaces internos contrastados con archivos existentes. Verificación visual desktop y móvil (390 y 320 píxeles), sin desbordamientos horizontales. FAQ probada por clic y teclado. Legacy y paginasamedida permanecen intactos.
