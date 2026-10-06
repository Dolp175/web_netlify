# Migración municipal secuencial

Orden autorizado: Alcobendas, Alcorcón, Fuenlabrada, Leganés, Móstoles, Torrejón de Ardoz, Rivas-Vaciamadrid, Pozuelo de Alarcón, Las Rozas, San Sebastián de los Reyes.

Getafe permanece intacto. Las páginas deciden su composición; `MunicipalLayout` comparte únicamente metadata, schema y el envoltorio. El CSS optativo no genera bloques. No se migran artículos ni páginas fuera de esta lista.

## Repertorio revisado

Astro: MunicipalityHero, ServiceSpotlight, CoverageDirectory, ServiceCases, ServiceComparison, ServiceAssessment, PropertyServiceList, AccessMethods, KeyHierarchy, ContactChannels, ServiceAdvice, pasos, FAQ y CTA.

Referencia de solo lectura `paginasamedida`: FeatureCard, BeneficioItem, BlogCards, BlogComparison, BlogCallout, BlogSteps; panel de contacto, timeline de software y grids de soluciones de IA. Se adaptan jerarquías y composición, no degradados, promesas, contenido ni JavaScript de esa web.

## 1. Alcobendas

- Ruta `/municipios/alcobendas`; title, description y canonical legacy conservados. ProfessionalService mantiene los datos comerciales válidos, sin domicilio privado ni sede ficticia municipal.
- Conservado: llaves perdidas, dentro o rotas; cambios tras mudanza; viviendas y empresas; atención directa, presupuesto y horario. No había FAQ ni barrios.
- Descartado: 30 minutos, equipo propio, precios bajos/competitivos, máxima seguridad, apertura universal sin daños, automóviles, mejores marcas y artículos de 2023.
- Enfoque: apertura frente a cambio programado, reparación contextual y accesos compartidos. Hero con banda de contacto, dos paneles, grupos de cobertura y filas por tipo de inmueble. Sin timeline de Getafe.
- Cobertura: cuatro distritos (Centro, Norte, Urbanizaciones, Empresarial), agrupando Valdelasfuentes/Fuentelucha y La Moraleja/El Soto/Arroyo de la Vega. Fuentes oficiales en el archivo de la página. Próximos: San Sebastián de los Reyes y Paracuellos de Jarama, con rutas legacy reales.
- Comprobado: desktop 1440, móvil 390, sin overflow; ancla de cobertura y navegación a apertura. H1 único, canonical, schema, IDs, rutas y ausencia de claims prohibidos. Build 0 errores, 0 warnings.

## 2. Alcorcón

- Ruta `/municipios/alcorcon`; title, description y canonical históricos conservados; schema con proveedor real y área municipal.
- Conservado: aperturas por llaves dentro, perdidas o rotas; cambio tras mudanza/pérdida; viviendas, locales y oficinas; contacto, horario y presupuesto. Sin barrios ni FAQs legacy.
- Descartado: promesas de 30 minutos, apertura universal sin daños, equipo propio, precios bajos, mejores marcas, automóviles y artículos antiguos.
- Enfoque: apertura y reparación incipiente; comparación bombillo/cerradura; coordinación de comunidades en tres pasos. Hero dividido, panel asimétrico, comparativa, pasos B2B y cobertura al final: no repite la secuencia de Getafe/Alcobendas.
- Geografía: selección de siete barrios y zonas del PMUS municipal de 2025; próximos Móstoles, Leganés y Fuenlabrada, colindantes y con rutas legacy.
- Validado en desktop 1440 y móvil 390, sin overflow; ancla y servicio de apertura comprobados. H1, canonical, IDs, schema y enlaces correctos; build final 0 errores, 0 warnings.

## 3. Fuenlabrada

