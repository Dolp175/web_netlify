# Primera página de servicio: apertura de puertas

## Fuente y conservación SEO

- Fuente completa: `servicios/apertura_de_puerta.html`, más `navbar.html` y `footer.html` cargados por jQuery en el legacy.
- Ruta: `/servicios/apertura_de_puerta`, sin extensión ni barra final.
- Title: `Apertura de puerta en Madrid`.
- Descripción: `Apertura de puerta en Madrid servicio proporcionado por Tu Cerrajero Local.`
- Canonical: `https://tucerrajerolocal.com/servicios/apertura_de_puerta`.
- Se conservan también las metas author, keywords y title secundario del legacy.
- El legacy no tenía H1: su H2 «APERTURA DE PUERTAS MADRID» pasa a H1 con capitalización normal. Sus tres H3 principales pasan a H2; los nombres de los métodos pasan de negrita a H3.
- Tras la revisión editorial, se conserva la información útil de cobertura, horario, métodos, posible sustitución de piezas y contacto. Se resumen la introducción promocional y las instrucciones técnicas; el original queda como referencia en `doorOpening.ts`. La ampliación está en `doorOpeningGuide.ts`: casos habituales, guía para solicitar el servicio y recomendaciones.
- El legacy no tenía FAQs. La versión enriquecida organiza información existente en tres preguntas prácticas sobre daños, cambio de cerradura y contacto fuera de horario. No se añade FAQPage ni se copian las FAQs de la home.
- JSON-LD ProfessionalService conservado íntegramente: nombre, teléfono, email, URL, dirección Juan Pantoja 21, Madrid 28039, España, horario todos los días 07:00–24:00 y referencia remota al logo. No se copia ningún archivo de imagen.
- No se añaden garantías, precios, marcas ni plazos. Se retiran de la presentación la estimación inferior a 30 minutos y los absolutos promocionales. La apertura sin daños se explica como una posibilidad dependiente del caso, coherente con el apartado legacy de apertura con rotura.
- Contacto, presupuesto, teléfono, WhatsApp, email, servicios, zonas, municipios, blog y páginas legales permanecen accesibles. Solo Apertura de puertas pasa a ruta local en los datos compartidos; los demás destinos siguen en producción.

## Referencias visuales

- En la ampliación: `FeatureCard.astro` para los casos, `BlogSteps.astro` para la guía, `BeneficioItem.astro` para consejos y el acordeón de «Proceso de trabajo» de la home para FAQ. PlatformCard se revisó, pero su estructura de precios y comparativas no encajaba.

- `paginasamedida/src/pages/servicios/ads.astro`: jerarquía de hero interior y acciones de contacto.
- `paginasamedida/src/components/BlogSteps.astro`: marcador lateral y bloque de texto; adaptado a métodos alternativos, sin numeración, fotos o sombras.
- Revisados también Layout, BeneficioItem, los patrones CTA/FAQ y el footer. Se reutilizan los componentes ya adaptados de Tu Cerrajero Local para cabecera, iconos, acciones, CTA final y footer.

## Composición flexible

`ServiceLayout` proporciona exclusivamente el documento SEO, cabecera, contenido mediante slot y footer. No impone secciones, orden, FAQs ni número de bloques.

`ServiceHero`, `ServiceContentSection`, `ServiceMethods`, `ServiceCases`, `ServiceSteps` y `RelatedServices` se pueden combinar de forma independiente. Se reutilizan BenefitItem, ServiceItem, FaqSection y FinalCta; FaqSection admite una introducción específica sin cambiar la home. La página decide su composición y sus datos están en `src/data/doorOpening.ts`. Otras páginas deben analizar su propio legacy antes de elegir componentes.

El formulario FormSubmit del footer legacy no se duplica: se usa el footer nuevo y se mantiene el acceso a la página real de contacto y al correo. Tampoco se trasladan Bootstrap, jQuery, Popper, imágenes decorativas o el banner de cookies del legacy. No se añaden formularios ni tracking.

## Validación

Build estático y comprobación Astro sin errores ni advertencias; comparación de title, descripción, canonical y JSON-LD contra el HTML legacy. La comparación literal de párrafos correspondía a la primera migración y ha sido sustituida por la revisión editorial descrita arriba. Ruta sin extensión comprobada con Astro Preview; revisión visual desktop y mobile. El servidor Python simple usado anteriormente no resuelve rutas sin extensión; usar `npm run preview` para esta comprobación.
