---
title: "\"Watchkeeper\" Entwicklertagebuch 01: Die Gegenwart bewahren, in die Zukunft blicken"
published: 2026-11-27
created: 2026-11-27
updated: 2026-11-27
lastEdited: 2026-11-27
updateCount: 0
description: Erstes Entwicklertagebuch, Aufzeichnung der Entwicklungsideen
image: ""
tags:
  - Spieleentwicklung
  - Spieldesign
category: Persönliche Aufzeichnungen
draft: false
lang: de
translationKey: posts/osgj-log-1/osgj-log-1
alias: ""
---
Ich nehme in letzter Zeit wieder an Game Jams teil!

Dieses Mal mache ich beim Open Source Game Development Competition 2026 mit.

Das Thema dieses Wettbewerbs ist „Bewahren · Blicken“ (守·望), und das Spiel, das ich gerade entwickle, heißt passenderweise einfach „Watchkeeper“ (《守望》).

Obwohl der Name schnell gefunden war, habe ich mir in den letzten Tagen doch ziemlich den Kopf darüber zerbrochen, wie das Spiel eigentlich aussehen soll...

# Ursprung

Als ich das Thema „Bewahren · Blicken“ sah, dachte ich an die Zeit. Da kann man nichts machen, ich habe als Admin eben schon einiges mit Zeit gemacht und mag das wirklich sehr, haha.

Bewahren kann bedeuten, etwas in der Gegenwart festzuhalten, während Blicken bedeuten kann, in die noch nicht geschehene Zukunft zu schauen.

