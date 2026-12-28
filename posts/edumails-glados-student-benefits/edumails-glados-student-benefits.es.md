---
title: "Guía de beneficios oficiales con correos educativos de universidades chinas: GitHub Student Pack, JetBrains, Azure y Alibaba Cloud"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "Recopilación de beneficios oficiales que aún se pueden obtener con correos edu.cn de universidades chinas y el GitHub Student Pack (revisado en diciembre de 2026): aclarando qué se puede solicitar directamente con el correo y qué requiere sí o sí el GitHub Student Pack, con un extra sobre la verificación de dominios swot, cambios en Zed/Cursor/Copilot, descuentos educativos de Apple y diferencias con Unity/Tuanjie Engine."
image: ""
tags:
  - Tutorial práctico
  - Beneficios oficiales para estudiantes
  - Correo educativo
  - GitHub
  - Servicios en la nube
category: Tutoriales y guías
draft: false
alias: ""
lang: es
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

Lo cierto —y bastante realista— es que muchos estudiantes se graduarán sin tener la más mínima idea de que ya contaban con un correo educativo gratuito en sus manos.

Normalmente en China todo se hace con códigos de verificación por SMS, así que si no te complicas mucho con la computadora, puede que ni sepas si tienes un correo normal (de hecho, con solo tener QQ abierto ya tienes una dirección `QQ号@qq.com` lista para usar, y también puedes echarle un ojo a mi artículo de divulgación [[email-guide|Introducción a los correos electrónicos]]), y mucho menos se te ocurriría explorar el portal de información de tu universidad.

Sin embargo, la gran mayoría de las universidades asignan a sus estudiantes un correo `@xxx.edu.cn` en su sitio oficial o portal del campus inteligente. Sirve para recibir avisos del día a día y, de paso, para certificar un montón de herramientas de desarrollo y académicas del extranjero.

El orden que a mí me resultó más práctico es: primero recuperar el correo de la escuela, verificar si el dominio está limpio, y luego ir a por los dos más útiles: el GitHub Student Pack y JetBrains. Más adelante, si te hace falta un servidor, almacenamiento en la nube o vas a comprar algún dispositivo Apple, vuelves aquí y buscas el apartado correspondiente.

