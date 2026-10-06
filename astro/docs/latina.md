# Latina: auditoría y migración

## Alcance y legacy

Se revisa íntegramente `zonas/latina.html` y se aplica `astro/AGENTS.md`. Hortaleza y Ciudad Lineal son las únicas referencias de páginas para el nivel visual y editorial. Se reutilizan componentes existentes sin modificar esas páginas, el legacy ni `paginasamedida`.

| Campo | Valor literal conservado |
| --- | --- |
| URL histórica | `/zonas/latina` |
| Title | `Cerrajero La Latina` |
| Meta description | `Tu Cerrajero Local en La Latina.` |
| Canonical | `https://tucerrajerolocal.com/zonas/latina` |
| Meta title auxiliar | `Cerrajero en La Latina\| Tu Cerrajero Local` |
| Keywords | `cerrajero La Latina, apertura de Puertas, cambio de Cerraduras, reparación de cerraduras, cerrajero,` |
| Autor | `Tu Cerrajero Local` |

El H1 original «Tu Cerrajero Local en La Latina» pasa al solicitado «Cerrajero en Latina». Los H2 editoriales eran «Protegemos todos los Barrios de La Latina» y «Tu Cerrajero de Confianza en La Latina»; el teléfono también aparecía como H2 en la cabecera. Los siete H3 locales nombraban Los Cármenes, Puerta del Ángel, Lucero, Aluche, Campamento, Cuatro Vientos y Las Águilas; se conservan todos como encabezados de cobertura. El cierre «Estamos a tu servicio» se convierte en un CTA específico.

El legacy ofrecía apertura de puertas, cambio de cerraduras y mantenimiento de sistemas de seguridad; la reparación ya aparecía en los metadatos y en la oferta general. La página prioriza apertura, cambio y reparación de cerraduras. La revisión preventiva queda como una recomendación secundaria cuando el cierre empieza a funcionar de forma irregular, limitada a cerraduras y sistemas de cierre: no se amplía a alarmas u otros servicios no documentados. Se mantiene la atención a viviendas y negocios y la revisión de cerraduras de portales se vincula al servicio comunitario ya existente en el proyecto.

Los textos antiguos sobre diversidad, vitalidad, tranquilidad y comunidad no aportaban información de contratación. Se eliminan expresiones absolutas como «manejarlo todo», «siempre disponibles» y garantías genéricas de seguridad. «Somos tus vecinos y amigos» no se convierte en una afirmación de sede o presencia permanente. No había FAQ, precios, tiempos de llegada ni trabajos locales documentados.

Se mantienen el enlace editorial de presupuesto `/presupuesto/contacto`, el teléfono 611 754 389, WhatsApp y el horario diario 7:00–24:00. La navegación compartida conserva los destinos reales de servicios, zonas, municipios, blog y páginas legales mediante rutas internas.

El `ProfessionalService` del legacy conserva íntegramente nombre, logo, teléfono, correo, horario semanal, URL y dirección del negocio: Juan Pantoja 21, Madrid 28039, ES. Se reutiliza el proveedor compartido existente; esta dirección no representa una oficina en Latina. Se añaden relaciones coherentes con `AdministrativeArea`, `Service`, `WebPage` y `BreadcrumbList`, siguiendo la arquitectura vigente.

No se trasladan la fotografía decorativa, Bootstrap, jQuery, Popper, Font Awesome ni el antiguo banner/script de cookies. No se añade tracking ni nuevas dependencias.

## Geografía comprobada

Fuentes de consulta interna; no se muestran enlaces documentales externos en la landing:

