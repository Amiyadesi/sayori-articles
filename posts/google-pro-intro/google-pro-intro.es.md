---
title: "Lo que compraste es Google AI Pro, no Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "Aproveché el Black Friday para subirme al barco: desde el combo Neon-Dragón, GPU gratis y 10 dólares mensuales de crédito para la API, hasta dejar que la IA solicite servidores en la nube por sí sola. Veamos cuántos beneficios sin usar tiene realmente el Google AI Pro comprado en el Black Friday."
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

La siguiente es una instantánea de los beneficios al 15 de diciembre de 2026. Estos pueden variar según la región, la cuenta y el plan de suscripción, y tanto las cuotas como los precios también cambian; toma siempre como referencia la información mostrada en tu cuenta y la documentación oficial. Las partes del texto señaladas como experiencia personal, estimaciones de la comunidad o aún no verificadas no representan compromisos oficiales.
# Repaso de los beneficios

## Gemini Web && Antigravity

Estos dos seguramente ya los conoce todo el mundo (risas): en la versión web puedes generar imágenes (Nano Banana 3), crear videos, hacer Deep Research, etc., y además cuentas con Flow, dedicado a la generación de video, y Gemini Notebook (antes NotebookLM) para organizar material.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Hablemos brevemente de las cuotas.

Actualmente, Gemini utiliza un sistema de cuotas basado en el consumo real de cómputo: tiene una cuota que se renueva cada 5 horas y también un límite total semanal. Esta cuota es bastante generosa, así que incluso hay gente que intenta conectar la versión web mediante MCP y herramientas locales para montarse un entorno de desarrollo de respaldo (broma).

En cuanto a Antigravity —al que todos suelen llamar AGY—, también cuenta con cuota cada 5 horas y cuota semanal. Además de los modelos propios de Google, permite usar otros modelos como Claude, aunque su cuota es ridículamente pequeña, prácticamente un simple extra: la cuota semanal de Claude Opus, convertida a ojo según el consumo de API, equivale a unos 5 dólares aproximadamente.

Según las pruebas de algunos usuarios de la comunidad, la cuota semanal de Pro equivale aproximadamente a 3 cuotas completas de 5 horas; esto es solo una estimación no oficial, así que consulta la página de tu cuenta para ver los límites exactos.

En mi uso real en la CLI, básicamente uso el combo Neon-Dragón (broma): Gemini Neon controlando a GPT Sol/Astra. Basta con decirle a la CLI de AGY que llame a la CLI de Codex para implementarlo y él solo la abre y la supervisa; o también puedes dejar que modifique su propio modo de orquestador para hacer algo como Gemini de orquestador y GPT de ejecutor.