Si quieres ver una lista más completa, también puedes darte una vuelta por esta [recopilación general de beneficios para correos educativos](https://nav.edumails.cn) armada por otros. Este post mezcla dos cosas: por un lado, mi historial de lo que ya solicité y usé en su momento, y por el otro, el estado actual de las cosas tras volver a verificar los sitios oficiales hace poco.

La primera versión la escribí el 27 de junio de 2026, y esta última revisión la hice el **25 de diciembre de 2026**. Las políticas para estudiantes cambian muy rápido; este artículo solo garantiza el estado de las cosas el día de mi verificación, así que cuando vayas a reclamar algo, fíjate siempre en la web oficial y en la página de pago del momento.

La sección de GLaDOS que mantengo abajo es solo el registro de lo que obtuve antes; no garantizo que sigan ofreciendo el mismo plan. En cuanto a las herramientas que ya cerraron o recortaron beneficios durante este tiempo, como Zed, Cursor o Copilot Student Pro, también te lo detallo directamente abajo.

Este post sirve como puerta de acceso general, pero los pasos detallados para configurar cada cosa por separado los he dividido en artículos individuales aquí al lado:

- **Cuotas de IA y configuración**: [[anyrouter-sharedchat-cc-switch-student-guide|Cómo gestionar las cuotas oficiales de IA, AnyRouter, SharedChat y cc-switch durante la universidad]]
- **Un servidor en Japón con Azure**: [[azure-students-100-credit-guide|Cómo conseguir 100 dólares y crear un VPS en Japón desde el navegador o con PowerShell]]
- **Cupón de 300 yuanes de Alibaba Cloud**: [[aliyun-student-300-voucher-guide|En qué gastar los 300 yuanes para estudiantes sin desperdiciar el cupón]]
- **El plan gratuito de Cloudflare**: [[cloudflare-free-tier-developer-guide|Qué servicios de Cloudflare puedes usar gratis como desarrollador]]
- **Dominios gratuitos y dominios del Student Pack**: [[free-domain-and-web-community|Cómo conseguir un dominio gratis para tu blog y conocer a otros blogueros]]

## Antes de empezar: Recupera tu correo y, de paso, verifica si el dominio de tu universidad está limpio

Conseguir el correo no tiene mayor ciencia: entra al portal de información de tu universidad o campus inteligente, busca "correo de estudiante" y actívalo con tu matrícula para iniciar sesión. De paso, descárgate el informe de estatus estudiantil (en chino e inglés) de CHSI (学信网) y guárdalo en tu computadora. Hoy en día, los sitios extranjeros se han vuelto muy astutos; muchas veces no les basta con un simple correo de verificación y te rechazan de primeras, pidiéndote constantemente que subas documentos que lo prueben.

Pero una vez que tengas el correo, no te lances a registrarte a lo loco en todos lados. Primero ve a GitHub y revisa el repositorio [JetBrains/swot](https://github.com/JetBrains/swot), busca si el sufijo de tu universidad está en el [directorio de universidades de China edu.cn (lib/domains/cn/edu)](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu), y dale una mirada a la [lista de bloqueados por abuso (abused.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) y a la [lista de suspendidos (stoplist.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt). Un montón de promociones para estudiantes en el extranjero usan este repositorio directamente como su lista blanca de universidades.

Si resulta que el correo de tu escuela fue sobreexplotado por antiguos alumnos o revendedores de cuentas y acabó en la lista negra, las cosas que podrás conseguir con la simple verificación automática por correo se reducirán drásticamente. Toparse con esto es, la verdad, para echarse a llorar (sad).

Si de verdad está en la lista negra, todavía hay formas de esquivarlo. Tanto JetBrains como GitHub Education tienen canales de revisión manual: subes tu informe de CHSI y una foto nítida de tu credencial de estudiante, esperas unos días y obtendrás la licencia igual. Si sospechas que tu escuela fue bloqueada por error, también puedes enviar un PR al repositorio `swot` o mandar un correo a soporte técnico preguntando.

## A finales de 2026 varios beneficios ya cambiaron, no pierdas el tiempo con guías viejas

Por cierto, un aviso: muchas de esas guías de hace uno o dos años en internet ya no sirven para nada. Yo mismo lo comprobé a finales de 2026 y varios de los antiguos beneficios ya cerraron o sufrieron recortes importantes. Por ejemplo, el plan de estudiantes de Zed lo aproveché gratis durante un año con un crédito mensual de 10 dólares para el Agent y autocompletado ilimitado, pero después de que falsos estudiantes lo saquearan por completo, suspendieron las nuevas solicitudes (puedes ver los detalles en [zed.dev/education](https://zed.dev/education)). Menos mal que el editor en sí es gratuito, así que puedes seguir programando si configuras tu propia API Key o un Agent local.

Cursor tuvo el mismo destino: la promoción para conseguir un año de Pro gratis a través de SheerID cerró a finales de junio de 2026, así que ahora como mucho puedes esperar a pescar algún código de evento del campus. Además, Copilot Student Pro en realidad ya no existe; pasó a llamarse GitHub Copilot Student. El autocompletado de código sigue estando cubierto, pero ya no te permite cambiar al modelo premium que quieras como antes; ahora se asigna automáticamente y con un límite de cuota. Canva Pro tampoco está en la lista del Student Pack, y el crédito de DigitalOcean también ha cambiado; cuando vayas a reclamarlos, mejor fíjate en la página del día (guiño, guiño).

## Consigue primero el GitHub Student Pack y JetBrains

[GitHub Student Developer Pack](https://education.github.com/pack) sigue estando a la cabeza de la lista.

De por sí te otorga GitHub Pro, pero lo más importante es que un montón de valiosos beneficios de socios colaboradores están vinculados a él. Si no pasas este filtro, no podrás reclamar nada más. Eso sí, últimamente la verificación de `.edu.cn` en China es más estricta que antes, por lo que recomiendo alinear bien tu comprobante de estudios en inglés de CHSI, tu nombre real y tus datos de ubicación antes de enviarlo, e intentar que te lo aprueben a la primera.

La licencia para estudiantes del paquete completo de [JetBrains](https://www.jetbrains.com/community/education/#students) (IDEA, PyCharm, WebStorm, CLion, Rider, GoLand, etc.) es completamente gratuita mientras sigas estudiando. Si tu correo no está en la lista negra de `swot`, el proceso toma solo unos minutos. Si el dominio de tu universidad tiene problemas, haz clic directamente en la opción para autorizar mediante vinculación con tu cuenta de GitHub, o bien elige "Official Document" para subir tu comprobante de CHSI y saltarte la restricción del dominio.

## Distingue qué puedes solicitar directamente con tu `.edu.cn` y qué requiere obligatoriamente el GitHub Student Pack

La versión de Azure para estudiantes y el paquete completo de JetBrains son geniales en este sentido: se pueden conseguir solicitándolos directamente con el correo de la escuela o bien a través del Student Pack.

Notion Plus, Autodesk, Figma y Shapr3D básicamente también se pueden solicitar directamente en sus páginas oficiales usando el correo educativo junto con un comprobante de estudios. Además, en la tienda de Microsoft en China puedes obtener un 10 % de descuento directo al comprar una Surface.

But with Termius Pro la historia es totalmente distinta: no puedes solicitarlo directamente; tienes que pasar primero por el GitHub Student Pack y luego iniciar sesión vinculando esa cuenta para que te den la versión gratuita.

Heroku, MongoDB, Codespaces, Camber, el primer año de dominio `.me` con Namecheap, 1Password y esos cursos online asociados son exactamente iguales: todo está integrado en el Student Pack, así que pasar primero el filtro de GitHub es el camino más sencillo.

Aquí he preparado una tabla de referencia rápida según la vía de acceso; dale un vistazo antes de reclamar para saber qué camino tomar:

| Proyecto | Solicitud directa con `.edu.cn` en China | GitHub Student Pack | CHSI / Identidad escolar | Estado real actual |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students (100 USD/año)                           | Sí                | Sí           | —                | 18 años o más, no requiere tarjeta, ambas vías disponibles           |
| Paquete completo de JetBrains                                          | Mientras el dominio no esté en la lista negra de `swot` | Sí (vinculando cuenta)         | Sí (revisión manual)           | El más estable, si falla se sube el informe de CHSI               |
| Notion Education (Plan Plus)                               | Sí                | Sí           | —                | Sube a plan Personal Plus con correo educativo, subida de archivos ilimitada        |
| Comunidad educativa de Autodesk (Maya/CAD/Fusion)                         | Sí                | —            | Con informe de CHSI          | Renovación anual, gratis mientras sigas estudiando              |
| Figma Education / Shapr3D Education                                | Sí                | —            | Con credencial o comprobante de estudios       | Figma se ha vuelto estricto últimamente en China; saca fotos muy claras       |
| Tienda Microsoft China / Microsoft 365                                 | Según convenio de la escuela           | —            | —                | 10% de descuento habitual en Surface, etc., con correo educativo en la tienda de China |
| Termius Pro & Team                                     | No                | **Obligatorio vía Pack** | —                | Excelente cliente SSH multiplataforma, pero no acepta el correo directamente       |
| Heroku / MongoDB / Codespaces / Camber                 | No                | **Obligatorio vía Pack** | —                | Todo está vinculado en la página del Pack               |
| Namecheap `.me` / Name.com / 1Password / Sentry / Cursos online asociados | No                | **Obligatorio vía Pack** | —                | Todos son beneficios de socios del Student Pack                   |
| Cupón de 300 RMB de Alibaba Cloud                                           | Soportado en algunos accesos            | —            | Verificación de CHSI vía Alipay         | El descuento real solo se confirma en la página de pago                  |
| OSCA Alliance Cloud de la CAS (1 TB)                                       | Sí                | —            | Soporta inicio de sesión CARSI      | Compatible con S3, se puede montar como disco en Windows       |
| Descuentos educativos de Apple y Apple Music                               | —                 | —            | UNiDAYS / CHSI vía Alipay | Precios educativos habituales de Apple; regalos extra en la temporada de regreso a clases          |

## Aclara los créditos de servicios en la nube: cuáles son montos en efectivo y cuáles son cuotas mensuales

Los siguientes elementos son los que verifiqué en sus páginas oficiales en octubre de 2026. Para Azure y Alibaba Cloud solo tienes que hacer la verificación tú mismo; Heroku, MongoDB, Codespaces y Camber forman parte del GitHub Student Pack.

| Proyecto | Acceso de reclamo | Qué ofrece | Validez y renovación | Fíjate bien antes de reclamar |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students                                                                                                            | Correo escolar directo o Student Pack    | 100 USD de crédito en servicios de Azure                          | 12 meses, renovable si sigues estudiando           | 18 años o más, universidad de tiempo completo; sin tarjeta de crédito       |
| [Alibaba Cloud Yungong Kaiwu](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | CHSI / Correo universitario    | Cupón exclusivo para estudiantes de 300 RMB                                 | Uno cada 12 meses durante tu etapa estudiantil, válido por 1 año | Solo aplica a ciertos productos, agrégalos al carrito y mira la página de pago        |
| Heroku                                                                                                                        | Solo con GitHub Student Pack | 13 USD mensuales de crédito en la plataforma                               | 24 meses consecutivos, expira a fin de mes si no se usa       | Requiere tarjeta de crédito o débito válida; se cobrará directamente si te excedes       |
| MongoDB Atlas                                                                                                                 | Solo con GitHub Student Pack | 50 USD de crédito en Atlas, incluye beneficios de certificación                      | Válido por 90 días tras generar el código de canje         | Requiere tarjeta de crédito o PayPal; no son 200 USD en efectivo |
| GitHub Codespaces                                                                                                             | Solo con GitHub Student Pack | Plan Pro con 180 horas-núcleo mensuales + 20 GB-mes de almacenamiento            | Se restablece mensualmente                   | Una máquina de 2 núcleos rinde unas 90 horas; almacenamiento aparte     |
| Camber Student                                                                                                                | Solo con GitHub Student Pack | 40 h de CPU, 5 h de GPU, 50 GB de almacenamiento y 50 mensajes de Agent al mes | Disponible mientras estudies, ver consola          | No se garantiza ningún modelo de GPU en específico             |

Todos estos son créditos para deducir costos de servicios, no se pueden retirar en efectivo y, para renovarlos al vencimiento, tendrás que volver a verificar tus credenciales; no se renovarán solos de forma automática.

### Azure: 100 USD al año, la opción más tranquila sin vincular tarjeta

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) es, en mi opinión, el primero que deberías reclamar: no requiere vincular una tarjeta de crédito y te da 100 dólares para gastar en la mayoría de los servicios de Azure durante 12 meses.

Eso que se suele decir de "100 dólares al año" significa, para ser más exactos, que puedes volver a verificar tu estatus de estudiante año tras año para renovarlo; no es que te depositen automáticamente otra ronda de dinero al expirar.

De acuerdo con los [términos oficiales](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/), debes tener al menos 18 años, estar inscrito en una institución de educación superior a tiempo completo y pasar la verificación con tu correo escolar o el Student Pack. Cuidado de no hacer clic por error en "Azure for Students Starter", que es otra historia diferente y no incluye estos 100 dólares.

Viene de perlas para correr una API pequeña, entregar tareas de clase o practicar despliegues en la nube. Sin embargo, hay restricciones de regiones y cuotas; no pienses que vas a poder levantar cualquier GPU o usar libremente los modelos de pago del Marketplace. Una vez agotado el crédito, la suscripción se detendrá automáticamente, a menos que decidas cambiar manualmente a la modalidad de pago por uso.

Los steps detallados para solicitarlo, las especificaciones gratuitas para no meter la pata y cómo abrir una pequeña instancia en la región de Japón, los dejé explicados en el [[azure-students-100-credit-guide|Tutorial del servidor Azure para estudiantes]], con opciones tanto por interfaz web como por PowerShell.

## Cosas del GitHub Student Pack que vale la pena reclamar de paso

Todo lo siguiente está incluido en el [GitHub Student Developer Pack](https://education.github.com/pack). Una vez aprobado tu acceso, solo tienes que ir a la página de socios y activarlos uno por uno.

### 1. Termius Pro y otras herramientas útiles

- **Termius Pro & Team**: El cliente SSH que más utilizo para conectarme a mis instancias de Alibaba Cloud y Azure. Tiene una interfaz impecable y sincroniza la configuración de hosts y claves entre múltiples dispositivos de forma cifrada. Te lo recuerdo una vez más: **no puedes solicitarlo directamente en su web con un correo `.edu.cn`; es obligatorio iniciar sesión vinculando el GitHub Student Pack**.
- **GitHub Copilot Student**: Como mencioné antes, la antigua versión Pro ya no existe; lo que queda ahora es autocompletado de código ilimitado junto con una pequeña cuota de chat con modelos automáticos, lo cual sigue siendo bastante práctico para resolver tareas y armar estructuras de proyectos.
- **Dominio gratis el primer año con Namecheap / Name.com**: Te permite conseguir un dominio `.me` o con ciertas extensiones específicas gratis durante el primer año, con SSL incluido. El segundo año se renueva a precio normal; si no quieres preocuparte por los costos de renovación, también puedes usar subdominios gratuitos (de lo que hablaré por separado más adelante).
- **Sentry y 1Password**: Si estás desarrollando webs o apps y quieres monitorear errores en producción, puedes llevarte Sentry de paso. 1Password también te ofrece uno o dos años en el plan personal, que incluye gestión de claves SSH; al reclamarlo, presta atención a la configuración de renovación al vencimiento.
- **Plataformas de cursos interactivos asociadas**: FrontendMasters (6 meses de desarrollo frontend), Educative (6 meses con acceso a más de 70 cursos prácticos), DataCamp (3 meses de ciencia de datos y Python) y Boot.dev (3 meses de backend y DevOps). Actívalos únicamente cuando de verdad tengas tiempo libre para estudiar, no los actives todos de golpe al inicio del semestre para que luego se venzan sin usar.

### 2. Heroku: 13 USD al mes, no te dan 312 USD de golpe

Para acceder al [acceso de estudiantes y preguntas frecuentes de Heroku](https://www.heroku.com/github-students), primero debes pasar la validación del Student Pack y tener al menos 18 años.

El crédito es de 13 dólares al mes durante 24 meses, lo que suma un máximo de 312 dólares. Lo que no consumas en el mes se pierde a fin de mes, no se acumula para el siguiente y tampoco se puede volver a solicitar. El crédito empieza a contar desde el día 1 del mes en que te lo aprueban, así que es más conveniente solicitarlo a inicios de mes.

Sirve para cubrir los dynos Eco / Basic de la propia Heroku, Postgres y Key-Value Store; los complementos de pago de terceros no están incluidos. Requiere asociar una tarjeta bancaria válida y, si te excedes de la cuota, te cobrarán de verdad. Es ideal para correr un backend ligero, pero no es de esos servicios que reclamas y te olvidas.

### 3. MongoDB: 50 USD de crédito para base de datos, no lo confundas con un saldo de 200 USD

El [acceso para estudiantes de MongoDB](https://www.mongodb.com/students) también va de la mano con el GitHub Student Pack. Esos 50 dólares son para crédito en la base de datos Atlas, no para servidores en la nube.

En la página dice que tiene un valor de 200 dólares, pero en realidad consiste en 50 dólares de crédito en Atlas más el derecho a un examen de certificación valorado en 150 dólares. Además, para presentar la certificación primero debes completar la ruta de aprendizaje correspondiente; no es que te den el título nada más reclamar el cupón. Para canjearlo debes vincular una tarjeta o PayPal, y tienes 90 días desde que se genera el código para asociarlo a tu organización. Para las tareas escolares normales, fíjate primero si el clúster gratuito M0 es suficiente; si te alcanza, no tengas prisa por cambiar a un clúster de pago.

### 4. Codespaces y Camber: Entornos en la nube con cobro por uso

El plan Pro que se detalla en la [explicación de facturación de Codespaces](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) incluye 180 horas-núcleo mensuales y 20 GB-mes de almacenamiento, y se desbloquea directamente con el Student Pack.

Ojo, las horas-núcleo no son horas reloj: abrir un entorno de 2 núcleos durante 1 hora consume 2 horas-núcleo (rinde unas 90 horas), uno de 4 núcleos consume 4 horas (45 horas en total), y uno de 8 núcleos consume 8 horas (22.5 horas en total). Al apagarlo se detiene el consumo de cómputo, pero los entornos que dejes guardados siguen ocupando almacenamiento. Recuerda hacer un `git push` al terminar de programar y borrar los entornos que ya no uses. Si no tienes vinculada una tarjeta, el servicio se detendrá automáticamente si excedes el límite, sin cargos inesperados.

Los [beneficios estudiantiles de Camber](https://education.github.com/pack#cambercloud) están más enfocados en análisis de datos y experimentos de IA, ofreciendo al mes 40 horas de CPU, 5 horas de GPU, 50 GB de almacenamiento y 50 mensajes de Agent. Las especificaciones de las tarjetas gráficas y el factor de conversión se rigen en tiempo real por la [documentación de Camber](https://docs.cambercloud.com/) y lo que muestre la consola.

## Descuento educativo de Apple y un par de menciones rápidas

En cuanto a hardware, es muy raro que las grandes marcas en China ofrezcan precios reducidos permanentes para estudiantes durante todo el año; la Tienda Educativa de Apple es de las pocas excepciones que mantiene este tipo de promociones a largo plazo.

Puedes realizar la verificación en el sitio web oficial a través de UNiDAYS o CHSI con Alipay; también sirve llevar tu credencial de estudiante a una tienda física (Apple Store). Con esto, puedes ahorrarte desde unos cientos hasta más de mil yuanes en Macs y iPads durante todo el año, y el AppleCare+ también tiene descuento. Si coincide con la temporada de "Regreso a clases" entre julio y septiembre, a menudo regalan unos AirPods o un Apple Pencil de extra. Por cierto, la versión para estudiantes de Apple Music cuesta solo unos 6 RMB al mes, con el mismo catálogo que la versión individual, ideal para quienes escuchan mucha música.

En cuanto a CARSI, los portales de software original de cada escuela y los boletos de tren con descuento de 12306, son cosas que casi todo el mundo conoce, así que solo las menciono de pasada. Si estás en casa durante las vacaciones y necesitas descargar artículos académicos, búscalo mediante CARSI sin tener que conectarte a la VPN de tu universidad; si vas a instalar Office o MATLAB, fíjate primero si tu escuela cuenta con licencias originales, y recuerda realizar la validación anual de 12306 mediante CHSI.

## No actives todos estos créditos de golpe; elige un proyecto pequeño para ponerlos a prueba

No hace falta que te dejes deslumbrar por eso de que "vale cientos de dólares" y reclames todos los cupones temporales el mismo día. Lo ideal es definir primero un objetivo pequeño e ir pidiendo solo lo que vayas necesitando:

- **Crear un blog personal o página de portafolio**: Súbelo a Cloudflare Pages siguiendo el [[astro-mizuki-blog-from-zero|Tutorial de blog minimalista]] y configúrale un [[free-domain-and-web-community|Dominio gratuito]] (por cierto, el antes popular DNSHE recortó recientemente la cuota para cuentas nuevas y añadió una opción de pago para actualizar a permanente; si quieres una alternativa totalmente gratuita, puedes revisar el `dpdns.org` de DigitalPlat, is-a.dev o ClouDNS, he actualizado todos los detalles en el post de dominios gratuitos).
- **Si tu computadora no da para más o necesitas programar en un dispositivo temporal**: Levanta una máquina de 2 núcleos en GitHub Codespaces y apágala en cuanto termines.
- **Si tus tareas escolares requieren un backend ligero y base de datos**: Para la base de datos usa primero el plan gratuito M0 de MongoDB Atlas o el crédito de 50 USD; para el backend, recurre a Azure (que no te pide tarjeta) o a Heroku manteniéndote bajo el límite de los 13 USD al mes.
- **Si quieres tener corriendo servicios autohospedados las 24 horas**: Levanta una pequeña máquina virtual con el [[aliyun-student-300-voucher-guide|Cupón de 300 RMB de Alibaba Cloud]] o el [[azure-students-100-credit-guide|Crédito para estudiantes de Azure]], y para ver qué servicios correr puedes revisar la [[2c2g-server-service-index|Lista de servicios para servidores pequeños]].

## Redes y servidores

[GLaDOS](https://glados.space/register) y su [acceso educativo](https://glados.one/console/education)

GLaDOS Education ofrece:
1. Si eres estudiante o docente de bachillerato a universidad (en China), puedes obtener de forma gratuita el Plan Educativo de GLaDOS por 360 días.
2. Si eres estudiante o docente de una facultad de medicina (en China), puedes obtener gratis el Plan Pro de GLaDOS por 360 días.
3. Si eres estudiante fuera de China continental, puedes obtener gratis el Plan Educativo de GLaDOS por 14 días (los correos edu.kg también aplican).
4. Esta promoción es de un único uso.
5. Soporta hasta 3 dispositivos activos, con un límite mensual de hasta 100 GB de tráfico. Se clasifica como servidores económicos (no optimizados para contenido en streaming), no desbloquea Netflix y no incluye funciones avanzadas.

Para registrarte puedes usar este código de invitación: `JZELF-GSULR-G5LFS-BD1S4`.

Si decides pagar por algún servicio, puedes ingresar mi código de descuento `AMIYADESI` al pasar por caja; obtendrás un 10 % de descuento si pagas con Alipay.

El cupón de 300 RMB del [Acceso para estudiantes de Alibaba Cloud](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) no es dinero en efectivo, ni se puede usar para descontar cualquier tipo de producto.

Si quieres comprar ECS, Servidores Ligeros, API de Bailian o Wuying, agrégalos primero al carrito de compras y fíjate en la página de pago.

Mis tropiezos reales y las distintas alternativas recomendadas las escribí en [[aliyun-student-300-voucher-guide|Qué puedes comprar con el cupón de 300 RMB para estudiantes de Alibaba Cloud]].

Si tu web es únicamente para publicar proyectos escolares, documentación o portafolios, usa primero [GitHub Pages](https://pages.github.com/) o [Cloudflare Pages](https://pages.cloudflare.com/); si ves que te queda corto, recién ahí ponte a trastear con servidores.

## OSCA Alliance Cloud: Almacenamiento en la nube para universidades e instituciones científicas

Además del Student Pack, también puedes echarle un ojo a [OSCA Alliance Cloud](https://user-ocloud.ihep.ac.cn/). Se trata de un proyecto de almacenamiento en la nube de carácter público y sin fines de lucro de la Open Science Computing Alliance (OSCA), operado y mantenido por el Centro de Computación del Instituto de Física de Altas Energías de la Academia China de Ciencias (IHEP, CAS). Ofrece almacenamiento y acceso a datos multisitio para universidades e instituciones de investigación científica. Es totalmente compatible con S3, lo que permite administrar archivos mediante interfaz web o conectarse con herramientas S3, adaptándose muy bien a las necesidades de almacenamiento de proyectos académicos y datos de investigación científica.

Regístrate y envía tu solicitud en el [acceso de usuario](https://user-ocloud.ihep.ac.cn/); si tu escuela soporta la autenticación unificada de CARSI, también puedes iniciar sesión a través de ella. Una vez aprobada tu cuenta, podrás ver y utilizar los recursos asignados. El registro, inicio de sesión y la demostración de uso se detallan en la [Guía rápida oficial](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html); la capacidad disponible y las condiciones de uso específicas dependerán de la información publicada en tu cuenta y en la plataforma.

### Cómo usar 1 TB: Dividirlo en dos buckets de 512 GB

En mi caso, lo que recibí fue una **cuota total de 1 TB**, asignando 512 GB a cada bucket; puedes crear dos buckets para mantener el espacio dividido. Al crearlos, dirígete a "Lista de buckets" (桶列表) en la consola web, haz clic en "Crear bucket" (创建桶), introduce un nombre y establece la cuota en 512 GB; luego, repite el mismo procedimiento para el segundo bucket.

Ten en cuenta que el nombre del bucket no se puede modificar una vez creado. Los nombres solo pueden contener letras minúsculas, números y guiones, y el sistema les añadirá el prefijo de tu ID de usuario. Al momento de montarlos, asegúrate de copiar el **nombre completo del bucket** tal como se muestra en la consola.

He montado cada uno de los dos buckets en Windows bajo las letras `X:` y `Y:`, por lo que en "Este equipo" aparecen como dos discos independientes:

![Los dos buckets de 512 GB de OSCA montados en Windows como discos X e Y](osca-windows-drives.png)

Estos dos discos corresponden a los dos buckets en la nube, no representan una ampliación real de tu disco duro físico. Puedes consultar la cuota total de tu cuenta y la capacidad asignable desde la consola.

### Montaje en Windows para acceder como un disco local

Para realizar el montaje, utilizo el cliente de línea de comandos JCli de OSCA en combinación con WinFsp. A continuación, muestro el procedimiento tomando como ejemplo las letras de unidad disponibles `X:` y `Y:`:

1. Primero instala [WinFsp](https://winfsp.dev/rel/) y luego descarga la versión de Windows correspondiente para tu equipo desde las [Instrucciones oficiales de descarga de JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html). Coloca `jcli.exe` en un directorio de fácil acceso.
2. Inicia sesión en la consola de OSCA, revisa tus claves de acceso AK y SK en "Gestión de claves" (密钥管理), y consulta la dirección de tu puerta de enlace S3 en "Lista de pasarelas" (网关列表). Las claves son las credenciales de tu cuenta, así que resguárdalas bien y nunca las compartas.
3. Abre PowerShell en el directorio donde se encuentra `jcli.exe`, ejecuta el siguiente comando e introduce la AK, SK, dirección de pasarela S3 y nombre del bucket conforme te lo solicite el sistema para completar la autenticación:

```powershell
.\jcli.exe auth
```

4. Utiliza los dos nombres completos de los buckets obtenidos de la consola para ejecutar los comandos que se muestran a continuación, montándolos en dos letras de unidad que **estén libres**. Reemplaza `第一个桶的完整名称` y `第二个桶的完整名称` con los nombres reales de tus propios buckets:

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

Al finalizar, abre "Este equipo" y podrás navegar y gestionar los archivos de ambos buckets tal como si se tratara de unidades de almacenamiento locales. Para más parámetros y operaciones en otros sistemas operativos, consulta las [Instrucciones oficiales de montaje de JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html).

Ten en cuenta que la velocidad de lectura y escritura del disco montado depende por completo de tu conexión a internet; JCli utiliza caché local y realiza escrituras asíncronas en segundo plano. Te recomiendo comprobar en la consola web que la carga de archivos importantes haya concluido con éxito tras copiarlos, y mantener siempre un respaldo independiente de los mismos. Presenta diferencias respecto a un disco duro físico local convencional, ya que estará subiendo archivos constantemente; a menos que estés conectado por Wi-Fi, lo ideal es conectarlo y desconectarlo según sea necesario. Para facilitarlo, yo mismo tengo un script de conexión y desconexión en mi escritorio.