- `/municipios/fuenlabrada`, metadata y canonical históricos conservados. Se mantienen casos de llaves perdidas/dentro, atascos, mudanzas, viviendas y negocios y datos comerciales actuales.
- Se eliminan promesas de 30 minutos, calidad/seguridad absolutas, precios bajos, equipo propio, automóviles y enlaces editoriales obsoletos.
- Composición: cabecera editorial clara, tabla de situaciones/valoración/posibilidades (ServiceAssessment), dos opciones de organización de accesos y comunidades integradas en callout. No añade un proceso de contratación repetido.
- Cobertura por seis agrupaciones municipales vigentes, sin confundir cada agrupación con un barrio individual. Fuentes: juntas municipales y guía educativa de febrero 2026; próximos Leganés/Getafe/Parla comprobados en plan municipal 2025–2030.
- Revisión editorial final; desktop 1440 y móvil 390 sin overflow; ancla y navegación a amaestramiento correctas. H1, canonical, IDs, schema y enlaces verificados. Build final 0 errores, 0 warnings.

## 4. Leganés

- `/municipios/leganes`, title/description/canonical conservados. Recupera aperturas por pérdida/olvido/rotura, cambios tras mudanza, instalaciones para vivienda/oficina y atención directa con presupuesto.
- Descarta 30 minutos, equipo propio, superioridad/seguridad absolutas, precios competitivos, automóviles y artículos de 2023.
- Cobertura inicial de siete barrios/zonas, incluida La Fortuna como parte de Leganés. Fuentes: comunicación municipal 05/03/2026 y juntas municipales. Próximos: Getafe, Alcorcón, Fuenlabrada.
- Composición: masthead oscuro sin lateral, cobertura antes de servicios, PropertyServiceList por tipo de puerta, estudio de cerradura inteligente con consulta lateral. FAQ sobre llaves del portal y apertura/cambio conjuntamente. Sin proceso añadido.
- Nuevo PlaceList: lista insertable, dos/tres columnas, sin imponer clasificación geográfica ni sección fija.
- Desktop 1440 y móvil 390 sin overflow, ancla y enlace a inteligentes probados. SEO/IDs/schema/enlaces correctos; build 0 errores y 0 warnings.

## 5. Móstoles

- `/municipios/mostoles`, metadata/canonical conservados. Mantiene aperturas por pérdida/olvido/rotura, sustitución tras mudanza, vivienda/oficina y presupuesto previo; schema empresarial válido.
- Descarta tiempos prometidos, apertura universal sin daños, precios bajos, seguridad absoluta, equipo propio, automóvil y artículos caducados.
- LocalServiceLinks ofrece apertura destacada en fila y reparación/sustitución debajo; cobertura amplia con PlaceList; bloque asimétrico de coordinación del portal y organización de accesos. FAQs específicas sobre bombillo tras apertura y consulta sin modelo elegido.
- Cobertura actual de SEIS distritos (Centro, Norte–Universidad, Sur–Este, Oeste, Coimbra–Guadarrama, Sur), contrastada con las juntas vigentes: se descartan guías antiguas de cinco. Próximos seleccionados: Alcorcón y Arroyomolinos.
- Segunda lectura editorial corrigió tres formulaciones. Desktop 1440/móvil 390 sin overflow; ancla y ruta a Alcorcón probadas; SEO/schema/IDs/enlaces comprobados. Build 0 errores, 0 warnings.

## 6. Torrejón de Ardoz

- `/municipios/torrejon-de-ardoz`, metadata y canonical históricos conservados. Aperturas y cambios por pérdida, mudanza y avería; viviendas/negocios, presupuesto y horario.
- Descarta tiempos, equipo propio, apertura universal sin daños, superlativos, precios bajos, automóvil y artículos antiguos.
- Hero claro con navegación lateral; apertura editorial y reparación destacada; tres columnas para anular llaves/amaestrar/acceso digital; proceso horizontal de cuatro pasos. B2B integrado en cobertura, sin repetir gran tarjeta comunitaria.
- Barrios y zonas: Centro, Veredillas, Juncal, Zarzuela, Mancha Amarilla, Soto del Henares, Parque Cataluña. Fuente municipal 07/04/2026: https://www.ayto-torrejon.es/noticia/nota-de-prensa/del-20-de-abril-al-19-de-junio-un-total-de-10-colegios-publicos-de-torrejon
- Próximos: San Fernando de Henares y Paracuellos de Jarama; límites en https://www.ayto-torrejon.es/ciudad/situacion . No se enlaza Alcalá al no existir ruta legacy.
- Desktop 1440/móvil390 sin overflow, ancla y reparación probadas. SEO/enlaces/schema/IDs correctos; lectura editorial hecha; build final 0 errores, 0 warnings.

