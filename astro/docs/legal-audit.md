# Auditoría de las páginas legales

Fecha de revisión: **2 de octubre de 2026**. Alcance: aviso legal, privacidad, cookies, enlaces legales del footer y primera capa del formulario. Este documento recoge decisiones técnicas y documentales; no certifica el cumplimiento integral ni sustituye la revisión jurídica de los puntos pendientes.

**Actualización documental 06/10/2026:** el diagnóstico original se conserva como historial. La retención GA4 y los ajustes de cuenta ya están confirmados; Raiola es el alojamiento efectivo y FormSubmit se mantiene por decisión del titular con riesgo contractual aceptado, no subsanado. El estado vigente y las fuentes reconsultadas figuran en [external-tracking-final-state.md](./external-tracking-final-state.md) y en la nota final de este informe.

## Resultado y límites

Se implementan `/legal/aviso_legal`, `/legal/politica_privacidad` y `/legal/politica_cookies` con `LegalLayout`, `LegalIdentity` y datos identificativos centralizados en `src/data/legal.ts`. Se conservan rutas históricas, títulos y descripciones útiles, canonicals de producción y un único H1. Las páginas permanecen indexables; no se añade JSON-LD sin una necesidad justificada. El contenido legal se muestra completo, sin acordeones, con índice, anclas, fecha, enlaces visibles y header/footer globales.

No se han cambiado IDs, campañas, runtime de consentimiento, eventos de tracking, infraestructura ni contenido de home, servicios, zonas, municipios o blog. No se ha desplegado. El legacy y `paginasamedida` permanecen intactos. La comparación de hashes con el estado anterior confirma que el código de tracking y `ConsentManager.astro` no se han alterado.

**No publicar como si estuvieran resueltos los pendientes de proveedores y cuentas indicados al final.** Especialmente, la información pública de FormSubmit no acredita por sí sola un encargo conforme al artículo 28 RGPD ni las garantías de transferencias. Informar al usuario o pedirle una casilla no resuelve esa carencia.

## Identificación y discrepancias

| Dato | Evidencia y decisión |
| --- | --- |
| Titular | Patrick Martínez Joyeux, confirmado expresamente por el usuario. |
| NIF | 48526621W, confirmado expresamente por el usuario. |
| Domicilio legal | **Calle Cactus, 26 – 28039 Madrid**, confirmado expresamente por el usuario. |
| Nombre comercial | Tu Cerrajero Local; fuente central `src/data/business.ts`. |
| Teléfono | 611 754 389; fuente central del negocio. |
| Correo | info@tucerrajerolocal.com; fuente central `src/data/contact.ts`. |
| Alojamiento futuro | Raiola Networks, confirmado por el usuario; no se presenta como despliegue ya realizado. |
| Correo | Namecheap, confirmado; producto/plan concreto no identificado. |
| FormSubmit | El usuario no conoce haber aceptado o firmado un DPA. No se atribuye un contrato inexistente o no acreditado. |

El aviso y la privacidad legacy tenían Juan Pantoja 21-2, mientras algunos JSON-LD omitían «-2». La discrepancia no se resolvió escogiendo una variante: se solicitó confirmación y el titular facilitó el domicilio nuevo. El domicilio legal no se presenta como tienda, oficina ni lugar de atención al público. No se inventan datos registrales, profesión regulada, colegiación o autorizaciones.

**Fuera de alcance:** permanecen referencias al domicilio antiguo en datos estructurados de otras páginas ya migradas. Se detectan con `rg 'Juan Pantoja' src/data`. Deben revisarse antes de producción de acuerdo con el domicilio confirmado; no se han modificado esas páginas en esta tarea.

## Legacy conservado y sustituido

Se leyeron las tres páginas de `legal/`, el footer y el formulario legacy, además de la implementación Astro y `docs/tracking-consent.md`.