Zum Beispiel meine früheren Spiele „[DelayTrace](https://amiya-desi.itch.io/delaytrace)“ und „[Last Minute Echo](https://amiya-desi.itch.io/last-minute-echo)“ oder das noch ältere „[TimeRewindLinker](https://amiya-desi.itch.io/time-rewind-linker)“.

Schon bei der Entwicklung von „Delay Trace“ hatte ich drei Zustände entworfen: Vergangenheit, Gegenwart und Zukunft.

Vielleicht mag ich diese Art von Dreifaltigkeit einfach ziemlich gern.

Aus der Eins entsteht die Zwei, aus der Zwei die Drei, und aus der Drei die zehntausend Dinge!

Aber dieses Mal wollte ich etwas anderes ausprobieren.

Was wäre, wenn die Zukunft gar nicht festgelegt ist?

Der Spieler kann in die Zukunft reisen, um zu sehen, wie sich die heutige Welt weiterentwickelt hat. Er kann aber auch in die Gegenwart zurückkehren, Dinge verändern und dann wieder in die Zukunft aufbrechen, um zu sehen, welche Veränderungen seine Handlungen bewirkt haben.

Doch nicht nur die Gegenwart beeinflusst die Zukunft, auch die Zukunft kann sich auf die Gegenwart auswirken.

Das einfachste Beispiel ist, dass der Spieler in der Zukunft bestimmte Informationen erhält, die ihm in der Gegenwart helfen, Dinge zu tun, die vorher unmöglich waren.

Selbst wenn der Spieler die Gegenwart verändert und die zuvor gesehene Zukunft dadurch unmöglich macht, erinnert er sich noch immer an diese Zukunft.

Für die Welt ist das etwas, das noch nicht passiert ist oder sogar niemals passieren wird. Aber für den Spieler ist es bereits eine selbst erlebte Vergangenheit.

Ich mag dieses Gefühl der zeitlichen Verschiebung wirklich sehr.

Und so entstanden die ersten drei Kernkonzepte:

**Bewahren, Blicken, Erinnern**

Natürlich ahnte ich damals noch nicht, wie oft ich diese eigentlich recht interessant klingende Idee in der Folgezeit noch umwerfen und neu machen würde...

# Von 3D zu 2D

Ursprünglich war „Watchkeeper“ eigentlich ein 3D-Spiel, genauer gesagt ein 3D-Pixel-Art-Spiel aus der isometrischen Perspektive.

Damals stellte ich mir eine Welt aus schwebenden Inseln vor, mit rotierenden Zahnrädern, driftenden Inseln und allerlei Wegen, die man nur passieren konnte, indem man zwischen zwei Zeiten hin und her sprang.

Man konnte sogar mitten im Sprung die Zeit wechseln, um dann auf einer Plattform zu landen, die nur in der anderen Zeit existierte.

Klingt doch gar nicht schlecht, oder?

Dann habe ich es selbst mal angespielt.

Macht keinen Spaß (Trauer).

Technisch waren zwar alle Mechaniken umgesetzt, aber das Spielen selbst war einfach nicht interessant, und auch das „Bewahren“ und „Blicken“ kam nicht richtig zur Geltung.

Das, was der Spieler tat, war im Grunde nur, ein Ding zu fixieren, in eine andere Welt zu reisen und dann hinüberzugehen.

Warum man etwas fixieren und warum man durch die Zeit reisen musste, schien gar nicht so wichtig zu sein.

Später probierte ich noch Innenszenarien, verschiedene Kameraperspektiven und Artstyles aus und entwarf sogar eine Story-Version, in der eine Tochter ihren Vater rettet.

Letztendlich habe ich das aber alles nach und nach wieder verworfen.

Bis mir irgendwann plötzlich in den Sinn kam: Warum muss es denn unbedingt ein 3D-Spiel sein?

Und so entstand die aktuelle 2D-Side-Scroller-Pixel-Art-Version.

Außerdem liebe ich ohnehin das Map-Design von Metroidvanias, besonders das Gefühl, überall im Spiel herumzurennen und zu schauen, ob ich nicht irgendetwas übersehen habe.

Wenn mir ein Spiel zwei Wege gibt und einer davon offensichtlich der Hauptpfad ist, dann werde ich höchstwahrscheinlich erst einmal den anderen Weg einschlagen (lach).

Deshalb hoffe ich, dass „Watchkeeper“ den Spielern genau so eine Erkundungserfahrung bieten kann.

# Was genau bedeutet „Bewahren“?

Das ist eine Frage, die ich in den letzten Tagen der Entwicklung immer wieder mit Qixian diskutiert habe.

Das ursprüngliche Design für das „Bewahren“ war eigentlich ganz simpel: Man fixiert den aktuellen Zustand eines Objekts, sodass es diesen auch in der Zukunft beibehält.

Aber bei einer späteren Diskussion brachte Qixian eine Idee ein, die mir sehr gut gefiel.

**Warum muss das Festhalten eines Moments zwangsläufig bedeuten, dass die Dinge im Hier und Jetzt aufhören, sich zu bewegen?**

Angenommen, wir haben eine Plattform, die sich ständig auf und ab bewegt.

Der Spieler benutzt „Bewahren“, wenn die Plattform eine bestimmte Höhe erreicht hat, und zeichnet so ihre Position in genau diesem Moment auf.

Die Plattform wird sich in der Gegenwart jedoch weiterhin auf und ab bewegen.

Wenn der Spieler dann in die Zukunft reist, taucht die Plattform, die eigentlich wegen eines Defekts am Boden zum Stillstand gekommen wäre, auf der zuvor aufgezeichneten Höhe auf.

Der Spieler hat einen Moment bewahrt und diesen der Zukunft übergeben.

Und die gegenwärtige Welt dreht sich trotzdem weiter.

Ich fand dieses Design auf Anhieb großartig!

Und wenn der Spieler zur gleichen Zeit immer nur eine Sache bewahren kann, bedeutet jede Entscheidung für etwas Neues auch, das zuvor Bewahrte aufzugeben.

Dadurch können ziemlich interessante Kombinationen entstehen.

# Was genau verändert die Zeit?

Um zu vermeiden, dass das Spiel zu einer Ansammlung völlig unzusammenhängender Mechanismen verkommt, habe ich in der aktuellen Version versucht, die Auswirkungen der Zeit auf verschiedene Dinge in ein paar einheitlichen Regeln zusammenzufassen:

- **Holz**: Hölzerne Brücken, Leitern und Kisten verrotten allmählich mit der Zeit.
    
- **Stein**: Bereits rissige Wände stürzen in der Zukunft ein, was wiederum neue Wege eröffnen kann.
    
- **Wasser**: Ein jetzt aufgedrehter Wasserfluss sammelt sich in der Zukunft an, trägt Objekte nach oben oder überflutet bestimmte Bereiche.
    
- **Pflanzen**: Pflanzen, die Wasser und Licht haben, wachsen unaufhörlich weiter. Sie können neue Kletterrouten bilden, aber auch ursprüngliche Wege blockieren.
    
- **Maschinen**: Ununterbrochen laufende Maschinen kommen in der Zukunft zum Stillstand, und der Spieler kann sich dafür entscheiden, ihren Zustand in einem bestimmten Moment für die Zukunft zu bewahren.


Nehmen wir zum Beispiel eine gewöhnliche Holzkiste.

Der Spieler kann sie in der Gegenwart verschieben, und diese Positionsänderung wirkt sich auch auf die Zukunft aus.

Wenn der Spieler die Holzkiste bewahrt, verrottet sie in der Zukunft nicht. Sie kann sogar durch den gestiegenen Wasserspiegel in der Zukunft aufschwimmen und so zu einer Plattform werden, auf der der Spieler stehen kann.

Aber wenn der Wasserspiegel steigt, könnten andere, vorher passierbare Wege überflutet werden.

Auch das Pflanzenwachstum ist ziemlich spannend. Die sprießenden Ranken helfen dem Spieler zwar, höher gelegene Orte zu erreichen, aber zu üppiges Grün kann auch eine Tür versperren.

Daher muss der Spieler manchmal den noch nicht gewachsenen Zustand einer Pflanze bewahren, manchmal aber auch zulassen, dass sie weiter wächst.

Ich hoffe, dass die Spieler mit diesen Regeln nach und nach vertraut werden und dann versuchen, sie kombiniert einzusetzen.

Und dass sie vielleicht sogar selbst plötzlich denken: „Hey, könnte man das Ding nicht auch so benutzen?“

Das ist wohl eine meiner Lieblingserfahrungen, wenn ich selbst Rätselspiele spiele.

Natürlich ging es in dem, was ich oben erzählt habe, hauptsächlich um meine Designideen für „Watchkeeper“. Wie diese Ideen letztendlich als echtes Spiel aussehen werden und was ich in den letzten Tagen mit dem Spiel eigentlich so angestellt habe...

Das hebe ich mir mal für das nächste Entwicklertagebuch auf, hehe.

Damit endet dieses Entwicklertagebuch erst einmal für heute!

Bis zum nächsten Mal ❤
