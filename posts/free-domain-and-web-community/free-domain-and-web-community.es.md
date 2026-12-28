---
title: "Ponle un dominio gratuito a tu blog recién creado y date a conocer en comunidades de webmasters"
published: 2026-06-22
created: 2026-06-22
updated: 2026-12-28
lastEdited: 2026-12-28
updateCount: 11
description: "Desde subdominios gratuitos (estado actual de DNSHE, DigitalPlat DPDNS, is-a.dev, ClouDNS, dynv6) y DNS de Cloudflare, hasta sistemas de comentarios, Travellings, Moe-ICP y el Compromiso de los 10 Años; dale a tu blog recién creado un dominio, interactividad y una oportunidad de ser visto."
image: ""
tags:
  - Tutorial práctico
  - Creación web y Cloudflare
  - Blog independiente
  - Beneficios estudiantiles oficiales
category: Tutoriales y guías
draft: false
alias: ""
lang: es
translationKey: posts/free-domain-and-web-community/free-domain-and-web-community
---

En la publicación anterior [[astro-mizuki-blog-from-zero|Construir un blog sencillo con Sayori Lite]] explicamos el flujo de trabajo con GitHub, Cloudflare Pages y el método opcional para escribir con Obsidian.

Una vez montado, la dirección por defecto suele verse más o menos así:

```text
https://你的项目名.pages.dev
```

Funciona, pero siempre se siente que falta algo.

Ahora que tienes el blog, el siguiente paso lógico es ponerle un dominio decente y luego asomarte por algunas comunidades de webmasters. No para conseguir visitas de inmediato, sino para que este sitio deje de ser "un proyecto en mi ordenador" y pase a convertirse en "un rincón con nombre propio en internet".

## Un dominio gratuito basta para empezar (Actualización de estado en diciembre de 2026)

Si por el momento no quieres comprar un dominio, puedes empezar a practicar con un subdominio gratuito.

Antes yo solía usar bastante DNSHE:

[https://my.dnshe.com/](https://my.dnshe.com/)

![[Pasted image 20260623151351.png]]

Sin embargo, al revisar en diciembre de 2026, las cosas en DNSHE han cambiado un poco: el canal gratuito básico sigue ahí, pero el cupo gratuito para nuevos usuarios se ha reducido a unos 3 dominios, sumado a una regla de reciclaje si no se renueva manualmente cada 180 días. Además, en el panel de administración ahora aparece una opción de "pago para hacerlo permanente" y algunos sufijos de pago. Sigue sirviendo perfectamente para practicar, pero ya no te lo tomes como aquel chollo de antes de "gratis para siempre y sin hacer nada".

Si te parece que DNSHE tiene demasiadas reglas o justo estás buscando otras alternativas de dominios gratuitos, aquí tienes algunas de las opciones más estables en el mundillo actual:

- **DigitalPlat (como `dpdns.org`)**: Un proyecto de subdominios gratuitos bastante popular en los últimos dos años. Sus sufijos ya están en la Lista de Sufijos Públicos (PSL), por lo que puedes cambiar los NS directamente para gestionarlo en Cloudflare y alojar tu blog. El que todos solíamos usar antes, `.us.kg`, se ha vuelto más estricto debido al abuso; ahora usar su `dpdns.org` es mucho más cómodo, y para registrarte solo necesitas autorización de GitHub.
- **is-a.dev (`你的名字.is-a.dev`)**: Un dominio gratuito de código abierto enfocado a desarrolladores. Solicitas y modificas los registros DNS directamente enviando un PR en GitHub. Es ideal para alojar blogs de tecnología y páginas personales, con un toque bastante geek.
- **ClouDNS (sufijos gratuitos como `cloudns.net`)**: Un proveedor de DNS clásico. Su plan gratuito incluye subdominios gratis y registros DNS completos. Su gran ventaja es la estabilidad (no va a desaparecer de la noche a la mañana), aunque los sufijos son un poco largos. Es ideal para resolución de respaldo y servicios autohospedados.
- **dynv6 (`*.dynv6.net`)**: Un DDNS gratuito clásico. Si tienes un router con firmware personalizado en casa, un NAS o corres pequeños servicios con IP dinámica, esta debería ser tu primera opción.

Por ahora, yo sigo prefiriendo elegir sufijos que permitan cambiar directamente los servidores de nombres (NS) para integrarlos con Cloudflare (como `dpdns.org` o `cc.cd`).

![[Pasted image 20260622231201.png]]

Un dominio gratuito es ideal para hacer estas cosas:

- Vincular un dominio personalizado a tu blog en Cloudflare Pages
- Aprender resolución DNS
- Aprender sobre gestión en Cloudflare
- Preparar subdominios para futuros servicios autohospedados

No es recomendable para estas otras:

- Proyectos comerciales a largo plazo
- Dominio principal para correos electrónicos importantes
- El punto de entrada de una marca que no te puedes permitir perder
- Proyectos donde no quieras asumir ningún riesgo ante cambios en las reglas del servicio

## Códigos de invitación de DNSHE

DNSHE tiene un sistema de apoyo mutuo en el que los usuarios pueden ayudarse para conseguir subdominios por más tiempo.

Dejo por aquí algunos códigos de invitación; si salen nuevos, los iré añadiendo:

```text
VJC8UQYTPK
GHGMEUGWXA
VVN9QFPEUL
UUJ22RXYDC
G4HPCNW7R4
```

Si solo estás probando el blog temporalmente, no te obsesiones con conseguir algo permanente. Lo más importante ahora es tener un dominio que resuelva para aprender todo el proceso.

## Dominios gratuitos oficiales en el GitHub Student Developer Pack

Si tienes un correo educativo institucional y has verificado tu cuenta en el [GitHub Student Developer Pack](https://education.github.com/pack), también puedes aprovechar las ventajas de dos dominios de nivel superior (TLD) gratuitos durante el primer año:

- **Namecheap**: Ofrece el registro gratuito de un dominio de nivel superior `.me` por un año y un certificado SSL gratuito durante un año.
- **Name.com**: Ofrece un dominio gratis el primer año con ciertos sufijos seleccionados. Los sufijos disponibles y los precios de renovación se muestran en la pantalla de pago.

Ten en cuenta que estos dominios de nivel superior del paquete de estudiantes solo son gratis el primer año; el segundo año volverán a su precio normal. Si no quieres vincular una tarjeta o preocuparte por la renovación, seguir usando DNSHE o similares es una opción muy cómoda.

## Conectar a Cloudflare

Los usos de DNS, Pages y Tunnel se explican en el [[cloudflare-free-tier-developer-guide|Tutorial de la capa gratuita de Cloudflare]], pero de momento vamos a conectar el dominio.

Una vez que tengas tu dominio, el siguiente paso es conectarlo a Cloudflare.

El proceso más habitual es:

1. Añadir el sitio en Cloudflare.
2. Cambiar los NS del dominio a los de Cloudflare según las indicaciones.
3. Esperar a que la resolución DNS se propague.
4. Ir al proyecto de Cloudflare Pages y añadir el dominio personalizado.
5. Seguir las instrucciones de Pages para añadir el registro CNAME o dejar que Cloudflare lo configure automáticamente.

Si estás usando un subdominio gratuito, asegúrate primero de si permite modificar los NS. Si no lo permite, tendrás que añadir los registros de resolución en la plataforma original, o bien cambiar a un sufijo que sea más amigable con Cloudflare.

No te impacientes aquí, la propagación de las DNS a veces tarda un poco. Asegúrate bien de a dónde deben apuntar el dominio raíz y el subdominio `www` para no liarte mientras haces los cambios.

## Reservar subdominios para servicios autohospedados

Si más adelante consigues un servidor para estudiantes de 2 núcleos y 2 GB de RAM (2C2G), puedes ir planificando los subdominios con antelación:

```text
vault.example.cc.cd  -> Vaultwarden
notes.example.cc.cd  -> Fast Note Sync
ntfy.example.cc.cd   -> ntfy
status.example.cc.cd -> Gatus
```

No metas todos los servicios bajo el dominio raíz.

Un dominio es como el número de tu casa. Si las cosas están ordenadas desde el principio, mudarse, migrar, configurar proxies inversos o apagar servicios en el futuro será mucho más sencillo.

Para ver qué servicios puedes correr en tu servidor, consulta esta lista general:

[[2c2g-server-service-index|¿Qué puedes alojar en un servidor para estudiantes de 2 núcleos y 2 GB sin saturarlo?]]

## ¿Cómo elegir entre un dominio gratuito y uno de pago?

Yo lo dividiría así:

Un dominio gratuito es ideal para:

- Blogs recién creados
- Aprender sobre DNS
- Hacer tutoriales
- Probar Cloudflare Pages
- Probar servicios autohospedados

Un dominio de pago es ideal para:

- Blogs que pienses mantener a largo plazo
- Configurar correos electrónicos profesionales
- Poner la dirección en tu avatar, tarjetas de presentación o descripciones de vídeos

No es que los dominios gratuitos sean de segunda categoría, sino que en proyectos a largo plazo lo peor es el dolor de cabeza que supone "migrar todo en el futuro".

Si tienes claro que vas a escribir en este blog durante mucho tiempo, vale totalmente la pena comprar un dominio que te encante. En un proyecto personal está permitido darse algún capricho: si te gusta el nombre, te darán más ganas de mantenerlo.

# Conectar con comunidades de webmasters

Una vez configurado tu dominio, vale la pena darse una vuelta por algunas comunidades de webmasters.

No se trata de hacer spam descarado, sino de sumergirte en un entorno donde todavía hay gente activa escribiendo blogs. Lo más temido de tener un blog independiente es que termine convirtiéndose en un diario personal sin lectores. Ver de vez en cuando cómo escriben otros, cómo diseñan sus sitios o cómo se enlazan entre sí te dará mucha motivación.

## Travellings ("开往")

Travellings es un proyecto de relevos de enlaces amigos:

[https://www.travellings.cn/](https://www.travellings.cn/)

Su funcionamiento es muy simpático: colocas un botón de "Travellings" en tu web y, al hacer clic, el visitante es redirigido aleatoriamente a otro sitio web independiente que forma parte del proyecto.

Instrucciones para unirse:

[https://www.travellings.cn/docs/join.html](https://www.travellings.cn/docs/join.html)

Ideal para blogs que ya cuenten con algo de contenido.

No lo solicites si acabas de crear el blog y la página de inicio está vacía. Escribe primero un par de artículos para que cuando la gente entre, de verdad tenga algo que leer.

## Moe-ICP ("萌备")

Moe-ICP es un registro ICP ficticio al estilo anime ("Moe-land"):

[https://icp.gov.moe/](https://icp.gov.moe/)

Página de solicitud:

[https://icp.gov.moe/join.php](https://icp.gov.moe/join.php)

No te equivoques, esto no es un registro oficial del Ministerio de Industria y Tecnología de la Información de China (MIIT). Es más bien una insignia divertida y un punto de encuentro entre sitios web personales y amantes de la cultura otaku/anime.

La página oficial tiene ciertos requisitos de contenido: el sitio debe ser no comercial, sin contenido ilegal, que no sea una plantilla vacía, tener HTTPS habilitado y garantizar un acceso estable a largo plazo.

Si el estilo de tu web encaja, puedes solicitar un número de Moe-ICP para lucirlo en el pie de página. No tiene ninguna utilidad técnica real, pero le da un toque muy genuino de web independiente.

## El pacto de los diez años (十年之约)

Covenant of 10 Years:

[https://www.foreverblog.cn/](https://www.foreverblog.cn/)

Su esencia es un compromiso: mantener el blog activo y actualizado durante al menos diez años a partir de la fecha de unión.

Suena un poco peliculero o friki ("chuunibyou"), pero me encanta la idea.

Sin embargo, necesitas que tu sitio lleve al menos un año en línea para poder solicitarlo, así que por ahora toca esperar. Eso sí, si tu web ya ha cumplido un año, sin duda deberías intentar postularte, ¡jaja!

## JiuChan ("揪蝉")

JiuChan:

[https://hi.jiuchan.org/docs](https://hi.jiuchan.org/docs)

Es una plataforma que recopila sitios web personales y ofrece acceso aleatorio, algo así como meter tu web en un buzón de descubrimientos fortuitos.

Si tu blog ya tiene varios artículos legibles, puedes echar un vistazo a su documentación de registro. Para sitios web nuevos, el valor de estas plataformas no radica en traer visitas de golpe, sino en dar la oportunidad a otros de saltar de un sitio a otro y descubrirte poco a poco.

# BlogFinder

[BlogFinder - Descubre blogs personales excelentes](https://bf.zzxworld.com/)

## Directorio de Blogs Independientes en Chino

GitHub：[https://github.com/timqian/chinese-independent-blogs](https://github.com/timqian/chinese-independent-blogs)

Este repositorio recopila blogs independientes en chino. Funciona como un índice mantenido a largo plazo que incluye la dirección del blog, el feed RSS, una breve descripción y etiquetas.

¿A quién va dirigido?

- Quienes tengan un blog de manera estable.
- Quienes ofrezcan un feed RSS.
- Quienes escriban contenido principalmente de su propia autoría.
- Quienes deseen ser indexados públicamente.

Hoy en día mucha gente ya no se suscribe activamente a los blogs, y la información es procesada y distribuida por algoritmos de plataformas gigantes. Este directorio conserva, al menos, una forma antigua pero excelente de consumir contenido: suscribirte directamente a las personas que te gustan.

Si quieres enviar tu propio sitio, asegúrate primero de cumplir con esto:

```text
站名
站点 URL
RSS URL
一句话介绍
主题标签
```


# Otras alternativas para conseguir dominios gratuitos

DNSHE no es la única opción. Aquí tienes algunas alternativas que me he topado por ahí:

[Recopilación de dominios gratuitos registrables que se pueden gestionar en Cloudflare](https://www.nodeloc.com/t/topic/70964?u=amiya_desi)

[https://domain.stackryze.com/](https://domain.stackryze.com/) Consejo de amigo: se pueden registrar hasta cuatro dominios, pero actualmente solo los dominios .in y .cc se pueden gestionar en Cloudflare.

Un hilo genial y muy útil en el foro Nodeloc que reúne bastantes opciones.

### El dominio por defecto de GitHub Pages

Si por ahora no quieres complicarte con servicios de dominio, GitHub Pages te ofrece uno por defecto:

```text
你的用户名.github.io
```

Cloudflare Pages también te da uno:

```text
你的项目名.pages.dev
```

Estrictamente hablando, estos no son "tus propios dominios", pero bastan de sobra para escribir en tu blog y mostrar tus proyectos. Ya tendrás tiempo de comprar un dominio definitivo cuando lo tengas más claro.

## Añadir un sistema de comentarios al blog

En la publicación anterior dije que hablaríamos sobre los sistemas de comentarios, así que aquí lo tienes.

Un blog puede sobrevivir perfectamente sin sección de comentarios. Pero si escribes tutoriales, guías o registras la resolución de problemas técnicos, recibir de vez en cuando un "¡Esto me ha servido!" o un "Me ha salido un error diferente en el paso 3" te ayudará a aprender, facilitará la comunicación y te permitirá recibir comentarios de forma mucho más cómoda en comparación con opciones como el correo de contacto.

De los que he visto, estos son los sistemas de comentarios que mejor se adaptan a blogs estáticos personales:

### Twikoo

[https://twikoo.js.org/](https://twikoo.js.org/)

GitHub：[https://github.com/twikoojs/twikoo](https://github.com/twikoojs/twikoo)

Twikoo es uno de los sistemas de comentarios más populares en la blogosfera independiente china. Soporta comentarios anónimos, notificaciones por correo electrónico, emojis y cuenta con un panel de administración.

Tiene muchos métodos de despliegue: Vercel, Netlify, funciones serverless o Docker autohospedado. Para los estudiantes, la forma más sencilla es desplegarlo gratis en Vercel.

Ventajas:

- Ecosistema muy activo en chino y documentación detallada.
- El coste de despliegue puede ser literalmente cero.
- Panel de administración para moderar, eliminar y responder comentarios.
- Soporta notificaciones por correo electrónico y WeChat.

Desventajas:

- Tienes que elegir una base de datos para el backend (MongoDB Atlas gratis, Vercel KV o autohospedada).
- Si usas bases de datos gratuitas de terceros, los datos no están totalmente bajo tu control.

### Giscus

[https://giscus.app/](https://giscus.app/)

GitHub：[https://github.com/giscus/giscus](https://github.com/giscus/giscus)

Giscus utiliza las discusiones de GitHub (GitHub Discussions) como backend de comentarios. Los visitantes deben iniciar sesión con su cuenta de GitHub para comentar.

Ventajas:

- Los datos se guardan en tu propio repositorio de GitHub.
- No requiere despliegues adicionales.
- Ideal para blogs de tecnología, ya que es muy probable que tus lectores tengan cuenta en GitHub.
- Soporte nativo para formato Markdown y resaltado de sintaxis de código.

Desventajas:

- Es obligatorio iniciar sesión con GitHub.
- Es posible que los lectores no técnicos no quieran registrarse en GitHub solo para dejar un comentario.
- Los comentarios quedan vinculados a tu repositorio; si lo cambias, tendrás que migrarlos.

### Artalk

[https://artalk.js.org/](https://artalk.js.org/)

GitHub：[https://github.com/ArtalkJS/Artalk](https://github.com/ArtalkJS/Artalk)

Artalk es un sistema de comentarios autohospedado que requiere ejecutar un servicio backend. Si ya tienes un servidor de 2C2G, puedes correrlo fácilmente con Docker.

Ventajas:

- Control absoluto de tus datos.
- Soporta la gestión de múltiples sitios web.
- Características muy completas: notificaciones por email, Telegram, captchas y panel de administración.

Desventajas:

- Necesitas tener un servidor propio.
- Es un servicio adicional que debes mantener, respaldar y actualizar.
- Si corres otro servicio más en un servidor 2C2G, tendrás que vigilar el consumo de memoria.

### ¿Cuál elegiría yo?

Si acabas de crear tu blog y no tienes servidor, te recomiendo probar Giscus o Twikoo (desplegado en Vercel).

Si ya tienes servidor y tus lectores no son todos programadores, dale una oportunidad a Artalk.

Si por ahora prefieres no complicarte con los comentarios, no pasa absolutamente nada. Céntrate primero en escribir buenas publicaciones; ya los añadirás cuando empieces a tener lectores habituales. El sistema de comentarios no es el núcleo de un blog, lo es su contenido.

## ¿Dónde más se pueden poner enlaces?

- Página de enlaces amigos (Blogroll): intercambia enlaces con otros bloggers de temáticas similares.
- Perfil de GitHub: coloca el enlace de tu blog en tu página de perfil.
- Descripciones de Bilibili / YouTube / Xiaohongshu: acompaña tus vídeos de tutoriales con el enlace al artículo detallado.
- Firma en foros como Linux DO o V2EX: hazlo respetando las normas de cada comunidad, sin hacer spam.
- El archivo README de tus proyectos de código abierto: si el proyecto se relaciona con el blog, puedes añadir el enlace de la documentación.

Abrir más vías de entrada a tu sitio web hará que, poco a poco, te visite más gente.

## Estadísticas del blog: saber si alguien se ha pasado por aquí

Después de configurar el dominio e integrarte en comunidades, probablemente te entre la curiosidad: ¿de verdad me está leyendo alguien?

Aquí tienes algunas alternativas ligeras:

- **Umami**: [https://umami.is/](https://umami.is/), se puede autohospedar o usar su versión gratuita oficial. Tiene una interfaz limpia y mantienes el control sobre tus datos.
- **Cloudflare Web Analytics**: Si ya usas Cloudflare, su herramienta integrada Web Analytics es gratuita y no requiere código adicional; puedes consultar los datos directamente desde su panel de control.
- **Plausible**: [https://plausible.io/](https://plausible.io/), es principalmente de pago, pero se puede autohospedar gratuitamente.
- **No instalar ninguna analítica**: También es una opción perfectamente válida. Un blog personal no es una web comercial; se puede vivir perfectamente sin mirar estadísticas.

Mi recomendación actual es empezar con Cloudflare Web Analytics (ya que es muy probable que ya estés usando Cloudflare) y, si en algún momento sientes que se te queda corto, dar el salto a Umami.

No te pases el día mirando las visitas. Escribir cosas interesantes es mucho más útil que obsesionarse con las estadísticas.

## Reflexión final

No tengas prisa por alcanzar la perfección con tu blog recién estrenado.

Si un dominio gratuito te sirve, úsalo de momento; si Cloudflare puede resolverlo, déjalo corriendo. Ve solicitando el acceso a comunidades poco a poco y no te preocupes si el sistema de comentarios lo dejas para más adelante.

Lo verdaderamente importante es que sigas escribiendo.

El dominio, las insignias, los enlaces de amigos, el botón de Travellings o la caja de comentarios son solo pequeños adornos para que tu blog se parezca más a un "sitio web". Lo que realmente le da vida y lo sostiene son tus artículos.