- Del aviso se conservan la identificación verificada, los canales reales, la finalidad informativa del sitio y los apartados pertinentes de uso, propiedad intelectual y enlaces. Se actualizan domicilio, disponibilidad y jurisdicción sin exoneraciones absolutas ni renuncias del consumidor.
- Se eliminan formulaciones generales que confundían navegar con aceptar tratamientos, bases jurídicas indiscriminadas y descripciones de tecnologías que no reflejaban la implementación actual.
- No se hereda una tabla de cookies genérica ni se presenta la web como ecommerce. El formulario solicita una consulta o presupuesto y no formaliza por sí mismo un contrato.
- Privacidad y cookies se reconstruyen desde los flujos actuales y las fuentes oficiales, distinguiendo almacenamiento en el navegador, datos recibidos por los proveedores y comunicaciones conservadas por el negocio.

## Tratamientos y bases jurídicas

| Tratamiento | Datos y finalidad | Base utilizada |
| --- | --- | --- |
| Entregar la web y gestionar seguridad | Datos técnicos de conexión y solicitudes; operación e incidencias. | Interés legítimo, art. 6.1.f; no habilita analítica/publicidad. |
| Presupuesto o servicio solicitado por la persona | Nombre, teléfono/email, mensaje, ubicación e información necesaria; responder y preparar propuesta. | Medidas precontractuales solicitadas, art. 6.1.b. |
| Consultas generales | Datos mínimos de contacto y consulta; responder a quien se dirige al negocio. | Interés legítimo, art. 6.1.f. |
| Contactos facilitados por una administración/comunidad | Contacto e incidencia; coordinar el trabajo. | Interés legítimo limitado a la coordinación, art. 6.1.f. Informar sobre procedencia/finalidad al contactar, conforme al art. 14. |
| Servicio y atención posterior | Contacto, dirección, trabajo contratado y gestión de incidencias. | Contrato, art. 6.1.b; obligaciones legales aplicables, art. 6.1.c. |
| Facturación y deberes fiscales/contables | Identificación y datos fiscales necesarios. | Obligación legal, art. 6.1.c. |
| Reclamaciones y responsabilidades | Información necesaria para atender reclamaciones y defender derechos. | Arts. 6.1.f y 6.1.c según finalidad; bloqueo cuando corresponda. |
| GA4 y Clarity | Navegación, interacción y eventos de contacto sin valores del formulario. | Consentimiento de Analítica, art. 6.1.a RGPD y art. 22.2 LSSI. |
| Google Ads | Atribución y medición publicitaria. | Consentimiento de Medición publicitaria; misma normativa, categoría independiente. |

Las bases no se extienden automáticamente a publicidad comercial. No se implementan newsletters ni decisiones exclusivamente automatizadas con efectos jurídicos. La ponderación del interés legítimo para consultas, seguridad y coordinación debe quedar documentada por el responsable: finalidad, necesidad, expectativas y salvaguardas, no solo una mención a un artículo.

Los derechos informados son acceso, rectificación, supresión, oposición, limitación, portabilidad cuando proceda, retirada del consentimiento y reclamación ante la AEPD. Canal real: email o domicilio legal. No se exige por defecto copia del DNI; información adicional solo ante dudas razonables. Se informa del plazo ordinario de un mes y posibles ampliaciones legales.

### Conservación

- Consultas: criterio de necesidad para responder y dar seguimiento; no se inventa un plazo universal de meses. El responsable debe concretar y aplicar su rutina de eliminación.
- Servicio y responsabilidades: duración de la relación y plazos legales aplicables; bloqueo del art. 32 LOPDGDD cuando corresponda.
- Facturas/documentación: cuatro años tributarios como regla general, con excepciones e interrupciones; seis años mercantiles cuando resulte aplicable. No se aplica indiscriminadamente a todos los mensajes o fotografías.
- FormSubmit: documentación pública anuncia archivo de envíos durante **30 días**; es distinto de la copia en el buzón.
- GA4: opciones estándar de conservación de usuarios/eventos de **2 o 14 meses**. **La configuración efectiva de la propiedad no se ha verificado.** Los informes agregados no siguen necesariamente ese ajuste.
- Clarity: 30 días para grabaciones, hasta 9 meses para favoritas y muestras, según su FAQ. No equivale a duración de cookies.
- Logs de alojamiento/correo y datos publicitarios: dependen del servicio/plan y ajustes reales; no se inventa un plazo único.
- Mensajes guardados por el negocio en email o WhatsApp: criterios de consulta/servicio; no confundir con los plazos técnicos de entrega del proveedor.