- [Plan municipal del distrito de Latina, apartado 5.1](https://www.madrid.es/UnidadesDescentralizadas/ZonasVerdes/TodoSobre/PlanInfraestructuraVerdeYBiodiversidad/PlanesDistrito/PlanesZonasVerdesDistrito/10%20Latina.pdf): distingue el distrito de Latina de la zona popular de La Latina, situada en Centro. La FAQ resuelve esa posible confusión y enlaza el servicio en Centro. Los metadatos históricos se mantienen literalmente por petición del usuario.
- [Plano municipal del distrito, octubre de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Distritos/Distritos%20en%20cifras%20barrios/10-Latina/Distrito10Latina.pdf): confirma los siete barrios. El plano emplea «Águilas»; se conserva «Las Águilas», denominación del legacy también utilizada en [comunicación municipal de 2026](https://diario.madrid.es/blog/notas-de-prensa/almeida-anima-a-los-vecinos-de-latina-a-seguir-construyendo-el-distrito-en-su-50-aniversario/).
- [Relación municipal de distritos colindantes](https://www.madrid.es/UnidadesDescentralizadas/EducacionyJuventud/CentrosEducativosMunicipales/EscuelasInfantilesMunicipales/Admision/Distritos%20colindantes.pdf): Moncloa-Aravaca, Centro, Arganzuela y Carabanchel. Se respetan sus rutas históricas, incluida `/zonas/moncloa`.
- [Estudio municipal de necesidades sociales de Latina, 2019](https://www.madrid.es/UnidadesDescentralizadas/DistritoLatina/Actividades/Ficheros/ESTUDIO%20NECESIDADES%20SOCIALES%20LATINA%202019.pdf): Batán dentro de Lucero.
- [Estudio sociológico municipal de barrios PIBA, 2019](https://www.madrid.es/UnidadesDescentralizadas/UDGParticipacionCiudadana/Publicaciones_Fondo_Documental/Estudio_Sociologico_Barrios_PIBA/Estudio_PIBA_2019_I.pdf): Caño Roto comprende ámbitos de Los Cármenes y Lucero. No se atribuye exclusivamente a uno de ellos ni se presenta como un octavo barrio administrativo.

## Composición y diferenciación

La cobertura abre el contenido: siete barrios, dos nombres de zona útiles y los cuatro distritos colindantes en un mismo bloque. Después aparecen tres opciones principales: apertura, cambio y reparación de cerraduras. La reparación tiene el protagonismo correspondiente en el hero, el índice, el H2 de servicios, su tarjeta y los datos estructurados. El amaestramiento y las cerraduras inteligentes se integran en un apunte breve, con compatibilidad condicionada; no se añaden dos bloques genéricos para alargar la página.

Las dos FAQ tratan la confusión Latina/La Latina y la revisión de cerraduras de portales. La segunda integra administradores/comunidades y contacto. No se repite un proceso de tres pasos, el envío de fotos ni consejos sobre llaves por obligación.

Hortaleza da prioridad a incidencias y separa mejoras; Ciudad Lineal reúne cinco tarjetas de servicios. Latina combina cobertura y distritos próximos y utiliza solo tres tarjetas principales, con reparación de cerraduras como tercer servicio. La mención breve a la revisión preventiva y la FAQ comunitaria conservan el contenido útil del legacy sin presentar el mantenimiento como servicio principal. Esta corrección editorial mantiene la estructura y el diseño existentes. No copia las FAQs de las otras páginas ni añade particularidades locales ficticias.

Componentes reutilizados sin cambios: `ServiceLayout`, `LocalHero`, `ServiceContentSection`, `NeighborhoodCoverage`, `CoverageGroup`, `ServiceItem`, `FaqSection`, `FinalCta` e `Icon`. No se crea ningún componente nuevo ni generador de distritos. La composición y el CSS mínimo de distribución pertenecen únicamente a esta página.

## Validación

- `npm run build`: 85 archivos comprobados, 0 errores, 0 warnings y 0 hints; 17 páginas estáticas generadas.
- Metadatos principales idénticos al legacy y todos los campos originales del proveedor JSON-LD conservados. Un único H1 y 13 identificadores sin duplicados.
- 65 destinos únicos revisados: 17 rutas con salida Astro y 41 rutas legacy existentes. Todas las anclas tienen destino. Sin URLs locales permanentes ni enlaces externos documentales; el único destino web externo de navegación es WhatsApp.
- Las páginas pendientes de migración, como Contacto y Moncloa-Aravaca, conservan sus rutas legacy. No se afirma que estén disponibles dentro de esta vista previa Astro ni se crean sustitutos fuera del alcance.
- Revisión visual a 1440, 390 y 320 píxeles, sin desbordamiento horizontal. Se prueban las tres anclas del índice y el acordeón con teclado, incluido el cierre del otro ítem al abrir una pregunta.
- Navegación real comprobada hacia reparación de cerraduras, administradores de fincas y Carabanchel.
- Trece párrafos de más de 95 caracteres comparados con Hortaleza y Ciudad Lineal: ninguna copia literal ni similitud superior al 82 %. La revisión editorial independiente no encuentra incidencias.
- Solo se añaden los datos de Latina, su página y este documento. Los archivos existentes y el contenido/enlaces de las otras 16 páginas no cambian. `git diff --check` sin incidencias.
