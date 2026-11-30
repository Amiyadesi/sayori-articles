---
title: Hice un juego de puzles donde primero ves el futuro y luego cambias el resultado, «Watchkeeper» (守望), y ya puedes jugarlo
published: 2026-11-30
created: 2026-11-30
updated: 2026-11-30
lastEdited: 2026-11-30
updateCount: 0
description: Un repaso y resumen sobre Watchkeeper. El juego ya está terminado y se puede probar en GodotHub o itch.io.
image: ""
tags:
  - Desarrollo de juegos
  - gamejam
category: Registro personal
draft: false
lang: es
translationKey: "posts/osgj-finished/osgj-finished"
alias: ""
---
¡Por fin! ¡Este admin ha terminado otro juego!

Han pasado solo un par de días desde que escribí el «[Diario de desarrollo de Watchkeeper 01: Proteger el presente, mirar al futuro](https://blog.sayori.org/posts/osgj-log-1/)», pero la verdad es que en estos pocos días he estado trasteando con un montón de cosas jaja.

¡Actualmente «Watchkeeper» (守望) ya está publicado en GodotHub y en itch.io!

Si les interesa, pueden ir a probarlo; el juego es gratis y también se puede jugar directamente en el navegador.

- [GodotHub](https://godothub.com/zh/1535975/watchkeeper)
- [itch.io](https://amiya-desi.itch.io/watchkeeper)

Entonces, ¡vamos a presentar el «Watchkeeper» final y, de paso, hagamos un repaso y resumen de esta Game Jam!

# El «Watchkeeper» final

El «Watchkeeper» definitivo es un juego de puzles temporal en 2D de desplazamiento lateral con estilo pixel art.

El jugador encarna a una chica que lleva un farol, explorando un antiguo observatorio y viajando de un lado a otro entre el atardecer del presente y la noche de luna del futuro.

El jugador tiene dos habilidades: «Proteger» (守) y «Mirar» (望).

Con «Mirar», el jugador puede ver el futuro que se desarrollará si las cosas siguen como están en el presente, mientras que con «Proteger», puede mantener el estado actual de un objeto hacia el futuro.

Por supuesto, algunas de las acciones normales que el jugador realice en el presente también tendrán impacto en el futuro.

Todo el juego se centra en el Reloj Estelar del vestíbulo, que conecta tres áreas principales: la Vena de Agua, la Vena de Luz y la Vena Mecánica.

El jugador debe ir comprendiendo el impacto del tiempo en distintas cosas y usar esas reglas para resolver puzles, logrando finalmente que el Reloj Estelar, que se había detenido, vuelva a funcionar.

En cuanto a por qué hay que hacer que el Reloj Estelar vuelva a funcionar, y algunos de los misterios de la historia del juego...

Mejor lo dejo para que los jugadores lo descubran por sí mismos, jeje.

# Algunas ideas descartadas

La verdad es que, si leyeron el diario de desarrollo anterior, ya sabrán que «Watchkeeper» pasó por unos cuantos cambios durante su desarrollo.

Pero aparte de que el juego pasó de 3D a 2D, también hay algunas mecánicas que imaginé al principio y que no llegaron al juego final.

Por ejemplo, al principio del todo, estuve debatiendo con Qixian sobre un objeto llamado «Ancla Temporal».

Normalmente, que el jugador mueva un objeto en el futuro no hace que la posición de ese objeto cambie en el presente.

Pero el Ancla Temporal podía servir como un objeto especial para transmitir los efectos físicos del futuro al presente.

Incluso si el jugador cambiaba el presente, haciendo que el futuro original ya fuera imposible, el impacto dejado por el Ancla Temporal seguiría existiendo.

Un futuro que ya no existe, pero que todavía puede influir en el presente.

Cuando lo discutíamos en su momento, la verdad es que la idea me gustaba bastante.

Pero al final no la metí en el juego (es broma).

Al fin y al cabo, con el tiempo de desarrollo tan limitado, conseguir hacer bien las dos mecánicas básicas de «Proteger» y «Mirar» ya requería bastante energía.

Además, parece que hay un trecho bastante largo entre una mecánica interesante y un juego interesante.

Quizás más adelante haya oportunidad de retomar estas ideas que no se implementaron y hacer algo nuevo con ellas.

# Haciendo un juego con IA otra vez

Personalmente, esta Game Jam también fue una prueba y un desafío.

Y era ver: con el nivel actual de la tecnología de IA, si me pongo a concebir, diseñar e implementar un juego junto con la IA, ¿hasta dónde podré llegar al final?

Esta vez usé principalmente a ChatGPT (Qixian), Devin y Codex para que me ayudaran a desarrollarlo.

La IA estuvo involucrada en todo, desde la idea inicial del juego hasta el diseño de las mecánicas, la concepción de los niveles, los assets de arte, la implementación del código y el testing.

Y a diferencia de otras veces, el proceso de desarrollo esta vez se acercó mucho más a una forma de trabajo colaborativo dividido.

Pero, aunque la IA de hoy en día ya puede hacer muchísimas cosas, todavía hay bastantes problemas durante el desarrollo con los que tienes que lidiar tú mismo.

Por ejemplo, en algunos detalles de los escenarios, la IA podía estar modificándolos una y otra vez y seguir sin encajar con lo que yo esperaba. A veces era mucho más cómodo abrir Godot y ajustarlo yo mismo.

Además, yo también tenía que estar constantemente aclarando qué tipo de efecto quería exactamente.

Muchas veces, hasta que no veía el resultado real, ni yo mismo tenía muy claro qué era lo que quería. Solo cuando estaba hecho y lo jugaba, podía notar qué estaba mal.

Y entonces a seguir modificando, seguir jugando y volver a modificar (risas).

Los personajes y parte de los assets de los escenarios en este juego también usaron generación de imágenes por IA, y luego pasaron por scripts para ser pixelados, coloreados, alineados y ensamblados en animaciones, mientras que otros mecanismos y assets fueron dibujados proceduralmente por código.

El uso de la IA y el origen de los assets también se dejaron registrados en el proyecto.

En general, estoy bastante satisfecho con los resultados de haber desarrollado un juego junto a la IA esta vez.

Al menos al final logramos sacar un juego completo y jugable, y no volvimos a dejarlo en otro proyecto a medio terminar.

# Mi evaluación sobre la obra final

Si tuviera que evaluar «Watchkeeper» yo mismo...

Creo que es un buen minijuego.

En conjunto está hecho con bastante mimo. Aunque su jugabilidad no tiene una profundidad enorme, la verdad es que te engancha lo suficiente para seguir jugando.

Para ser una obra de una Game Jam, me parece que está bastante bien.

Por supuesto, si hubiera tenido más tiempo de desarrollo, tal vez habría podido diseñar combinaciones de mecanismos más interesantes y puzles y contenido de exploración mucho más ingeniosos.

También habría tenido la oportunidad de hacer realidad de verdad algunas de las cosas que ideé antes.

Pero si tuviera que decir si me queda algún gran arrepentimiento, a lo mejor resulta que no tiene mucho que ver con «Watchkeeper» en sí.

# Un estilo propio

Me he dado cuenta de que, hasta el día de hoy, parece que todavía no he desarrollado un estilo de creación de juegos que sea verdaderamente mío.

Normalmente, cuando me paso por los foros o echo un vistazo a las obras de otros desarrolladores indies, encuentro nuevas promesas y veteranos que me gustan bastante, y sus obras suelen tener un estilo personal superdistintivo.

En los juegos de algunos, hasta te basta con ver una sola imagen para adivinar más o menos quién lo hizo.

Y los juegos que estoy haciendo yo ahora no parece que hayan llegado a ese nivel.

Quizás también tenga que ver con que mis habilidades artísticas no son para tirar cohetes.

Puedo inventar algunas mecánicas que me parecen divertidas, y también puedo apoyarme en la IA para materializar algunas de las escenas que tengo en la cabeza.

Pero cuando todas esas cosas se combinan, no parece que formen un estilo que haga que alguien, de un vistazo, sepa que lo ha hecho este admin.

Aunque si lo pienso bien, sí que he hecho unos cuantos juegos antes que están relacionados con el tiempo, y siempre me han encantado esos puzles que rompen con lo que el jugador asume desde el principio, además de todo tipo de exploración y secretos ocultos.

Tal vez ya tengo unas preferencias creativas bastante claras, pero simplemente no he encontrado la forma adecuada de expresarlas.

En cuanto a cómo demonios se supone que se forja un estilo propio, la verdad es que por ahora no tengo ninguna respuesta clara.

¿Surge de forma natural al seguir creando sin parar? ¿O debería ir aprendiendo y cultivando algo de forma consciente?

Puede que esta duda ya no sea solo un arrepentimiento de esta Game Jam.

También es una pregunta sobre la que voy a tener que reflexionar bastante cuando siga haciendo juegos en el futuro.

# Para terminar

Sea como sea, ¡para mí esta Game Jam ya ha llegado a su fin!

Pasar de una idea inicial, tirando por la borda diseños previos una y otra vez, hasta haber terminado de verdad un juego ahora mismo y haberlo publicado en plataformas para que otros lo prueben... la verdad es que es algo de lo que sentirse orgulloso.

Si les interesa, ¡están más que invitados a jugar a «Watchkeeper», y si tienen alguna idea o sugerencia, me lo pueden decir!

Ahora toca seguir con otras cosas; al fin y al cabo, el admin todavía tiene su propio juego de Steam que desarrollar (es broma).

Así que, ¡hasta aquí llega el registro de desarrollo de «Watchkeeper» de esta vez!

Nos vemos a la próxima ❤