## Proveedores y transferencias

| Proveedor | Hallazgo y tratamiento documental |
| --- | --- |
| **FormSubmit / Devro LABS** | El navegador envía contenido del formulario por HTTPS a `formsubmit.co/ajax/info@tucerrajerolocal.com`; el servicio lo remite por correo y documenta archivo de 30 días. Su política pública, efectiva desde 17/01/2019, no permite acreditar suficientemente identidad contractual completa, países, subencargados, contrato art. 28 o mecanismo de transferencia. No se afirma tratamiento exclusivo en la UE ni DPA firmado. Su función de tramitación requiere esclarecer el encargo; no basta su política de privacidad. |
| **Raiola Networks, S.L.** | Proveedor español previsto para el alojamiento. Publica infraestructura en la UE/Madrid. No se deduce que todos los accesos/subproveedores estén necesariamente en España. Incorporar contrato de encargo y condiciones del plan desde la cuenta o soporte. No se acredita aquí su contratación documental ni un despliegue. |
| **Namecheap, Inc.** | Proveedor confirmado del correo. DPA público de 27/09/2021 incorporado mediante términos para servicios cubiertos; contempla Estados Unidos y SCC de 2021, módulo responsable–encargado. Conservar evidencia contractual y confirmar producto. La documentación ubica Private Email en Phoenix, pero **no se atribuye esa ubicación a este buzón sin confirmar que use ese producto**. No se inventa certificación DPF. |
| **Google Analytics 4** | Condiciones de encargado del tratamiento para Analytics. Identificar entidad/condiciones efectivamente aplicables a la cuenta. Posibles transferencias, con DPF para entidades y flujos cubiertos y SCC cuando correspondan. No se afirma residencia exclusiva UE. |
| **Google Ads** | Google publica condiciones entre responsables para el servicio general Ads; no confundir con servicios concretos de encargado. No se han aceptado contratos ni modificado la cuenta. Mecanismos de transferencia según entidad, servicio y cobertura contractual. |
| **Microsoft Clarity** | Sus términos describen responsables independientes; FAQ identifica Microsoft Ireland Operations Limited para clientes UE y transferencias a Microsoft Corporation mediante SCC. Sus fines propios incluyen mejora de productos y usos publicitarios sujetos a opciones aplicables; no describirlo como encargado que solo sigue nuestras instrucciones. Nuestra integración deniega su almacenamiento publicitario. |
| **WhatsApp** | Política EEE efectiva desde 02/07/2026: WhatsApp Ireland Limited; operaciones internacionales y DPF/SCC según destinatario y flujo. No se presupone WhatsApp Business ni se aplican sin evidencia sus términos específicos. Enlace externo voluntario, sin chat incrustado. |
| Profesionales colaboradores / contacto de comunidad | El usuario confirmó previamente que pueden coordinarse trabajos con un colaborador. Solo se informa del acceso necesario a los datos para la intervención; no se promete que quien atiende el teléfono realice siempre el trabajo. Debe concretarse documentalmente el papel de cada participante si corresponde. |

El Marco de Privacidad de Datos UE–EE. UU. figura en las decisiones de adecuación de la Comisión consultadas. No se utiliza el Privacy Shield invalidado ni se afirma que toda empresa estadounidense esté cubierta. Mencionar un proveedor o aceptar cookies **no sustituye** un mecanismo válido de transferencia ni un contrato de encargo cuando sea necesario.

## Implementación real de consentimiento y medición

IDs confirmados y mantenidos: GA4 `G-7Z7DRY8V01`, Ads `AW-11297998145`, Clarity `yreuixuypu`. No se reutilizan IDs legacy ni se inserta un snippet fuera de la arquitectura condicionada.