## 7. Rivas-Vaciamadrid

- URL histórica `/municipios/rivas`, title/description/canonical conservados. Mantiene aperturas, cambios tras pérdida/mudanza, vivienda y negocio, horario y presupuesto.
- Descarta tiempos, equipo propio, apertura universal sin daños, superlativos, precios bajos, automóvil y artículos antiguos.
- Cobertura primero; barrios Oeste/Centro/Este diferenciados de zonas como La Luna, Covibar, Pablo Iglesias, Rivas Futura y Casco Antiguo. Referencia municipal de presupuestos participativos 2026 en el código. Vecinos Arganda, Mejorada y San Fernando, contrastados con la memoria municipal de ordenación de junio de 2025.
- ServiceSpotlight destaca aquí cambio de cerradura; AccessMethods explica móvil/código/huella de forma condicional, con FAQ de acceso remoto y amaestramiento. Comunidad integrada en nota, sin proceso repetido.
- Ajuste acotado del CSS municipal para que los enlaces de tarjeta no subrayen párrafos completos; no afecta a Getafe ni a componentes originales.
- Desktop1440/móvil390 sin overflow; ancla y servicio de inteligentes probados. Lectura editorial, SEO, schema, IDs y enlaces correctos. Build 0 errores, 0 warnings.

## 8. Pozuelo de Alarcón

- `/municipios/pozuelo-de-alarcon`, metadata y canonical conservados. Recupera aperturas por pérdidas/olvidos/roturas, cambios tras mudanza y cerrajería para vivienda, oficina y negocio; presupuesto y contacto.
- Descarta equipo propio, 30 minutos, servicio «de élite», precios bajos, seguridad absoluta, automóviles y artículos desactualizados. Legacy sin barrios ni FAQs.
- Hero dividido; dos tratamientos de puerta (incidencia y cambio programado); cobertura intermedia; composición asimétrica de amaestramiento/acceso digital y coordinación de finca. Sin añadir otro proceso de contratación.
- Zonas verificadas: Pozuelo Pueblo, Estación, Avenida de Europa, Húmera, Somosaguas, Prado de Somosaguas y Ciudad de la Imagen. No se presentan como siete barrios oficiales. https://www.pozuelodealarcon.org/tu-ciudad/zonas-de-pozuelo-de-alarcon
- Majadahonda, Boadilla y Alcorcón son próximos con rutas legacy: https://www.pozuelodealarcon.org/tu-ciudad/acerca-de-pozuelo/medio-fisico . No se incorpora Aravaca como parte del municipio.
- Desktop1440/móvil390 sin overflow; ancla y servicio B2B comprobados. Metadata/schema/H1/IDs/enlaces correctos. Build 0 errores y 0 warnings.

## 9. Las Rozas

- `/municipios/las-rozas`; title/description/canonical históricos. Retiene aperturas, llaves perdidas/rotas/dentro, sustitución tras mudanza y servicio a viviendas/oficinas/negocios, horario, contacto y presupuesto.
- Descarta 30 minutos, aperturas universales sin daños, equipo propio, seguridad máxima, precios bajos, vehículos y referencias de 2023. Legacy sin zonas ni FAQs.
- Cabecera clara sin lateral; PropertyServiceList como filas de trabajos; TerritoryGroups por Centro/Norte/Sur; KeyHierarchy explica un ejemplo de amaestramiento. Administración integrada en callout y acceso inteligente tratado en FAQ. No repite el proceso ni el gran panel B2B.
- Fuentes municipales /distritos-y-movilidad/distrito-centro, /distrito-norte y /distrito-sur de lasrozas.es: Casco urbano, La Marazuela, Las Matas, El Cantizal, Molino de la Hoz, Monte Rozas y Parque Empresarial. Solo se enlaza Majadahonda, colindante con ruta existente; no se fuerza una lista de tres.
- Revisión editorial independiente aplicada a dos titulares. Desktop1440/móvil390 sin overflow, esquema legible; ancla y amaestramiento comprobados. H1/schema/canonical/IDs/enlaces válidos. Build final 0 errores y 0 warnings.

