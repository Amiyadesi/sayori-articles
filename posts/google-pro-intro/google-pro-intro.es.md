---
title: "Lo que compraste es Google AI Pro, no Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "Contraté Google AI Pro en el Black Friday. Además de Gemini y el combo Neon-Dragón, hay 200 CU al mes en Colab, crédito para desarrolladores y Flow. Seguí sus consejos para animar y poner música al siguiente vídeo y averigüé cómo usar esos 10 dólares."
image: ""
tags:
  - Google
  - Gemini
category: "Tutoriales y guías"
draft: false
alias: ""
lang: es
translationKey: posts/google-pro-intro/google-pro-intro
---
# El origen

En el Black Friday me subí al barco y compré un plan anual de Google AI Pro a mitad de precio; por fin tengo un respaldo a largo plazo.

Sin embargo, me di cuenta de que mucha gente a mi alrededor que compró Google AI Pro solo lo usa para chatear en la web y la app de Gemini, además de usar AGY para escribir scripts. Así que se me ocurrió escribir sobre los verdaderos beneficios de Google AI Pro para que nadie los desperdicie.

Al fin y al cabo estamos hablando de Google, el mayor gigante que no se ha quedado atrás desde la era del internet móvil hasta la actual era de la IA; y lo que compraste es Google AI Pro, no Gemini Pro (broma).

Claro que, al final, todo depende de si realmente lo necesitas: el objetivo último es que los beneficios trabajen para ti, no que vivas secuestrado por las cuotas (risas).