- Necesarias siempre activas; Analítica agrupa GA4 y Clarity; Medición publicitaria activa Ads. Opcionales desactivadas por defecto, elecciones separadas.
- Sin decisión o rechazo: no se invocan cargas de esos SDK ni pings de medición sin cookies. No es Advanced Consent Mode.
- Aceptar y rechazar al mismo nivel; navegar, hacer scroll o cerrar sin guardar no consiente.
- Google mantiene `ad_personalization` denegado y señales de Google desactivadas; no se implementan remarketing, conversiones mejoradas ni conversiones específicas Ads en esta fase.
- Eventos propios: clic en teléfono, WhatsApp o email e inicio, envío confirmado o error del formulario. No contienen nombre, email, teléfono introducido ni mensaje. Un clic no prueba llamada atendida o servicio contratado.
- Formulario enmascarado en Clarity, sin `clarity.identify` ni User-ID propio. No se presenta el tratamiento del proveedor como completamente anónimo.
- `gclid`, `gbraid` y `wbraid` son parámetros de URL, no cookies. La aplicación no copia ni envía su valor bruto en eventos, etiquetas o almacenamiento propios. Los proveedores autorizados pueden procesar el contexto nativo para atribución; no se promete invisibilidad del identificador para ellos.
- Retirada de una categoría cargada: actualización de preferencias, bloqueo de eventos propios, aviso a proveedor, limpieza accesible y recarga para descargar el SDK. Se informa de posible pérdida de formulario sin enviar. La web no puede borrar datos ya recibidos, cookies de otros dominios o no accesibles.

### Inventario basado en código y documentación

No es una captura certificada del almacenamiento real. Se distingue lo definido en código de lo previsto por el proveedor; no se añade su catálogo completo.

| Elemento | Categoría / responsable técnico | Propósito y duración |
| --- | --- | --- |
| `tcl_consent` | Necesarias, propio | Versión, elección Analítica/Ads y fecha, sin identificador personal. 365 días desde guardado; host actual, `Path=/`, `SameSite=Lax`, `Secure` en HTTPS. No se renueva por visita. Validación de versión/estructura/caducidad. |
| `tcl_consent_blocked` | Necesarias, propio, excepcional | Marca de bloqueo si falla el guardado para no reactivar permisos antiguos; `sessionStorage` de pestaña o respaldo en entrada del historial. No se crea normalmente; se elimina al guardar una decisión válida. |
| `_ga`, `_ga_…` | Analítica, Google, dominio del sitio | Identificador de navegador/sesión. El código solicita `cookie_expires` de 365 días y `cookie_update: false`, frente al valor genérico de dos años de GA4. El navegador puede acortar el plazo. |
| `_clck`, `_clsk` | Analítica, Clarity, dominio del sitio | Identificador y agrupación de sesión; aproximadamente un año y un día, respectivamente, según documentación/código del proveedor. |
| `_cltk` | Analítica, Clarity | Identificación de pestaña en almacenamiento de sesión, no cookie persistente. |
| Familia `_gcl_…` | Medición publicitaria, Google, dominio del sitio | Señales publicitarias; Google publica 90 días como referencia. La configuración local compartida de Google tag solicita 365 días sin renovación; **no se ha verificado qué ajuste aplica efectivamente cada cookie Ads**. |
| `_gcl_ls`, si se usa | Medición publicitaria, Google | Almacenamiento local documentado de clics. Sin expiración automática nativa de localStorage; plazo efectivo no comprobado. No es almacenamiento implementado directamente por nuestra aplicación. |

No se atribuyen automáticamente a esta web cookies de otros dominios ya presentes por servicios ajenos. La política explica el límite y enlaza documentación de proveedores. La cookie de consentimiento no constituye por sí sola un expediente probatorio completo de todos los consentimientos; no se ha añadido un backend de registro ni se afirma que exista.

## Primera capa del formulario

Se sustituye la casilla obligatoria de «aceptar la política» por información visible: responsable, finalidad, bases, proveedores, derechos y enlace ampliado. Responder a un presupuesto solicitado se basa en medidas precontractuales; otras consultas se describen bajo el interés legítimo limitado a responder. La AEPD distingue informar de pedir consentimiento, por lo que no se exige una aceptación innecesaria.

