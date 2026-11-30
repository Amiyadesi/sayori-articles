---
title: "Diario de desarrollo de «Watchkeeper» 01: Guardar el presente, mirar al futuro"
published: 2026-11-27
created: 2026-11-27
updated: 2026-11-27
lastEdited: 2026-11-27
updateCount: 0
description: Primer diario de desarrollo, documentando el flujo de ideas
image: ""
tags:
  - Desarrollo de videojuegos
  - Diseño de videojuegos
category: Registro personal
draft: false
lang: es
translationKey: posts/osgj-log-1/osgj-log-1
alias: ""
---
¡Últimamente he vuelto a participar en una Game Jam!

Esta vez estoy participando en el Concurso de Desarrollo de Videojuegos de Código Abierto 2026.

El tema de este concurso es "Guardar·Mirar", y el juego que estoy desarrollando actualmente se llama, muy directamente, «Watchkeeper».

Aunque se me ocurrió el nombre rapidísimo, la verdad es que he estado dándole bastantes vueltas estos últimos días sobre cómo debería ser exactamente el juego...

# El origen

Al ver el tema de "Guardar·Mirar", lo primero que me vino a la mente fue el tiempo. Qué le voy a hacer, como administrador ya he hecho un montón de cosas relacionadas con el tiempo, y es que me encantan de verdad, jaja.

Guardar puede ser preservar algo del presente, mientras que mirar puede ser observar hacia un futuro que aún no ha sucedido.

