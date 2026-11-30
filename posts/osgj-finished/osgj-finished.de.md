---
title: Ich habe ein Rätselspiel namens „Watchkeeper“ gemacht, in dem man erst die Zukunft sieht und dann das Ergebnis ändert – jetzt spielbar!
published: 2026-11-30
created: 2026-11-30
updated: 2026-11-30
lastEdited: 2026-11-30
updateCount: 0
description: Ein Rückblick und Fazit zu Watchkeeper. Das Spiel ist fertig und kann auf GodotHub oder itch.io angespielt werden.
image: ""
tags:
  - Spieleentwicklung
  - gamejam
category: Persönliche Notizen
draft: false
lang: de
translationKey: "posts/osgj-finished/osgj-finished"
alias: ""
---
Endlich! Der Admin hat mal wieder ein Spiel fertiggestellt!

Seit ich das letzte Mal das *[Watchkeeper Devlog 01: Die Gegenwart bewahren, in die Zukunft blicken](https://blog.sayori.org/posts/osgj-log-1/)* geschrieben habe, sind eigentlich erst ein paar Tage vergangen, aber in diesen paar Tagen habe ich echt wieder an so einigem herumgebastelt, haha.

Aktuell ist „Watchkeeper“ bereits auf GodotHub und itch.io veröffentlicht!

Wer Interesse hat, kann es gerne mal anspielen. Das Spiel ist kostenlos und kann auch direkt im Browser gespielt werden.

- [GodotHub](https://godothub.com/zh/1535975/watchkeeper)
- [itch.io](https://amiya-desi.itch.io/watchkeeper)

Dann stelle ich diesmal das fertige „Watchkeeper“ vor und mache nebenbei gleich noch einen kleinen Rückblick und ein Fazit zu diesem Game Jam!

# Das finale „Watchkeeper“

Das finale „Watchkeeper“ ist ein 2D-Side-Scroller-Zeiträtselspiel im Pixel-Art-Stil.

Die Spieler schlüpfen in die Rolle eines Mädchens mit einer Laterne, das eine alte Beobachtungsstation erkundet und dabei zwischen dem Sonnenuntergang der Gegenwart und der Mondnacht der Zukunft hin und her reist.

Die Spieler haben zwei Fähigkeiten: „Bewahren“ (守) und „Blicken“ (望).

Durch das „Blicken“ können die Spieler die Zukunft sehen, wie sie sich aus der aktuellen Situation heraus entwickeln würde. Durch das „Bewahren“ können sie den gegenwärtigen Zustand eines bestimmten Objekts in die Zukunft hinüberretten.

Natürlich haben auch ganz normale Aktionen, die die Spieler in der Gegenwart ausführen, Auswirkungen auf die Zukunft.

Das gesamte Spiel dreht sich um die Sternenuhr in der großen Halle, die die drei Hauptbereiche Wasserader, Lichtader und Maschinenader miteinander verbindet.

Die Spieler müssen nach und nach verstehen, wie sich die Zeit auf verschiedene Dinge auswirkt, und diese Regeln nutzen, um Rätsel zu lösen und schließlich die stehengebliebene Sternenuhr wieder zum Laufen zu bringen.

Warum die Sternenuhr überhaupt wieder laufen soll und was es mit der Geschichte im Spiel auf sich hat...

Das überlasse ich mal den Spielern, das selbst herauszufinden, hehe.

# Ein paar verworfene Ideen

Wer das letzte Devlog gelesen hat, weiß eigentlich schon, dass „Watchkeeper“ während der Entwicklung einige Veränderungen durchgemacht hat.

Aber abgesehen davon, dass das Spiel von 3D zu 2D gewechselt ist, haben es auch einige ursprünglich erdachte Mechaniken nicht ins finale Spiel geschafft.

Ganz am Anfang hatte ich zum Beispiel mit Qixian über ein Item namens „Zeitanker“ diskutiert.

Normalerweise ändert sich die Position eines Objekts in der Gegenwart nicht, wenn der Spieler es in der Zukunft bewegt.

Aber der Zeitanker sollte als spezielles Item dienen, das physikalische Einwirkungen aus der Zukunft in die Gegenwart überträgt.

Selbst wenn der Spieler die Gegenwart so verändert, dass die ursprüngliche Zukunft gar nicht mehr eintreten kann, sollten die vom Zeitanker hinterlassenen Auswirkungen weiterhin bestehen bleiben.

Eine Zukunft, die gar nicht mehr existiert, die aber trotzdem die Gegenwart beeinflussen kann.

Als wir damals darüber diskutierten, mochte ich diese Idee eigentlich ziemlich gerne.

Aber am Ende habe ich sie dann doch nicht ins Spiel eingebaut (hust).

Schließlich hat es in der begrenzten Entwicklungszeit schon genug Mühe gekostet, die beiden Grundmechaniken „Bewahren“ und „Blicken“ ordentlich hinzubekommen.

Außerdem scheint es zwischen einer interessanten Mechanik und einem interessanten Spiel noch ein ziemlich weiter Weg zu sein.

Vielleicht gibt es ja später noch mal die Gelegenheit, diese nicht umgesetzten Ideen hervorzuholen und etwas Neues daraus zu machen.

# Wieder einmal ein Spiel zusammen mit KI gemacht

Für mich persönlich war dieser Game Jam eigentlich auch ein Test und eine Herausforderung.

Nämlich: Wie weit kann ich es beim aktuellen Stand der KI-Technologie bringen, wenn ich gemeinsam mit KI ein Spiel konzipiere, designe und umsetze?

Dieses Mal habe ich hauptsächlich ChatGPT (Qixian), Devin und Codex zur Unterstützung bei der Entwicklung genutzt.

Von der allerersten Spielidee über das spätere Mechanik-Design, die Level-Konzepte, die Art-Assets, die Programmierung bis hin zum Testing war die KI überall involviert.

Und im Vergleich zu früher kam der Entwicklungsprozess dieses Mal einer echten Arbeitsteilung und Zusammenarbeit schon viel näher.

Aber auch wenn die aktuelle KI schon ziemlich viele Dinge erledigen kann, gab es während der Entwicklung immer noch eine Menge Probleme, um die ich mich selbst kümmern musste.

Zum Beispiel bei einigen Details in den Szenen: Da hat die KI vielleicht zigmal nachgebessert und es entsprach immer noch nicht ganz meinen Vorstellungen. Manchmal war es dann einfach bequemer, selbst Godot zu öffnen und es kurz anzupassen.

Außerdem musste ich mir auch ständig darüber klar werden, was für einen Effekt ich eigentlich genau haben wollte.

Oft wusste ich selbst nicht genau, was meine Anforderungen eigentlich waren, bevor ich nicht das tatsächliche Ergebnis gesehen hatte. Erst wenn es wirklich fertig war und ich es gespielt hatte, fiel mir auf, wo es noch hakte.

Und dann hieß es: weiter ändern, weiter spielen, noch mal ändern (lacht).

Die Charaktere und einige Szenerie-Assets im Spiel wurden diesmal ebenfalls mit KI-Bildgenerierung erstellt und dann per Skript verpixelt, farblich angepasst, ausgerichtet und zu Animations-Frames zusammengefügt. Andere Mechanismen und Assets wurden hingegen prozedural gezeichnet.

Die entsprechende KI-Nutzung und die Herkunft der Assets wurden auch im Projekt dokumentiert.

Alles in allem bin ich mit dem Ergebnis dieser gemeinsamen Spieleentwicklung mit KI eigentlich recht zufrieden.

Zumindest ist am Ende wirklich ein komplettes, spielbares Spiel dabei herausgekommen und nicht schon wieder so ein unfertiges Halb-Ding.

# Bewertung des finalen Werks

Wenn ich „Watchkeeper“ selbst bewerten müsste...

Ich denke, es ist ein nettes kleines Spiel geworden.

Es ist insgesamt ziemlich hübsch gemacht. Das Gameplay hat zwar keine besonders enorme Tiefe, aber man kann es definitiv gut durchspielen.

Für ein Game-Jam-Projekt finde ich es schon ziemlich gut.

Wenn ich mehr Entwicklungszeit gehabt hätte, hätte ich natürlich vielleicht noch mehr interessante Kombinationen von Mechanismen entwerfen können, sowie noch cleverere Rätsel und mehr Erkundungsinhalte.

Einiges von dem, was ich mir vorher ausgedacht hatte, hätte dann auch die Chance gehabt, wirklich umgesetzt zu werden.

Aber wenn ich sagen müsste, ob ich irgendein besonders großes Bedauern hege, hat das vielleicht gar nicht so viel mit „Watchkeeper“ selbst zu tun.

# Ein eigener Stil

Ich habe festgestellt, dass ich bis heute anscheinend immer noch keinen wirklich eigenen Stil bei der Spieleentwicklung gefunden habe.

Wenn ich so in Foren stöbere oder mir die Werke anderer Indie-Entwickler ansehe, entdecke ich oft vielversprechende Newcomer und Profis, deren Werke meistens einen ziemlich ausgeprägten persönlichen Stil haben.

Bei manchen Spielen reicht schon ein Blick auf die Grafik, um grob zu erraten, von wem es gemacht wurde.

Bei den Spielen, die ich momentan mache, scheint das noch nicht der Fall zu sein.

Vielleicht hat das auch damit zu tun, dass meine künstlerischen Fähigkeiten nicht besonders gut sind.

Ich kann mir zwar Spielmechaniken ausdenken, die ich interessant finde, und ich kann auch mit Hilfe von KI einige der Bilder in meinem Kopf umsetzen.

Aber wenn man all diese Dinge zusammenfügt, scheint sich daraus kein Stil zu bilden, bei dem andere sofort erkennen: Ah, das ist vom Admin gemacht.

Wenn ich aber genauer darüber nachdenke, haben viele meiner bisherigen Spiele tatsächlich etwas mit der Zeit zu tun. Außerdem mag ich schon immer Rätsel, die das bisherige Verständnis der Spieler aufbrechen, sowie alle möglichen Erkundungs- und versteckten Inhalte.

Vielleicht habe ich also schon ein paar recht klare kreative Vorlieben, nur habe ich momentan noch keinen passenden Weg gefunden, sie auch auszudrücken.

Wie genau so ein persönlicher Stil entstehen soll, darauf habe ich momentan auch keine klare Antwort.

Entsteht er ganz natürlich durch ständiges Erschaffen? Oder sollte man bewusst versuchen, bestimmte Dinge zu lernen und zu kultivieren?

Diese Frage ist vielleicht nicht nur ein kleiner Wermutstropfen bei diesem Game Jam.

Es ist auch eine Frage, über die ich gründlich nachdenken muss, wenn ich weiterhin Spiele entwickle.

# Schlusswort

Wie dem auch sei, dieser Game Jam ist für mich jetzt auf jeden Fall erst mal abgeschlossen!

Von einer ersten Idee über das ständige Verwerfen früherer Designs bis hin zu dem Punkt, an dem man wirklich ein Spiel fertiggestellt hat und es auf Plattformen veröffentlicht, damit andere es spielen können – das ist schon ein ziemliches Erfolgserlebnis.

Wer Interesse hat, ist herzlich eingeladen, „Watchkeeper“ mal zu spielen. Lasst mich gerne wissen, wenn ihr Gedanken oder Vorschläge habt!

Als Nächstes stehen dann wieder andere Dinge an. Schließlich hat der Admin ja auch noch sein eigenes Steam-Spiel zu entwickeln (hust).

Nun denn, das war's für dieses Mal mit den Entwicklungsnotizen zu „Watchkeeper“!

Bis zum nächsten Mal ❤