Se elimina `privacy` de tipos, HTML, lectura, validación y payload; no se envía una declaración inventada de consentimiento a FormSubmit. Se mantiene nombre/mensaje y al menos teléfono o email, endpoint, destinatario, honeypot, controles de error, timeout, masking y eventos. Rechazar medición no bloquea el formulario. No se cambia de proveedor ni se hacen envíos reales.

El formulario comunica que FormSubmit tramita el envío y Namecheap presta el correo, con enlace al detalle de transferencias. Esto mejora la información, pero **no subsana el pendiente contractual de FormSubmit**.

## Fuentes oficiales consultadas

Consulta: 02/10/2026. Se verificaron fuentes oficiales y documentación accesible, sin entrar en cuentas privadas ni aceptar condiciones en nombre del titular.

### Normativa y autoridades

- [RGPD, texto oficial](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es): arts. 5, 6, 7, 12–22, 28 y 44–49.
- [LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673): información por capas y bloqueo.
- [LSSI-CE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758): identificación art. 10 y almacenamiento art. 22.2.
- [Protección de consumidores](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555): límites de cláusulas de jurisdicción.
- [AEPD, cláusula informativa y consentimiento](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/6-el-deber-de-informacion/FAQ-0248-sobre-si-el-usuario-tiene-que-dar-consentimiento-a-clausula-de-privacidad).
- [AEPD, guía de cookies](https://www.aepd.es/guias/guia-cookies.pdf): versión pública de mayo de 2024 enlazada en la consulta; igualdad aceptar/rechazar y elección real.
- [AEPD, modelo informativo](https://www.aepd.es/guias/guia-modelo-clausula-informativa.pdf): aparece **en revisión**; no se copian sus ejemplos antiguos de Privacy Shield.
- [AEPD, derechos](https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos): redirige a la información actual de ejercicio de derechos.
- [CEPD, bases jurídicas](https://www.edpb.europa.eu/sme/be-compliant/process-personal-data-lawfully_en): necesidad y ponderación de interés legítimo.
- [AEAT, conservación de facturas](https://sede.agenciatributaria.gob.es/Sede/iva/facturacion-registro/facturacion-iva/obligacion-conservar-facturas.html) y [Código de Comercio, art. 30](https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627#art30).
- [Comisión Europea, decisiones de adecuación](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en): DPF limitado a participantes y flujos cubiertos.

### Proveedores

- FormSubmit: [privacidad PDF, efectiva 17/01/2019](https://formsubmit.co/privacy.pdf), [documentación y archivo de 30 días](https://formsubmit.co/documentation), [AJAX](https://formsubmit.co/ajax-documentation). No confundir con otros servicios de nombre parecido.
- Raiola: [identidad](https://raiolanetworks.com/aviso-legal/), [privacidad](https://raiolanetworks.com/politica-de-privacidad/), [centro de confianza](https://raiolanetworks.com/centro-confianza/). No se heredan menciones antiguas a Privacy Shield.
- Namecheap: [DPA, revisión 27/09/2021](https://www.namecheap.com/legal/universal/data-processing-addendum/), [términos generales](https://www.namecheap.com/legal/universal/universal-tos/), [privacidad](https://www.namecheap.com/legal/general/privacy-policy/), [centros de datos](https://www.namecheap.com/support/knowledgebase/article.aspx/136/22/where-are-your-datacenters-located-how-can-i-request-to-change-the-datacenter/).
- Google: [condiciones de encargado](https://business.safety.google/adsprocessorterms/), [condiciones entre responsables](https://business.safety.google/controllerterms/), [clasificación de servicios](https://business.safety.google/adsservices/), [transferencias](https://business.safety.google/adsdatatransfers/), [privacidad](https://policies.google.com/privacy?hl=es).
- Google, almacenamiento: [cookies GA4](https://support.google.com/analytics/answer/11397207?hl=es), [configuración de cookies](https://developers.google.com/tag-platform/security/guides/customize-cookies), [tecnologías/cookies](https://policies.google.com/technologies/cookies?hl=es), [conversión y `_gcl_ls`](https://support.google.com/tagmanager/answer/7549390?hl=en), [retención GA4](https://support.google.com/analytics/answer/7667196?hl=en). Consultar documentación de Tag Manager no significa que se haya instalado GTM.
- Clarity: [términos](https://clarity.microsoft.com/terms), [FAQ](https://learn.microsoft.com/en-us/clarity/faq), [cookies](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies), [constantes del código oficial](https://github.com/microsoft/clarity/blob/master/packages/clarity-js/types/data.d.ts), [privacidad Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- WhatsApp: [política EEE, efectiva 02/07/2026](https://www.whatsapp.com/legal/privacy-policy-eea). No se presupone la aplicación de condiciones Business.

## Pendientes antes de producción

1. **FormSubmit — bloqueo documental:** obtener identidad contractual, condiciones de encargo art. 28, países/subencargados y garantías de transferencia aplicables. Si no puede acreditarse, decidir otro mecanismo/proveedor antes de poner este formulario en producción. No se ha cambiado el proveedor en esta tarea.
2. **Contratos y planes:** incorporar contrato Raiola, identificar producto Namecheap y condiciones incorporadas a la cuenta, verificar entidades/contratos de Google y Clarity y mecanismos aplicables a cada flujo. Una página pública no acredita por sí sola la contratación efectiva.
3. **Retención:** confirmar ajuste de la propiedad GA4 y reflejarlo en Privacidad; concretar conservación/eliminación de consultas, logs, publicidad y copias. Verificar procedimientos de derechos y bloqueo.
4. **Almacenamiento y red:** completar inspección manual real de Network/Application en un navegador con herramientas disponibles, para todas las combinaciones de consentimiento, y comprobar expiración efectiva de cookies Ads y posibles elementos adicionales. Esta auditoría no sustituye esa prueba por observaciones del DOM.
5. **Domicilio en schema:** revisar referencias antiguas en datos de otras páginas antes de producción, sin tratar el domicilio nuevo como establecimiento abierto al público. Se ha respetado la restricción de no modificar esas páginas aquí.
6. **Formulario:** una vez resuelto el punto documental, comprobar activación del destinatario y recepción mediante prueba controlada autorizada. No se ha enviado correo real para esta tarea.
7. **Revisión jurídica:** validar ponderaciones, roles de colaboradores, información art. 14, contratos/transferencias y plazos aplicables al negocio concreto. No hay nuevos datos identificativos del titular pendientes: nombre, NIF y domicilio están confirmados por él, no verificados contra registros oficiales.

## Validación realizada

- `npm run build`: **0 errores, 0 warnings, 0 hints**; 183 archivos comprobados y 58 páginas generadas. Última ejecución: 02/10/2026, 16:53:54.
- `node --test tests/*.test.mjs`: **62/62 pruebas correctas**, incluidas 18 de formulario; las respuestas de envío son simuladas, no correo real.
- Auditoría del HTML generado para las tres legales y Contacto: H1 único, IDs sin duplicados, canonicals de producción, enlaces internos/anclas resolubles y sin localhost permanente. Las legales no añaden schema.
- Revisión manual de las tres páginas legales en escritorio 1440 px y móviles 390/320 px: lectura, índice, jerarquía y sin scroll horizontal. Primera capa del formulario revisada también en esos tamaños.
- Teclado: enlace de índice con Enter, apertura del diálogo real de cookies, tabulación, cierre con Escape y devolución del foco al botón que abrió el panel.
- Botones de Configurar cookies en página y footer abren el único gestor existente; rechazo de las dos categorías guardado; no se observaron SDK de proveedores insertados en el DOM con esa elección.
- Con rechazo: campos y envío disponibles, errores locales al intentar formulario vacío, enlace de error que lleva el foco al nombre; privacidad y proveedores llevan a sus rutas/anclas. Teléfono, WhatsApp y email mantienen destinos correctos. No se realizaron llamadas, mensajes ni envíos reales.
- Consola del navegador: sin errores ni warnings en las verificaciones finales.
- **Limitación:** la superficie del navegador disponible permite UI/DOM y consola, pero no inspección de Network ni del almacén de cookies. No se afirma haber comprobado tráfico cero o expiraciones efectivas mediante esas herramientas. Se mantienen como pendiente explícito.

Archivos de lógica tocados únicamente para retirar la casilla innecesaria: `src/scripts/contactForm.ts` y `src/utils/contactSubmission.ts`; pruebas ajustadas en `tests/contactSubmission.test.mjs`. El footer solo cambia sus tres rutas legales a enlaces internos. El resto son páginas/componentes legales y documentación.

## Nota de resolución — 04/10/2026

**Cerrado el pendiente 5: domicilios antiguos en JSON-LD.** La revisión posterior de los datos estructurados retiró las referencias al domicilio anterior. No se sustituyeron por Calle Cactus, 26 ni se presentó el domicilio legal como tienda, oficina o establecimiento abierto al público. Se mantienen la cobertura y los datos geográficos generales que corresponden al servicio. El texto original del pendiente se conserva arriba como registro histórico.

Este cierre afecta exclusivamente a la inconsistencia de domicilios (F20 de la auditoría técnica). No resuelve ni presupone la decisión semántica sobre cómo representar el negocio sin establecimiento visitable (F16), los contratos con proveedores ni el pendiente de FormSubmit. La ronda técnica de esta fecha no cambia las páginas legales ni la identidad del negocio.

## Nota de actualización — 06/10/2026: cuentas, proveedores y políticas

El titular confirma GA4 con retención de eventos y usuarios de **14 meses**, reinicio por nueva actividad para datos de usuario, Signals/User-ID/datos proporcionados por usuarios sin utilizar y personalización desactivada. Confirma los ajustes Ads/Clarity detallados en [tracking-consent.md](./tracking-consent.md). Las referencias anteriores a una retención GA4 pendiente son históricas y quedan sustituidas por esta confirmación. Los 14 meses no son la duración de cookies.

Raiola Networks es el proveedor efectivo de alojamiento y Namecheap el de `info@tucerrajerolocal.com`. Siguen sin acreditarse aquí los contratos/planes concretos, las condiciones aplicables a cada cuenta, plazos de logs/backups y procedimientos de eliminación/derechos. No se deducen esos datos de las páginas comerciales de los proveedores.

**FormSubmit:** el titular decide mantenerlo para este lanzamiento con bajo volumen de consultas y finalidad de respuesta/presupuesto, sin marketing ni perfiles. Se registra como **riesgo contractual/documental conocido y aceptado por el titular, pendiente de acreditación o sustitución futura**. No se dispone de DPA acreditado ni se ha localizado uno público suficiente en las fuentes oficiales reconsultadas; no se afirma que no pueda existir o que el proveedor incumpla el RGPD. La aceptación del riesgo no acredita un contrato ni las garantías pendientes. La retención declarada de envíos sigue siendo 30 días, distinta de la copia en el buzón. La recepción real permanece pendiente.

Privacidad y Cookies reflejan estos hechos, masking Equilibrado, la distinción entre cookies por defecto y permiso `consentv2`, la retención documentada de Clarity y el fallback necesario `tcl_consent_signal`. No se atribuye al masking una ocultación total ni se presenta una referencia de caducidad como observación del almacenamiento real. Se mantiene la excepción F07: no cargar Ads/Clarity en contacto.

**PR04 cerrado a nivel de cuenta; PR03 parcialmente documentado; PR05 Network/Application sigue pendiente.** El estado preciso de PR06, comparación del artefacto y validación final se recogen en [external-tracking-final-state.md](./external-tracking-final-state.md). Aviso Legal no presenta una contradicción causada por estos ajustes y permanece intacto. No se han tocado formulario, proveedores del runtime, IDs, schema, routing ni cuentas remotas. No se ha enviado correo ni desplegado.