Como en los juegos que hice antes, «[DelayTrace](https://amiya-desi.itch.io/delaytrace)» y «[Last Minute Echo](https://amiya-desi.itch.io/last-minute-echo)», o incluso más atrás con «[TimeRewindLinker](https://amiya-desi.itch.io/time-rewind-linker)».

Ya cuando estaba desarrollando «Delay Trace», diseñé tres estados: pasado, presente y futuro.

Quizás simplemente me gusta bastante esta sensación de trinidad.

¡El uno engendra al dos, el dos al tres, y el tres a todas las cosas!

Pero esta vez, quería probar algo un poco diferente.

¿Y si el futuro no estuviera fijado?

El jugador puede ir al futuro para ver en qué se convertirá el mundo actual si sigue su curso, o puede volver al presente para cambiar algunas cosas y luego viajar de nuevo al futuro para ver qué cambios exactos provocaron sus acciones recientes.

Sin embargo, además de que el presente afecte al futuro, el futuro en realidad también puede afectar al presente.

El ejemplo más sencillo es que el jugador obtenga cierta información en el futuro, y esta le ayude a completar cosas en el presente que originalmente eran imposibles de hacer.

Incluso si el jugador cambia el presente, haciendo que el futuro que vio antes ya sea imposible, seguirá recordando ese futuro.

Para el mundo, es algo que aún no ha sucedido y que quizá nunca sucederá, pero para el jugador, ya es un pasado que ha experimentado en carne propia.

Me gusta mucho esa sensación de dislocación temporal.

Y así, nacieron los tres conceptos centrales iniciales:

**Guardar, Mirar, Recordar**

Por supuesto, en ese momento yo aún no sabía cuántas veces terminaría rehaciendo esta idea que sonaba tan interesante...

# Del 3D al 2D

El «Watchkeeper» original era en realidad un juego en 3D, y además un juego de estilo pixel art 3D con perspectiva isométrica.

En aquel entonces concebí un mundo compuesto por islas flotantes, con engranajes giratorios, islas a la deriva y todo tipo de caminos que requerían viajar de un lado a otro entre dos épocas para poder cruzarlos.

El jugador incluso podía cambiar de tiempo en pleno salto para aterrizar en una plataforma que solo existía en el otro periodo de tiempo.

¿Suena bastante bien, verdad?

Y entonces lo jugué yo mismo.

No era divertido (qué tristeza).

En realidad ya había implementado todas las mecánicas a nivel técnico, pero simplemente no era divertido de jugar, y tampoco reflejaba muy bien lo de "Guardar" y "Mirar".

Lo que hacía el jugador era básicamente fijar un objeto, luego viajar al otro mundo y seguir caminando.

El por qué se fijaba o por qué se viajaba en el tiempo no parecía tener tanta importancia.

Más tarde intenté con escenarios en interiores, diferentes ángulos de cámara, distintos estilos artísticos, e incluso llegué a concebir una versión de la historia donde una hija rescataba a su padre.

Pero al final, fui descartándolo todo poco a poco.

Hasta que, de repente, se me ocurrió: ¿por qué tiene que ser un juego en 3D obligatoriamente?

Y así es como llegamos a la versión actual, de plataformas 2D en pixel art de desplazamiento lateral.

Además, personalmente me encanta el diseño de mapas tipo Metroidvania, sobre todo me gusta correr por todo el juego a ver si me he dejado algo.

Si un juego me da dos caminos, y uno de ellos parece claramente la ruta principal, lo más probable es que me vaya primero por el otro (risas).

Por eso, también espero que «Watchkeeper» pueda ofrecerle al jugador ese mismo tipo de experiencia de exploración.

# ¿Qué significa exactamente "Guardar"?

Esta fue una pregunta que Qixian y yo estuvimos discutiendo una y otra vez durante el desarrollo de estos últimos días.

Al principio, el diseño de "Guardar" era muy simple: consistía en fijar el estado actual de un objeto para que lo mantuviera en el futuro.

Pero después, durante nuestras charlas, Qixian propuso una idea que me encantó.

**¿Por qué guardar un instante significa obligatoriamente que las cosas en el presente tienen que dejar de moverse?**

Por ejemplo, imagina una plataforma que sube y baja constantemente.

El jugador utiliza "Guardar" cuando la plataforma sube a cierta altura, registrando la posición de la plataforma en ese momento exacto.

Sin embargo, la plataforma seguirá subiendo y bajando en el presente.

Cuando el jugador viaja al futuro, la plataforma que originalmente se habría detenido en el fondo debido al desgaste, aparecerá en la altura que el jugador registró anteriormente.

El jugador guardó un instante y se lo entregó al futuro.

Mientras tanto, el mundo del presente sigue su curso.

¡En ese mismo momento pensé que este diseño estaba genial!

Además, si el jugador solo puede guardar una cosa a la vez, cada vez que elija guardar algo nuevo, también significará renunciar a lo que había guardado antes.

Así se pueden generar combinaciones bastante interesantes.

# ¿Qué es exactamente lo que cambiará con el tiempo?

Para evitar que el juego se convierta en un montón de mecanismos desconectados de todo tipo, en la versión actual he intentado resumir el impacto del tiempo sobre diferentes cosas en varias reglas más o menos unificadas:

- **Madera**: Los puentes, escaleras y cajas de madera se irán pudriendo gradualmente con el tiempo.
    
- **Piedra**: Los muros que ya están agrietados se derrumbarán en el futuro, y quizás formen nuevos caminos a causa de ello.
    
- **Agua**: El flujo de agua que se abre en el presente se acumulará en el futuro, levantando objetos o inundando ciertos lugares.
    
- **Plantas**: Las plantas que tienen agua y luz seguirán creciendo, pudiendo formar nuevas rutas para trepar, o también bloqueando los caminos originales.
    
- **Máquinas**: La maquinaria en constante funcionamiento se detendrá en el futuro, y el jugador puede elegir conservar su estado de un momento determinado para llevarlo al futuro.


Tomemos como ejemplo una caja de madera común y corriente.

El jugador puede empujarla en el presente, y este cambio en su posición también afectará al futuro.

Si el jugador guarda la caja de madera, entonces no se pudrirá en el futuro, e incluso podrá flotar gracias al nivel del agua futuro, convirtiéndose en una plataforma sobre la que el jugador puede pararse.

Pero tras la subida del nivel del agua, otros caminos que antes se podían cruzar podrían quedar inundados.

Y el crecimiento de las plantas también es muy interesante. Aunque las enredaderas que crecen pueden ayudar al jugador a alcanzar lugares altos, una vegetación demasiado frondosa también puede bloquear una puerta.

Por lo tanto, a veces el jugador necesitará guardar el estado en el que la planta aún no ha crecido, y otras veces necesitará dejar que siga creciendo.

Espero que los jugadores se familiaricen poco a poco con estas reglas y luego intenten combinarlas.

E incluso que de repente piensen: "Eh, ¿esto también se podrá usar de esta manera?".

Esta es probablemente una de mis experiencias favoritas cuando juego a juegos de puzzles.

Claro, lo de arriba trata principalmente de mis ideas de diseño para «Watchkeeper». En cuanto a cómo quedarán estas ideas una vez convertidas en un juego de verdad, y en qué demonios he convertido el juego durante estos últimos días...

Lo dejaré para contarlo en el próximo diario de desarrollo, jeje.

Bueno, ¡pues este diario de desarrollo termina aquí por ahora!

¡Hasta la próxima! ❤