Oficialmente se permite invocar la CLI de Antigravity sin modificar a través de interfaces soportadas, pero no está permitido modificar ni eludir su entorno de ejecución, usarlo como proxy de modelos de terceros ni compartir beneficios personales. Antes de experimentar con orquestación, revisa las [FAQ oficiales](https://antigravity.google/docs/faq/) para evitar infringir los términos de uso.

Antes de la era 6.3, este combo era muy práctico y además ahorraba bastante cuota; después de que saliera el gran 6.3, ya no hacen falta tantos rodeos (broma).

En cuanto a dejar que Neon haga los cambios por su cuenta, la verdad es que su frontend no es gran cosa. Probé a que escribiera escenas de videojuegos y, comparado con el rigor de GPT, sí que tiende bastante más a cometer pequeños errores.

Por eso sigo prefiriendo usarlo para tareas más divergentes, como compañero de creatividad y estética.

### Beneficio de clientes de terceros para Ultra

Por cierto, Google por fin les ha abierto a los usuarios de Ultra una vía para usar los beneficios de su suscripción desde clientes de terceros: ya se puede iniciar sesión con Google directamente en clientes compatibles como Hermes, OpenClaw u OpenCode para usar Gemini.

En comparación con antes, cuando usar un proxy inverso te ganaba fácilmente un baneo de AGY —claro que la primera vez podías recuperarlo pidiendo disculpas, pero a la segunda era baneo permanente—.

Que por fin lo hayan abierto de forma oficial está genial, y además el propio AGY sigue mejorando sin parar. ¡Maldición, cuándo lo bajarán a Pro! (broma)

[FAQ oficiales de Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Ahora viene algo que creo que mucha gente ha pagado con su suscripción sin haberlo usado jamás.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ambas son plataformas de cómputo en la nube de Google donde puedes ejecutar código Python directamente desde el navegador y aprovechar la potencia de GPU y TPU que ofrece Google.

En pocas palabras: si la tarjeta gráfica de tu computadora no da para mucho, o simplemente no quieres tener tu equipo ejecutando algo sin parar, puedes plantear mandar la tarea aquí.

### Google Colab

En septiembre de 2026, Google integró los beneficios de pago de Colab dentro de las suscripciones de Google AI. Actualmente las cuotas por nivel son las siguientes:

|Suscripción|Unidades de cómputo mensuales|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU significa Compute Unit, es decir, unidad de cómputo. Cada GPU consume una cantidad distinta de CU por hora, así que estos 200 CU no equivalen a 200 horas.

Puedes consultar la tasa de consumo por hora exacta una vez que te conectas a un entorno de ejecución.

Por ejemplo, suponiendo que un entorno consume 2 CU por hora, entonces 200 CU equivalen a 100 horas de ejecución.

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

Por eso hay otra idea que me parece muy interesante: instalar Colab CLI o conectar el MCP en Linux para que tu propio agente de IA controle Colab. Si usas Windows, también puedes probar a instalarlo dentro de tu WSL.

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

Actualmente la CLI oficial ya permite crear entornos de ejecución:

```
colab new
```

También se puede especificar la GPU:

```
colab new --gpu T4
```

Así, en teoría, puedes dejar que tu AGY o Codex local solicite por sí solo una máquina en la nube, configure el entorno, ejecute el modelo, recupere los resultados y luego libere la máquina.

Ni siquiera tiene por qué ser una tarea de IA: también puedes considerar mandar allá procesamiento de datos normal, entornos de pruebas temporales y cosas por el estilo.

Todavía no he logrado hacer funcionar de principio a fin todo este flujo automatizado, pero me parece mucho más divertido que andar trasteando a mano en la web cada vez (risas).

Eso sí, Colab al fin y al cabo no es un VPS: no esperes alojar ahí sitios web a largo plazo, proxies ni servicios que deban estar en línea las 24 horas. Los entornos de ejecución tienen un ciclo de vida limitado, así que recuerda guardar tus datos importantes a tiempo.

### Kaggle

Esto es aún más interesante, porque incluso sin comprar Google AI Pro puedes usar la potencia de cómputo gratuita que ofrece Kaggle.

Los recursos gratuitos habituales actualmente son los siguientes:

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

Sin embargo, esta fue una promoción lanzada anteriormente para Colab Pro y Pro+; aún no he confirmado si los beneficios de Colab incluidos ahora en Google AI Pro también disfrutan de esta ventaja.

[Anuncio oficial de la campaña](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

Para quienes no quieran gastar dinero, pueden perfectamente empezar trasteando con Kaggle y, solo si de verdad se les queda corto, plantearse el cómputo de pago de Colab.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Si el Gemini de la versión web a veces parece tonto, el Gemini realmente inteligente está aquí, en AI Studio; sinceramente, chatear aquí sí que se siente cómodo de verdad.

También puedes ajustar distintos parámetros del modelo, configurar el System Prompt, probar salidas estructuradas, experimentar con entradas multimodales y construir tus propias aplicaciones de IA.

Además, puedes obtener una Gemini API Key para integrar Gemini en tus propios programas, aunque la cuota de la clave en el nivel gratuito es ridículamente escasa; al activar la facturación de pago, la cuota disponible mejora bastante.

Por su parte, Google AI Pro también ofrece cuotas gratuitas más altas para algunos modelos y funciones dentro de AI Studio: al menos para chatear va más que sobrado, y también hay quienes montan un proxy inverso para programar, ya que aquí no suele haber tantos baneos.

### 10 dólares mensuales de crédito para la API

Además, a través de los beneficios de Google Developer Program, se pueden reclamar 10 dólares mensuales de crédito.

- [Google Developer Program](https://developers.google.com/program)
- [Detalles de los beneficios para desarrolladores](https://developers.google.com/profile/help/benefits)

Ojo, eso sí: actualmente reclamar este crédito implica abrir una cuenta de facturación de Google Cloud.

Por lo que he podido ver, según la cuenta pueden aparecer requisitos de prepago o verificación de pago; en mi cuenta de la región de Japón me aparecieron opciones de 800 yenes o 5000 yenes. Si se cobra, si se reembolsa y qué importe aplica depende de la página de facturación y los términos de Google.

Así que ya depende de tu cuenta y de si estás dispuesto a adelantar dinero para conseguir esos 10 dólares mensuales de crédito.

Especialmente si ya tienes una tarjeta bancaria vinculada, recuerda revisar bien tu configuración de facturación, no vaya a ser que por ir por lana acabes saliendo trasquilado (broma).

Las alertas de presupuesto de Google Cloud tampoco equivalen a un límite estricto de gasto, así que hay que tener cuidado al hacer llamadas a la API.

### Alargarle la vida a AGY

Si reclamas este crédito, hay además un uso bastante interesante.

La [documentación oficial](https://antigravity.google/docs/pay-as-you-go/) confirma que las cuentas personales de Google pueden usar su propia clave de API de Gemini en Antigravity CLI y en la aplicación de escritorio, con las tarifas de la API de Gemini. Que el crédito para desarrolladores cubra cada llamada depende de la cuenta de facturación y de las condiciones aplicables; revisa la configuración antes de usarlo.

Aparte de eso, si tienes pensado desarrollar tus propias aplicaciones de IA o montar scripts de automatización, también puedes aprovechar directamente este crédito.

10 dólares al mes no es una fortuna, pero tampoco es poco, sobre todo cuando usas modelos más económicos para tareas sencillas.

[Precios de la API de Gemini](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

La verdad es que esto apenas lo he usado (broma), así que simplemente comentaré por encima las cuotas.

Actualmente Flow ofrece 50 créditos gratuitos diarios, y Pro añade 1000 créditos adicionales al mes.

Tomando como ejemplo un video a 720p con Veo 3.1 Lite, cada generación cuesta 10 créditos, lo que significa 5 generaciones gratis al día, más otras 100 generaciones al mes con los créditos extra de Pro.

Si los gastas todos cada día, contando un mes de 30 días, serían 250 generaciones; si todos fueran videos de 8 segundos, en teoría saldrían unos 33 minutos de material en bruto.

Ahora bien, cuánto de lo generado sirve realmente ya es otra historia (risas).

También existe Flow Music para generar música; según lo que leí, Pro incluiría 10000 créditos musicales al mes, separados de los créditos de video. Aún no he verificado esta cuota, así que toma como referencia lo que muestre tu cuenta.

Yo de momento casi no he probado ninguno de los dos; cuando tenga necesidad de hacer un tráiler para algún juego o material musical, ya me pondré a trastear con ellos.

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)
    

Para estudiantes, esto probablemente les dure y les sirva mucho más que muchas de las cosas anteriores (broma).

En pocas palabras, puedes meter ahí todos tus apuntes, PDFs, páginas web y demás material, y a partir de esas fuentes hacer preguntas y respuestas, generar mapas mentales, resúmenes en audio y cosas por el estilo.

Con Pro aumenta tanto la cantidad de cuadernos permitidos como el número de fuentes que puedes importar en cada cuaderno.

Yo de momento tampoco lo he usado mucho, pero justo ahora me toca repasar para los exámenes finales, así que quizá pruebe con mis apuntes de clase y luego actualice el artículo con mi experiencia real.

## Google One && 5 TB de almacenamiento en la nube

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Por último, no te olvides de que Google AI Pro también es una suscripción de Google One.

El plan estándar de Pro que se muestra actualmente en la web oficial incluye 5 TB de almacenamiento en la nube, que se pueden usar en Google Drive, Google Photos y Gmail; como siempre, verifica la capacidad exacta en tu cuenta.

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

Además existen otros beneficios que yo de momento no tengo, como YouTube Premium Lite, Google Home Premium y Google Health Premium disponibles en ciertos planes y regiones, las funciones de Gemini integradas en Gmail y Google Docs, o el número virtual de Google Voice en cuentas de Google de Estados Unidos.

No voy a entrar en detalle con estos; si te interesan, puedes echar un vistazo directamente a la página de beneficios de Google One, ya que lo que se puede reclamar varía bastante según la región.

[Comparativa de beneficios de suscripciones de Google AI](https://gemini.google/subscriptions/)

## Grupo familiar

Si tienes buenos amigos, otras cuentas que cumplan los requisitos del grupo familiar o familiares de verdad (broma), una vez que tu cuenta principal tenga Pro o superior, puedes echar un vistazo a la función de uso compartido en familia.

Puedes compartir los beneficios elegibles de la suscripción con hasta otros 5 miembros de la familia.

Sin embargo, estar en el grupo familiar no significa que los demás reciban todos los beneficios al completo.

Algunos puntos a tener en cuenta actualmente:

- El almacenamiento en la nube de Google One es compartido
- Para el uso compartido en familia y los límites de cuota de AGY, consulta los términos oficiales y lo que muestre tu cuenta
- El alcance familiar del crédito mensual de 10 dólares para desarrolladores depende de los requisitos reales de reclamo que aparezcan en cada cuenta
- Los créditos de suscripción de Flow tienen un fondo común familiar, mientras que los créditos gratuitos diarios de cada cuenta se contabilizan aparte
- Las cuotas y el alcance de uso de la app de Gemini y de AI Studio dependen de lo que muestre la página de cada cuenta

[Guía de uso compartido en familia de Google One](https://support.google.com/googleone/answer/9004015?hl=en)

# Para terminar

La verdad es que, mientras escribía este artículo, yo mismo me di cuenta de que hay bastantes beneficios que compré y no había usado nunca (broma).

Pero tampoco hace falta inventarse tareas solo para agotar hasta el último crédito.

Al fin y al cabo, estas herramientas existen para reducir el esfuerzo y el costo de aprender, desarrollar y crear, no para sumarnos cada día la obligación de vaciar cuotas.

Con saber qué recursos tienes a mano y acordarte de usarlos cuando de verdad los necesites, creo que es más que suficiente.