Escribí la primera versión el 15 de diciembre. Cuando publiqué [el primer vídeo](https://www.bilibili.com/video/BV11pmoz6E2A), alguien comentó que, con todo lo que trae Google, no solo es imposible agotar las cuotas: ¡a ver quién las encuentra todas!

Yo iba a contestar que había buscado bastante bien. ¡Si hasta había hablado de Flow Music!

Volví a mirar. Ya. Dos líneas.

Como justo necesitaba animación y música para el próximo vídeo, probé lo que me recomendaron. Aquí van los resultados y las respuestas a varias preguntas que se repetían en los comentarios.

El 23 de diciembre volví a actualizar el artículo. Hace unos días lo publiqué en [LINUX DO](https://linux.do/t/topic/3396942) y algunos lectores se lo dieron directamente a su IA. ¡También me parece una buena idea!

Si quieres que tu IA lo revise, puedes saltar al [prompt del final](#我买的这些东西到底用得上几个).

# Repaso de los beneficios

## Gemini Web && Antigravity

Estos dos seguramente ya los conoce todo el mundo (risas): en la versión web puedes generar imágenes (Nano Banana 3), crear videos, hacer Deep Research, etc., y además cuentas con Flow, dedicado a la generación de video, y Gemini Notebook (antes NotebookLM) para organizar material.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Hablemos brevemente de las cuotas.

En [la web y la app de Gemini](https://support.google.com/gemini/answer/16275805?hl=zh-Hans), el consumo depende del modelo, la dificultad de la tarea y la longitud de la conversación. La cuota se renueva cada cinco horas hasta alcanzar el límite semanal. Puedes consultarla en Configuración → Límites de uso.

En [Antigravity](https://antigravity.google/docs/plans), o AGY, el Pro de pago también tiene límites por cada cinco horas y por semana. Además de los modelos de Google puedes usar Claude, entre otros, pero su cuota es casi testimonial. Calculo que equivale a unos 5 dólares, y a unos 50 incluso con Ultra 20x.

He visto estimaciones de la comunidad que sitúan la cuota semanal de Pro en unas tres recargas completas de cinco horas, unos 120 dólares.

En la terminal suelo tirar del combo Neon-Dragón: Gemini Neon dirige a GPT Sol/Astra. Le digo a AGY CLI «que Codex CLI implemente esto» y él mismo lo pone en marcha y lo supervisa. También puedo pedirle que ajuste la coordinación interna de AGY: Gemini organiza y GPT ejecuta.

Antes de la era 6.3, este combo era muy práctico y además ahorraba bastante cuota; después de que saliera el gran 6.3, ya no hacen falta tantos rodeos (broma).

En cuanto a dejar que Neon haga los cambios por su cuenta, la verdad es que su frontend no es gran cosa. Probé a que escribiera escenas de videojuegos y, comparado con el rigor de GPT, sí que tiende bastante más a cometer pequeños errores.

Por eso sigo prefiriendo usarlo para tareas más divergentes, como compañero de creatividad y estética.

### ¿Dónde más se esconde Gemini?

Algunas de estas funciones también están disponibles sin Pro. Depende de tu cuenta y de tu región.

Si voy a hacer la página de presentación de un juego, puedo preguntar en el [modo IA del buscador de Google](https://support.google.com/websearch/answer/16011537?hl=zh-Hans) cómo lo hacen otros. Cuando ya tengo mil pestañas abiertas y me da pereza copiarlo todo, elijo las que quiero comparar y se las enseño a [Gemini en Chrome](https://support.google.com/chrome/answer/16283624?hl=zh-Hans).

Para hacerme una idea de cómo quedaría mi página, puedo jugar un rato con [Stitch](https://stitch.google.com/) de Google Labs. Suena más divertido que poner a Neon a programar la interfaz desde el primer minuto.

También puedes abrir Gemini en [Gmail, Documentos, Hojas de cálculo y Presentaciones](https://support.google.com/drive/answer/13952129?hl=zh-Hans). Lo que más me gusta de [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans) en el móvil es que, si ni siquiera sabes cómo se llama algo, basta con apuntar con la cámara.

En los comentarios también salió Gemini Agent. A mí todavía no me ha llegado. Cuando pueda ponerlo a trabajar, te cuento.

Alguien decía que cada servicio tenía su propia cuota. Encontré los límites de cada uno, pero ninguna tabla que explicara exactamente qué se descuenta de dónde. Con la de cosas que tiene Google, ¡qué repartido está todo!

Lo que sí está claro: desde el 18 de junio de 2026, [la antigua Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) dejó de atender solicitudes de cuentas personales gratuitas, Pro y Ultra. Para usar tu suscripción personal desde la terminal toca pasar por Antigravity CLI. Usar tu propia clave de API es otra historia.

### Ultra en clientes de terceros

Con Ultra puedes iniciar sesión con Google en clientes compatibles como Hermes, OpenClaw u OpenCode para usar Gemini. Es distinto de montar un proxy inverso con las credenciales de AGY, algo que puede acabar en una suspensión de tu acceso a AGY.

¡A ver cuándo nos dejan iniciar sesión en clientes externos con Pro!

[FAQ oficiales de Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Ahora viene algo que creo que mucha gente ha pagado con su suscripción sin haberlo usado jamás.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ambas son plataformas de cómputo en la nube de Google donde puedes ejecutar código Python directamente desde el navegador y aprovechar la potencia de GPU y TPU que ofrece Google.

En pocas palabras: si la tarjeta gráfica de tu computadora no da para mucho, o simplemente no quieres tener tu equipo ejecutando algo sin parar, puedes plantear mandar la tarea aquí.

### Google Colab

En septiembre de 2026, Google empezó a integrar las ventajas de pago de Colab en los planes de Google AI. Estas son las unidades que recibes al mes:

|Suscripción|Unidades de cómputo mensuales|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|1000 o 2000 CU según el plan|

En el [comentario 71](https://linux.do/t/topic/3396942/71) alguien dijo que Ultra da 2500 CU. Ya le había respondido que quizá mi búsqueda estaba equivocada, pero volví a abrir los enlaces de la tabla y Google seguía indicando 1000 o 2000.

De momento dejaré la tabla así. Si alguien con Ultra puede comprobar cuánto recibe de nuevo cada mes, que nos cuente también qué plan tiene: el saldo podría incluir unidades sin gastar del mes anterior.

CU significa Compute Unit, es decir, unidad de cómputo. Cada GPU consume una cantidad distinta de CU por hora, así que estos 200 CU no equivalen a 200 horas.

Puedes consultar la tasa de consumo por hora exacta una vez que te conectas a un entorno de ejecución.

Por ejemplo, suponiendo que un entorno consume 2 CU por hora, entonces 200 CU equivalen a 100 horas de ejecución.

Un lector me preguntó por qué decía que las unidades se reciben cada mes si Gemini le había dicho que eran 90 días.

**Las recibes cada mes. Los 90 días son el plazo de validez.** Las [preguntas frecuentes de Colab](https://research.google.com/colaboratory/faq.html) explican que la entrega mensual se calcula desde la activación de la ventaja. La [página de precios](https://colab.research.google.com/signup) indica cuándo caducan. Ni hace falta gastar las del mes pasado antes de que acabe este ni esperar tres meses para recibir más.

¿Tienes Pro, pero ves 0 CU? Mira qué cuenta aparece arriba a la derecha en Colab y entra en Configuración → Suscripción. No se incluyen unidades durante la prueba gratuita de Google One. En familia, mira la cuenta del administrador. Además, tu región debe admitir Colab de pago. Que funcione Gemini no lo garantiza.

Y en cuanto a para qué usarlo, hay montones de posibilidades:

- Ejecutar modelos open source que tu computadora local no puede mover
- Entrenar LoRAs
- Ejecutar Whisper para reconocimiento de voz y generación de subtítulos
- Usar Qwen-TTS para síntesis de voz
- Entrenar modelos de timbre de voz con RVC
- Usar MinerU para analizar documentos PDF complejos
- Usar ComfyUI para generar imágenes en la nube
- Realizar experimentos de machine learning

Yo últimamente también he estado trasteando con cosas de TTS y RVC, así que esta potencia de cómputo me viene bastante bien.

Por ejemplo, primero sintetizo con Qwen-TTS el timbre de voz que quiero, luego entreno un modelo de voz con RVC y, por último, mediante conversión de voz consigo una entonación y un ritmo mucho más controlables. Ese es uno de los flujos que estoy probando últimamente.

Además, para alguien que solo necesita potencia de GPU de vez en cuando, usar el cómputo incluido en la suscripción es claramente mucho más cómodo que alquilar servidores aparte o actualizar la tarjeta gráfica.

### Deja que la IA controle Colab por ti

Claro que, si cada vez tienes que abrir el navegador, escribir código, configurar el entorno y descargar los resultados a mano, sigue siendo bastante engorroso.

Con la [CLI de Colab](https://github.com/googlecolab/google-colab-cli) disponible, ¿por qué no dejar que el agente local pida la máquina? La herramienta oficial funciona en Linux y macOS. Yo uso WSL en Windows.

Tras instalarla, ejecuta `colab usage` para ver el saldo y el consumo por hora. Cuando tengas algo que ejecutar, pide una máquina:

```bash
colab new -s demo --gpu T4
colab status -s demo
```

El T4 es lo que pides, conseguirlo depende de la disponibilidad. Descarga primero los resultados y libera la máquina con `colab stop -s demo`.

Me recomendaron el [servidor MCP de Colab de la comunidad](https://github.com/amgallego8/Colab-MCP). Para trabajar con la IA celda por celda en un cuaderno, puedes probar [el oficial](https://github.com/googlecolab/colab-mcp). Yo quería escribir un script en local, mandarlo a ejecutar y recuperar los archivos. El de la comunidad usa directamente la CLI anterior. Justo lo que buscaba.

Para la animación iba a recortar la mano que sostiene el bolígrafo para que tapara el trazo que añadiría después. Ya tenía el MCP conectado y el saldo consultado. Cambié de toma y se acabó el problema.

Así que esta vez la misión de la IA en Colab fue mirar cuánta capacidad de cálculo me quedaba. No arrancamos ni una GPU.

Después vi que [alguien en los comentarios](https://linux.do/t/topic/3396942/73) ya había conseguido una A100 y estaba ejecutando Qwen.

Eso sí, Colab al fin y al cabo no es un VPS: no esperes alojar ahí sitios web a largo plazo, proxies ni servicios que deban estar en línea las 24 horas. Los entornos de ejecución tienen un ciclo de vida limitado, así que recuerda guardar tus datos importantes a tiempo.

### Kaggle

Esto es aún más interesante, porque incluso sin comprar Google AI Pro puedes usar la potencia de cómputo gratuita que ofrece Kaggle.

Estas son las opciones que solía ver en Kaggle. Comprueba la lista Accelerator de tu cuaderno para saber qué puedes elegir ahora.

|Hardware|Especificaciones|
|---|---|
|NVIDIA Tesla T4 × 2|16 GB de VRAM por tarjeta|
|NVIDIA Tesla P100|16 GB de VRAM|
|TPU v3-8|Acelerador TPU|

La cuota gratuita de GPU suele ser de 30 horas por semana, y la TPU también tiene su propia cuota gratuita; los límites exactos se ajustan según la disponibilidad de recursos.

Es decir, incluso sin gastar un solo centavo, tienes la posibilidad de usar unas 120 horas de GPU al mes.

Eso sí, los 32 GB totales de VRAM de las dos T4 no equivalen a una sola tarjeta con 32 GB de VRAM: el programa tiene que soportar ejecución multi-GPU.

Además, Kaggle tiene otro beneficio vinculado bastante curioso:

|Suscripción|Horas extra de GPU por semana|
|---|---|
|Colab Pro|15 horas|
|Colab Pro+|30 horas|

En un Kaggle Notebook puedes vincular tu suscripción de Colab mediante File → Link to Colab, y las horas adicionales regaladas tampoco consumen tus CU de Colab.

Alguien comentó que, al iniciar sesión en Kaggle y detectar la suscripción a Google AI Pro, el límite de GPU podría pasar de 30 a 45 horas semanales.

Las 15 horas extra cuadran, pero [el anuncio de Kaggle](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) menciona las suscripciones independientes Colab Pro y Pro+. Como solo compré Google AI Pro, entré con la cuenta administradora de mi grupo familiar para comprobarlo: en mi caso no aparecieron esas 15 horas extra. Esta es mi cuota:
![[Pasted image 20261219165753.png]]
Para quienes no quieran gastar dinero, pueden perfectamente empezar trasteando con Kaggle y, solo si de verdad se les queda corto, plantearse el cómputo de pago de Colab.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Si el Gemini de la versión web a veces parece tonto, el Gemini realmente inteligente está aquí, en AI Studio; sinceramente, chatear aquí sí que se siente cómodo de verdad.

También puedes ajustar distintos parámetros del modelo, configurar el System Prompt, probar salidas estructuradas, experimentar con entradas multimodales y construir tus propias aplicaciones de IA.

Además, puedes obtener una Gemini API Key para integrar Gemini en tus propios programas, aunque la cuota de la clave en el nivel gratuito es ridículamente escasa; al activar la facturación de pago, la cuota disponible mejora bastante.

[El aumento del límite diario de los modelos en el Playground de AI Studio con Pro](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) afecta sobre todo al uso gratuito. Si vinculas una clave de API al chat o la introduces en un programa propio, cuentan la cuota y la facturación del proyecto al que pertenece la clave.

### ¿Se puede usar en Hong Kong?

Antes enlacé aquí la [lista de regiones de AI Studio y la API de Gemini](https://ai.google.dev/gemini-api/docs/available-regions) y dije que no encontraba Hong Kong.

Luego [un lector del comentario 59](https://linux.do/t/topic/3396942/59) contó que había usado AI Studio y la API con una cuenta de Hong Kong y prepagado 100 dólares hongkoneses, aunque abrió su cuenta bastante pronto.

Pensándolo bien, ¡yo mismo había recibido créditos de GCP con una cuenta secundaria de Hong Kong!

Así que puedo confirmar personalmente que allí se pueden obtener.

Eso sí, entonces mis créditos de Hong Kong no podían ejecutar Gemini 4, solo 3.8 Flash; parece una restricción regional.

Fue antes de que Google abriera AGY en Hong Kong, así que quizá ahora haya cambiado.

### ¿Puedo usar los 10 dólares al mes para ejecutar modelos?

Sí. Hasta llegué a contestar que el crédito no servía para eso. Enseguida me recordaron que dependía de qué crédito estuviéramos hablando.

- Para cuentas de facturación abiertas después del 2 de marzo de 2026, los [300 dólares de prueba de Google Cloud](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) no cubren cargos de la API de Gemini ni de AI Studio.
- Los **10 dólares al mes del Google Developer Program** con Google AI Pro sí cubren el consumo admisible de la API de Gemini y otros servicios de Google Cloud.

Ve a la [página de ventajas para desarrolladores](https://me.developers.google.com/benefits) y elige una cuenta de Cloud Billing. Si activaste la ventaja el día 15, vuelve el 15 del mes siguiente. No hace falta madrugar el día 1 para ver si Google ha pagado.

Según la [guía de ventajas](https://developers.google.com/profile/help/benefits), cada abono dura un año. Marca `Always use this billing account` para recibir los siguientes automáticamente en esa cuenta. Si no, tendrás que solicitarlos cada mes. Una vez aplicados, no se pueden trasladar a otra cuenta.

### Si me lo regalan, ¿por qué tengo que adelantar dinero?

En mi cuenta japonesa podía elegir entre 800 y 5000 yenes. A algunos lectores les pedían 5 dólares y a otros 50.

**Prepay: prepago**

El dinero que ingresas es el [saldo prepagado de la API de Gemini](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay). Mientras sea positivo, los usos elegibles descuentan primero los créditos promocionales. Si llega a cero, no podrás usar ni los 10 dólares que te queden.

El dinero ingresado normalmente no se reembolsa: al cerrar una cuenta de prepago se pierde el saldo restante. La excepción es pasar de Prepay a Postpay cumpliendo los requisitos; entonces se devuelve el saldo al medio de pago original.

**Postpay: pospago**

Algunas cuentas también exigen un pago de verificación al activarse. El importe depende de la región, la moneda, el método de pago y los controles de riesgo. Puede aplicarse a las facturas y se puede solicitar el reembolso de lo no usado; también se devuelve al cerrar la cuenta de facturación. Yo lo recuperé una vez cuando eran 10 dólares.

Eso sí, no lo reembolses justo después de activar la cuenta. [Google explica](https://docs.cloud.google.com/billing/docs/how-to/payment-methods) que, si los pagos efectivos aún no cumplen el requisito de verificación, devolver ese importe puede hacer que la cuenta deje de cumplir las condiciones y sea restringida o cerrada.

### ¿Se puede vincular una tarjeta de China continental?

Sí. Yo usé una Mastercard 2233 del Banco de China tanto para la compra del Black Friday como para el prepago. [Otro lector](https://linux.do/t/topic/3396942/45) usó una Mastercard de China Merchants Bank, después de varios intentos.

Antes dije que cualquier Visa o Mastercard serviría, pero fui demasiado categórico. Que funcione la mía no garantiza que funcione la tuya: prueba primero la tarjeta que ya tengas. No hace falta viajar a Hong Kong solo por 10 dólares (risas).

Si ya pensabas ir, aquí tienes [[first-hong-kong|mi experiencia sacando tarjetas en Hong Kong]].

### ¿Y me sirve para alargarle la vida a AGY?

Sí, pero comprueba a qué proyecto pertenece tu clave y si está vinculado a la cuenta de facturación que recibió el crédito.

[AGY admite tu propia clave de API de Gemini](https://antigravity.google/docs/plans) para conversaciones locales. Se aplican las [tarifas de la API de Gemini](https://ai.google.dev/gemini-api/docs/pricing). Cuando se agote el crédito, puedes empezar a pagar de tu bolsillo. Esos 10 dólares no son una barra de vida extra para AGY cada mes.

Yo enviaría primero un mensaje corto y esperaría a ver el consumo y el descuento en la factura antes de soltar al agente. Una [alerta de presupuesto](https://docs.cloud.google.com/billing/docs/how-to/budgets) solo te avisa al llegar a 10 dólares, no detiene el gasto.

En los comentarios también señalaron que Google Cloud permite crear máquinas con [gcloud](https://cloud.google.com/sdk/docs/overview) o una API. Se factura al proyecto en la nube, aparte de las 200 CU de Colab. Aunque tengas [cuota de GPU](https://docs.cloud.google.com/compute/resource-usage), tiene que haber tarjetas disponibles en el centro de datos.

### ¿También viene un VPS?

Lo preguntaron en el [comentario 56](https://linux.do/t/topic/3396942/56). Escribí hasta cómo respaldar mi servidor en el almacenamiento de Google y me olvidé de la pequeña máquina del propio Google.

Como Kaggle, está disponible sin Pro: es el [nivel gratuito de Google Cloud](https://cloud.google.com/free/docs/free-cloud-features) y requiere una cuenta de facturación válida.

En Compute Engine elige una `e2-micro` normal en Oregón `us-west1`, Iowa `us-central1` o Carolina del Sur `us-east1`. Las horas gratuitas de las tres regiones sumadas bastan para mantener una máquina encendida un mes completo.

Sumadas: no enciendas una en cada región solo porque hay tres (risas).

También hay 30 GB-mes de disco persistente estándar al mes, aproximadamente un disco estándar de 30 GB durante un mes. Comprueba el tipo de disco. El tráfico saliente de Norteamérica solo incluye 1 GB gratis al mes, sin contar el tráfico hacia China y Australia.

Si dejas una sola máquina encendida sin hacer nada durante un mes, ¿por qué podría llegarte una factura de más de 3 dólares?

Quizá le asignaste una [IPv4 pública](https://cloud.google.com/vpc/network-pricing). La dirección de una VM normal cuesta 0,005 dólares por hora, con una hora gratis por cuenta y mes. En 30 días, solo la IP sale por unos 3,60 dólares.

Puede servir para alojar un proyecto pequeño. Para ejecutar modelos, vuelve a la sección de Colab: esta máquina no incluye GPU.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Primero acierta con la imagen, luego paga por animarla

Mi método es pedirle a AGY que describa qué hay en la escena y qué hace el personaje, y llevar ese prompt a Gemini en la web o a Flow para generar la imagen.

Una respuesta decía que generar imágenes en Flow era gratis. Otra, que al probarlo había encontrado un límite diario.

Lo miré. Ambas tenían razón.

[Generar y ampliar imágenes en Flow cuesta ahora cero créditos](https://support.google.com/flow/answer/16729550?hl=en), pero hay límites por modelo. Con Pro, Nano Banana 3 permite hasta 150 imágenes diarias en 1K nativo o 75 en 2K nativo. Las 24 horas cuentan desde la primera generación del modelo o grupo con cuota compartida. No esperes a medianoche.

El vídeo usa [créditos de Flow](https://support.google.com/flow/answer/16526234?hl=en) aparte. Recibes 50 diarios y con Pro otros 1000 al mes. Una animación de ocho segundos a 720p con Veo 3.1 Lite me costó 10 créditos.

A ese precio, agotándolos a diario durante 30 días, en teoría salen 250 clips. ¡33 minutos y 20 segundos!

Para el próximo episodio animado del blog pedí a 6.3 Astra que me ayudara a escribir los prompts.

En esta ronda para el vídeo completo, el saldo bajó de 1040 a 850. Una toma no se descargó y varias de las 18 que sí recibí acabaron sin utilizarse.

Así que las 33 min 20 s son una cifra teórica: al editar todavía tengo que elegir unos segundos de cada toma (tristeza).

### ¿Puede la IA generar vídeos en lote?

Quien me recomendó Colab MCP también me pasó [gflow-cli](https://github.com/ffroliva/gflow-cli). Tiene CLI y servidor MCP. Puedes poner en cola los planos de un proyecto, enviarlos uno a uno y descargar los resultados.

A diferencia de la CLI oficial de Colab, es un proyecto de la comunidad. Consulté el saldo sin problemas, pero al enviar un vídeo apareció una alerta de actividad inusual y paré. Para animar a los personajes volví a la web de Flow.

Para la música sí conseguí [generar la banda sonora desde la terminal](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate) al instalar una versión compatible con Flow Music. Cualquiera con el enlace puede escuchar la música generada así.

### Flow Music

Google AI Pro incluye [Flow Music Plus](https://www.flowmusic.app/pricing), con 10 000 créditos mensuales de música independientes de los de vídeo.

Para el primer montaje de prueba quería un tema para la noche ante el ordenador, otro para resolver el puzle del juego y un tercero para el momento de inspiración. Dos versiones de cada uno: seis pistas, 30 créditos.

Por separado sonaban bien. Al ponerlas en el vídeo, en esos pocos segundos solo oía los cambios de canción.

Encima, pese a escribir `no vocals, no lyrics` tal cual, una pista se puso a cantar. ¡Si ni siquiera había grabado mi propia voz!

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

Para estudiantes, esto probablemente les dure y les sirva mucho más que muchas de las cosas anteriores (broma).

En pocas palabras, puedes meter ahí todos tus apuntes, PDFs, páginas web y demás material, y a partir de esas fuentes hacer preguntas y respuestas, generar mapas mentales, resúmenes en audio y cosas por el estilo.

Con Pro aumenta tanto la cantidad de cuadernos permitidos como el número de fuentes que puedes importar en cada cuaderno.

La persona que pasó tanto tiempo intentando conseguir los 10 dólares [volvió a comentar](https://linux.do/t/topic/3396942/50): Gemini sabía que estaba estudiando inglés y le recomendó esta herramienta. Generó un resumen de audio en inglés con sus materiales de estudio y le gustó la experiencia.

Yo de momento tampoco lo he usado mucho, pero justo ahora me toca repasar para los exámenes finales, así que quizá pruebe con mis apuntes de clase y luego actualice el artículo con mi experiencia real.

## Google One && 5 TB de almacenamiento en la nube

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Por último, no te olvides de que Google AI Pro también es una suscripción de Google One.

En el plan de 5 TB, el espacio se reparte entre Google Drive, Google Fotos y Gmail. La [página de ventajas de Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en) ya muestra 5 y 10 TB, así que mira qué plan contrataste.

En realidad, más allá de guardar fotos y archivos sin más, para quienes tienen su propio servidor y varios proyectos de desarrollo, estos 5 TB dan juego para cosas bastante interesantes.

### Copias de seguridad de servidores personales

Por ejemplo, usar Restic y Rclone para automatizar las copias de seguridad de los datos de tu VPS.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic permite hacer copias cifradas, incrementales y con deduplicación de datos, mientras que Rclone sirve para conectarse con Google Drive.

Así puedes programar respaldos periódicos de las bases de datos, archivos de configuración y datos de proyectos de tu servidor directamente hacia Google Drive.

Eso sí, para los datos importantes sigue siendo recomendable conservar otra copia en local o en otro sitio; si algún día pasa algo con tu cuenta de Google y pierdes todos tus datos de golpe, no tendrá ninguna gracia.

Además, si no renuevas la suscripción cuando venza, el espacio de almacenamiento excedente tampoco se mantendrá gratis para siempre.

### Colab + Google Drive

Estos dos también se pueden combinar.

Por ejemplo, si necesitas procesar por lotes videos, audios o conjuntos de datos relativamente grandes, puedes subir directamente el material a Google Drive, leerlo y procesarlo desde Colab, y volver a guardar los resultados en la nube.

Así te ahorras tener que volver a subir todos los archivos desde tu computadora cada vez que abres una máquina nueva de Colab.

Cosas como los archivos de modelos para síntesis de voz, los datos de entrenamiento o los modelos de timbre ya entrenados también encajan muy bien ahí.

Incluso podrías subir los archivos de un proyecto e intentar importarlos en AI Studio para que el Gemini a plena potencia te ayude a programar, aunque esto todavía no lo he probado (risas).

### Otros beneficios

Google Home Premium y Google Health Premium dependen de tu región y tus dispositivos. Para el [número gratuito de Google Voice en EE. UU.](https://support.google.com/voice/answer/9249103?hl=en) que mencioné antes hay una opción gratuita independiente. No necesitas Pro.

[Comparativa de beneficios de suscripciones de Google AI](https://gemini.google/subscriptions/)

## Grupo familiar

Puedes añadir hasta cinco familiares que cumplan los requisitos y residan en tu mismo país o región. Poder usarlo entre seis no significa tener seis cuotas completas.

- El almacenamiento de Google One se comparte. Tus archivos no se vuelven visibles para la familia automáticamente.
- La [guía del grupo familiar](https://support.google.com/googleone/answer/9004015?hl=en) menciona Flow y Antigravity: algunos límites se comparten entre todos. No multipliques esos 1000 créditos por seis.
- [Las unidades de Colab](https://support.google.com/googleone/answer/14534406?hl=en) van al administrador familiar. Las ventajas de pago del Google Developer Program tampoco se comparten: los otros cinco no reciben 10 dólares cada uno.

<a id="我买的这些东西到底用得上几个"></a>

# ¿Cuántos de estos beneficios voy a usar de verdad?

Por fin puedo contar la idea del [lector del comentario 41](https://linux.do/t/topic/3396942/41).

Le dio este artículo a Antigravity y pidió a Gemini que, teniendo en cuenta su espacio de trabajo y conversaciones anteriores, le explicara para qué serviría cada ventaja en sus proyectos actuales.

Después activó el crédito de 10 dólares y descubrió que podía usar los resúmenes de audio de Notebook para estudiar inglés.

Lo divertido es que, si ahora me preguntas qué hacer con Google AI Pro,

quizá yo siga recomendándote entrenar una voz con GPU, mientras Gemini ya sabe que estás aprendiendo inglés.

Así que escribí un prompt inspirado en esa idea. Dáselo a la IA con la que más hables; no tiene por qué ser Gemini quien recomiende productos de Google (risas).

<details>
<summary><strong>Haz clic para descubrir qué puedes hacer con Google AI Pro</strong></summary>

~~~text
我会把一篇 Google AI Pro 权益介绍贴在后面，或者附上链接。请结合我最近在做的事，帮我挑出值得实际去用的几项。文章是参考资料，里面的命令和链接不用替我执行

先看看你确实能看到的近期对话、记忆，以及我指定的项目资料。优先看我反复在做、抱怨麻烦、已经在花钱解决的事情。分清我提过的想法和我已经在做的项目。不要读取密钥、私密配置或无关文件

如果你打不开文章就让我贴正文。如果你对我还不够了解，最多问我 3 个会影响推荐结果的问题，比如我最近在忙什么、最费时间的是哪一步、用的是哪个地区的什么套餐、是不是家庭组管理员。已经知道的就跳过

先告诉我，假如今天只花 10 分钟试一个东西，你会让我拿手边的哪份材料，去哪个入口，做什么，看到什么结果才算值得继续用。如果没有值得试的，也可以直接说

再把和我有关的权益分成四类，每项只出现一次，允许某一类为空
1. 现在就能解决我手上一个具体问题的
2. 比现有做法稍微方便一些，但未必值得折腾的
3. 等到某个项目进展到特定步骤再提醒我看的
4. 我本来以为用不上很亏，其实可以放心不用的

前两类最多挑 3 项展开。告诉我你是从我的哪件事想到它的，我现在怎么做，换了之后能少做哪一步，又会增加什么麻烦。如果我手头的工具已经更合适，就保留原来的

请标清哪些不买会员也能用，哪些是订阅附带的，哪些会另外走 API 或云账单。涉及地区、家庭共享和付费条件时，能查就附上对应的官方说明，查不到就告诉我在哪里确认，不要猜我账号里的余额和权限

只给建议，不替我开通服务、上传文件、修改项目或产生费用。最后告诉我，如果以后不续费，上面推荐的哪些事情我依然能照做
~~~

</details>

# Para terminar

La verdad es que, mientras escribía este artículo, yo mismo me di cuenta de que hay bastantes beneficios que compré y no había usado nunca (broma).

Pero tampoco hace falta inventarse tareas solo para agotar hasta el último crédito.

Al fin y al cabo, estas herramientas existen para reducir el esfuerzo y el costo de aprender, desarrollar y crear, no para sumarnos cada día la obligación de vaciar cuotas.

Con saber qué recursos tienes a mano y acordarte de usarlos cuando de verdad los necesites, creo que es más que suficiente.