## 10. San Sebastián de los Reyes

- `/municipios/san-sebastian-de-los-reyes`; title/description/canonical históricos conservados, con schema coherente y sin sede municipal inventada.
- Recupera tres situaciones legacy: llaves dentro, perdidas o rotas; cambios programados, vivienda/negocio, horario y consulta mediante formulario.
- Descarta 30 minutos, equipo propio, precio competitivo como promesa, seguridad absoluta, apertura universal sin daños, vehículos y enlaces de 2023.
- Hero oscuro sin lateral; CoverageDirectory al principio; tres casos de llave con enlaces a distintos servicios; instalaciones programadas en nota; portales/oficinas con alternativas de acceso a la derecha. Sin timeline repetido ni gran card azul de comunidad.
- Cobertura verificada en fuentes municipales vigentes: Casco antiguo, Los Arroyos, Dehesa Vieja, Tempranales, Rosa Luxemburgo, Fuente del Fresno y Club de Campo. Lista de barrios y urbanizaciones, no siete distritos. Fuentes principales en el código; Rosa Luxemburgo en https://asociaciones.ssreyes.org/agenda-de-actividades/-/calendarsuite/event/9709273/kR77isaVt31h . Se enlazan Alcobendas y Paracuellos, colindantes con ruta real.
- Desktop1440/móvil390 sin overflow; ancla y servicio de cambio comprobados. H1/metadata/schema/IDs/enlaces correctos. Build 0 errores y 0 warnings.

## Sistema y comprobación final

- Componentes nuevos: MunicipalMasthead (cabecera editorial con lateral opcional y banda de contacto), TerritoryGroups (agrupaciones territoriales libres) y PlaceList (lista insertable de cobertura). Nuevo MunicipalLayout comparte solo metadata/schema y envoltorio, sin imponer bloques. municipal.css aporta estilos optativos y composiciones, no una plantilla de municipios.
- Se reutilizan de Getafe MunicipalityHero, ServiceSpotlight y CoverageDirectory; además, comparativas, filas de servicios, tabla de valoración, pasos, métodos de acceso, diagrama de llaves, FAQs y CTA del repertorio existente. No se obliga a usarlos todos ni en el mismo orden.
- Los diez legacy eran próximos entre sí y no aportaban barrios ni FAQs: la diferenciación procede de cobertura verificada, agrupaciones territoriales correctas y distintas formas de explicar servicios reales; no se atribuyen perfiles económicos o sociales ni inmuebles característicos sin fuente.
- Variación real: hero dividido/editorial claro/oscuro; cobertura inicial/intermedia/final; servicios en paneles, filas, tabla o jerarquía 1+2; B2B integrado en texto, nota o panel; procesos solo cuando aportan; esquema de llaves solo en Las Rozas. Cada página conserva su composición independiente.
- Hashes comparados con el estado al iniciar esta tanda: ningún archivo previo de src/docs, legacy o fuentes de paginasamedida modificado ni eliminado. Getafe y los componentes originales permanecen idénticos.
- Validación conjunta de las diez páginas más Getafe: un H1, IDs únicos, metadata histórica retenida, canonical correcto, schema parseable, anclas válidas y destinos internos existentes en Astro o legacy. Sin URLs permanentes de localhost ni claims prohibidos en las páginas nuevas.
- Las rutas conservadas hacia contacto/blog/legal y municipios ajenos a la tanda siguen perteneciendo al legacy; no se han migrado ni añadido a la vista previa exclusivamente Astro. No se cambia infraestructura para mezclarlas.
- Getafe comprobado de nuevo en desktop y móvil: sin overflow, navegación interna y CTA final con teléfono, WhatsApp y horario correctos.
- Ninguna decisión humana bloqueante. No se despliega a producción ni se inicia otro municipio.
- Resultado definitivo: `npm run build` comprueba 126 archivos con 0 errores, 0 warnings y 0 hints; genera 39 páginas estáticas, de las que 10 son los municipios de esta tanda. Revisión editorial de San Sebastián aplicada antes del último build.
