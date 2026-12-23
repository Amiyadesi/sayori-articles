---
title: "Du hast Google AI Pro gekauft, nicht nur Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "Am Black Friday habe ich Google AI Pro abonniert. Neben Gemini und der Neon-Kombi gibt’s monatlich 200 CU bei Colab, Entwicklerguthaben und Flow. Auf eure Tipps hin habe ich Animation und Musik fürs nächste Video ausprobiert und herausgefunden, wie sich die 10 Dollar nutzen lassen."
image: ""
tags:
  - Google
  - Gemini
category: "Tutorials"
draft: false
alias: ""
lang: de
translationKey: posts/google-pro-intro/google-pro-intro
---
# Der Anlass

Am Black Friday habe ich bei einem Jahresabo von Google AI Pro zum halben Preis zugeschlagen – damit habe ich endlich mal eine langfristige Absicherung.

Allerdings ist mir aufgefallen, dass viele in meinem Umfeld, die sich Google AI Pro geholt haben, eigentlich nur im Gemini Web und in der App chatten und dazu noch mit AGY Skripte schreiben. Da kam mir die Idee, mal die echten Vorteile von Google AI Pro aufzuschreiben, damit niemand sein Abo verschwendet.

Schließlich reden wir hier von Google – dem größten Tech-Giganten überhaupt, der von der Ära des mobilen Internets bis in die heutige KI-Ära nie den Anschluss verloren hat. Und du hast nun mal Google AI Pro gekauft, nicht bloß Gemini Pro (hust).

Klar, am Ende kommt es immer darauf an, ob du das Ganze überhaupt brauchst. Schließlich sollen die Vorteile dir dienen – und nicht du dich von irgendwelchen Kontingenten versklaven lassen (haha).

Die erste Fassung stammt vom 15. Dezember. Unter [meinem ersten Video](https://www.bilibili.com/video/BV11pmoz6E2A) schrieb jemand, bei Googles Komplettpaket schaffe man es nicht mal, alle Kontingente zu finden, geschweige denn sie aufzubrauchen.

Ich wollte schon antworten, dass ich doch ziemlich gründlich gesucht hatte. Sogar Flow Music hatte ich erwähnt!

Dann habe ich nachgesehen. Stimmt. Zwei Zeilen.

Für die nächste Folge brauchte ich sowieso Animation und Musik. Also habe ich eure Tipps ausprobiert und hier meine Erfahrungen und die Antworten auf häufige Fragen ergänzt.

Am 23. Dezember habe ich den Artikel noch einmal ergänzt. Nachdem ich ihn vor ein paar Tagen auf [LINUX DO](https://linux.do/t/topic/3396942) gestellt hatte, haben manche ihn direkt ihrer KI gegeben. Das finde ich auch eine gute Idee.

Wenn deine KI ebenfalls nachsehen soll, spring direkt zum [Prompt am Ende](#我买的这些东西到底用得上几个).

# Überblick über die Vorteile

## Gemini Web && Antigravity

Diese beiden dürften wohl allseits bekannt sein (haha). In der Web-Oberfläche kann man Bilder generieren (Nano Banana 3), Videos erstellen, Deep Research betreiben und vieles mehr. Darüber hinaus gibt es noch das speziell für Videogenerierung gedachte Flow sowie Gemini Notebook (ehemals NotebookLM) zur Materialaufbereitung.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Reden wir kurz über die Kontingente.

Bei [Gemini im Web und in der App](https://support.google.com/gemini/answer/16275805?hl=zh-Hans) hängt der Verbrauch vom Modell, der Schwierigkeit der Aufgabe und der Gesprächslänge ab. Bis zum Wochenlimit wird das Kontingent alle fünf Stunden aufgefrischt. Den Stand findest du in den Einstellungen unter „Nutzungslimits“.

Auch bei [Antigravity](https://antigravity.google/docs/plans), kurz AGY, gibt’s im bezahlten Pro-Abo ein Fünf-Stunden- und ein Wochenlimit. Neben Googles Modellen kannst du etwa Claude nutzen, aber das ist eher eine kleine Zugabe: grob geschätzt 5 Dollar Gegenwert, selbst bei Ultra 20x nur etwa 50 Dollar.

In der Community habe ich Schätzungen gesehen, nach denen eine Woche Pro etwa drei vollen Fünf-Stunden-Kontingenten entspricht, also rund 120 Dollar.

Im Terminal nutze ich meist die Neon-Kombi: Gemini Neon dirigiert GPT Sol/Astra. Ich sage der AGY CLI einfach: „Lass das die Codex CLI umsetzen.“ Sie startet sie dann und behält den Fortschritt im Auge. Oder ich lasse AGY die eigene Aufgabenverteilung anpassen: Gemini plant, GPT legt los.

Vor der 6.3-Ära war diese Kombi wirklich super praktisch und hat zudem ordentlich Kontingent gespart. Seit 6.3 höchstpersönlich draußen ist, braucht man diese ganzen Umwege allerdings gar nicht mehr (hust).

Was das direkte Ändern durch Neon selbst angeht: Im Frontend ist es tatsächlich nicht so stark. Ich habe damit mal versucht, Spielszenen zu schreiben, und im Vergleich zur Gründlichkeit von GPT schleichen sich doch spürbar leichter kleine Fehler ein.

Deshalb nutze ich es weiterhin lieber für offenere, kreative Aufgaben – quasi als Partner für Ideenfindung und Ästhetik.

### Wo sich Gemini sonst noch versteckt

Manches davon geht auch ohne Pro. Welche Funktionen du bekommst, hängt von Region und Konto ab.

Wenn ich für ein Spiel eine eigene Seite gestalten möchte, kann ich im [KI-Modus der Google-Suche](https://support.google.com/websearch/answer/16011537?hl=zh-Hans) nach Beispielen fragen. Habe ich dann zu viele Tabs offen, um alles einzeln zu kopieren, wähle ich die interessanten aus und lasse [Gemini in Chrome](https://support.google.com/chrome/answer/16283624?hl=zh-Hans) sie vergleichen.

Wie meine Seite aussehen könnte, kann ich mit [Stitch](https://stitch.google.com/) von Google Labs ausprobieren. Klingt spannender, als Neon gleich das Frontend programmieren zu lassen.

Auch in [Gmail, Docs, Sheets und Präsentationen](https://support.google.com/drive/answer/13952129?hl=zh-Hans) lässt sich Gemini direkt aufrufen. Das Beste an [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans) auf dem Handy: Wenn ich nicht mal weiß, wie ein Ding heißt, kann ich einfach die Kamera darauf richten.

Den in den Kommentaren erwähnten Gemini Agent habe ich noch nicht. Sobald ich ihn arbeiten lassen kann, schreibe ich mehr dazu.

Jemand meinte, jeder Dienst hätte sein eigenes Kontingent. Die einzelnen Limits konnte ich finden, aber keine Übersicht, die genau zeigt, was wo abgezogen wird. Google hat wirklich überall seine Finger im Spiel.

Eines ist sicher: Seit dem 18. Juni 2026 verarbeitet die [alte Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) keine Anfragen über kostenlose Privatkonten und private Pro- oder Ultra-Abos mehr. Für dein persönliches Abo im Terminal nimmst du jetzt die Antigravity CLI. Ein eigener API-Schlüssel ist eine andere Geschichte.

### Ultra mit Clients von Drittanbietern

Mit Ultra kannst du dich in unterstützten Clients wie Hermes, OpenClaw und OpenCode über Google anmelden und Gemini nutzen. Wer stattdessen AGY-Zugangsdaten für einen Reverse Proxy verwendet, riskiert eine Sperre des AGY-Zugangs.

Mensch, wann bekommen wir diese Anmeldung endlich auch mit Pro?

[Offizielle Antigravity-FAQ](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Als Nächstes kommt etwas, wofür viele meiner Meinung nach zwar zahlen, es aber noch nie im Leben angerührt haben.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Beides sind Cloud-Rechenplattformen von Google, auf denen man Python-Code direkt im Browser ausführen und dabei die von Google bereitgestellte GPU- und TPU-Rechenleistung nutzen kann.

Kurz gesagt: Wenn die Grafikkarte in deinem Rechner nicht viel taugt oder du deinen PC nicht stundenlang irgendetwas durchrechnen lassen willst, kannst du die Aufgabe einfach hierhin auslagern.

### Google Colab

Seit September 2026 integriert Google die kostenpflichtigen Colab-Vorteile schrittweise in die Google-AI-Abos. Pro Monat gibt es:

|Abo|Monatliche Recheneinheiten|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|Je nach Tarif 1.000 oder 2.000 CU|

In [Kommentar 71](https://linux.do/t/topic/3396942/71) schrieb jemand, Ultra enthalte 2.500 CU. Ich hatte schon geantwortet, dass meine Recherche wohl falsch war. Dann öffnete ich die Links in der Tabelle erneut: Google nennt weiterhin 1.000 oder 2.000.

Ich lasse die Tabelle vorerst so stehen. Falls jemand mit Ultra nachsehen kann, wie viele Einheiten monatlich neu ankommen, nennt bitte auch den konkreten Tarif: Im Guthaben können noch ungenutzte Einheiten vom Vormonat stecken.

CU steht für Compute Unit, also Recheneinheit. Da verschiedene GPUs unterschiedlich viele CU pro Stunde verbrauchen, bedeuten 200 CU hier nicht gleich 200 Stunden.

Den genauen Verbrauch pro Stunde kannst du sehen, sobald du eine Laufzeitumgebung verbunden hast.

Nehmen wir zum Beispiel an, eine bestimmte Umgebung verbraucht 2 CU pro Stunde – dann entsprechen 200 CU genau 100 Stunden Laufzeit.

In den Kommentaren kam die Frage auf: Warum schreibe ich „monatlich“, wenn Gemini von 90 Tagen spricht?

**Die Gutschrift kommt monatlich. 90 Tage ist sie gültig.** Laut [Colab-FAQ](https://research.google.com/colaboratory/faq.html) richtet sich der monatliche Termin nach der Freischaltung. Die [Preisseite](https://colab.research.google.com/signup) nennt die Gültigkeitsdauer separat. Du musst die Einheiten vom letzten Monat weder bis Monatsende aufbrauchen noch drei Monate auf Nachschub warten.

Pro und trotzdem 0 CU? Schau oben rechts in Colab, mit welchem Konto du angemeldet bist, dann unter Einstellungen → Abo. Kostenlose Google-One-Testabos sind ausgenommen. Bei Familien zählt das Konto der Familienverwaltung. Außerdem muss es in deiner Region kostenpflichtiges Colab geben. Zugang zu Gemini allein reicht nicht.

Und was man damit alles anstellen kann? Da gibt es jede Menge Spielereien:

- Open-Source-Modelle ausführen, die der eigene Rechner nicht packt
- LoRAs trainieren
- Whisper zur Spracherkennung und Untertitelerstellung laufen lassen
- Qwen-TTS für Sprachsynthese nutzen
- RVC-Stimmmodelle trainieren
- Komplexe PDF-Dokumente mit MinerU parsen
- ComfyUI für Bildgenerierung in der Cloud nutzen
- Machine-Learning-Experimente durchführen

Ich bastele in letzter Zeit selbst viel an TTS- und RVC-Sachen herum, daher ist diese Rechenleistung für mich ziemlich nützlich.

Zum Beispiel synthetisiere ich mit Qwen-TTS zuerst meine Wunschstimme, trainiere anschließend mit RVC ein Stimmmodell und erziele schließlich per Voice Conversion eine deutlich besser steuerbare Betonung und Rhythmik – genau so einen Workflow probiere ich gerade aus.

Und für Leute, die nur gelegentlich GPU-Leistung brauchen, ist es natürlich viel bequemer, einfach die im Abo enthaltene Rechenleistung zu nutzen, statt extra einen Server zu mieten oder die eigene Grafikkarte aufzurüsten.

### Die KI für dich Colab steuern lassen

Klar, jedes Mal selbst die Webseite zu öffnen, Code zu schreiben, die Umgebung einzurichten und dann die Ergebnisse herunterzuladen, ist auf Dauer schon ziemlich lästig.

Wenn es schon eine [Colab CLI](https://github.com/googlecolab/google-colab-cli) gibt, warum dann nicht meinen lokalen Agenten die Maschine anfordern lassen? Die offizielle CLI unterstützt Linux und macOS. Unter Windows nutze ich WSL.

Nach der Installation zeigt `colab usage` dein Guthaben und den stündlichen Verbrauch. Erst wenn du etwas ausführen willst, forderst du eine Maschine an:

```bash
colab new -s demo --gpu T4
colab status -s demo
```

Du fragst hier eine T4 an. Ob du sie bekommst, hängt von der Verfügbarkeit ab. Erst die Ergebnisse herunterladen, dann die Maschine mit `colab stop -s demo` freigeben.

Ein Tipp aus den Kommentaren war der [Colab-MCP-Server der Community](https://github.com/amgallego8/Colab-MCP). Wer im Notebook mit der KI Zelle für Zelle durchgehen will, kann die [offizielle Variante](https://github.com/googlecolab/colab-mcp) probieren. Ich will lokal ein Skript schreiben, es dort ausführen lassen und die Dateien zurückholen. Die Community-Version nutzt direkt die CLI von oben. Passt perfekt.

Für die Animation wollte ich die Hand mit dem Stift freistellen, damit sie die nachträglich eingezeichnete Linie verdeckt. MCP war verbunden, Guthaben geprüft. Dann habe ich eine andere Aufnahme genommen und das Ganze war überflüssig.

Der große KI-Auftrag bei Colab war diesmal also: nachsehen, wie viel Rechenleistung ich noch habe. Keine einzige GPU gestartet.

Danach sah ich, dass [jemand in den Kommentaren](https://linux.do/t/topic/3396942/73) bereits eine A100 ergattert hatte und Qwen darauf laufen ließ.

Natürlich ist Colab am Ende kein VPS. Erwarte also nicht, damit dauerhaft Webseiten, Proxys oder irgendwelche Dienste zu hosten, die rund um die Uhr online sein müssen. Die Laufzeitumgebung hat eine begrenzte Lebensdauer – denke also daran, wichtige Daten rechtzeitig zu sichern.

### Kaggle

Das hier wird noch interessanter, denn selbst wenn du kein Google AI Pro gekauft hast, kannst du die kostenlose Rechenleistung von Kaggle nutzen.

Diese Optionen habe ich bei Kaggle früher häufig gesehen. Was gerade zur Auswahl steht, siehst du in deinem Notebook unter „Accelerator“.

|Hardware|Spezifikation|
|---|---|
|NVIDIA Tesla T4 × 2|16 GB VRAM pro Karte|
|NVIDIA Tesla P100|16 GB VRAM|
|TPU v3-8|TPU-Beschleuniger|

Das kostenlose GPU-Kontingent liegt normalerweise bei 30 Stunden pro Woche, und für TPUs gibt es noch ein eigenes kostenloses Kontingent, wobei das jeweils je nach Auslastung angepasst wird.

Das heißt: Selbst wenn du keinen einzigen Cent ausgibst, kannst du im Monat auf rund 120 Stunden GPU-Rechenleistung kommen.

Allerdings entsprechen die insgesamt 32 GB VRAM der beiden T4-Karten nicht einer einzelnen Grafikkarte mit 32 GB VRAM – das Programm selbst muss Multi-GPU-Betrieb unterstützen.

Darüber hinaus gibt es bei Kaggle noch eine ganz nette Verknüpfungsaktion:

|Abo|Zusätzliche GPU-Stunden pro Woche|
|---|---|
|Colab Pro|15 Stunden|
|Colab Pro+|30 Stunden|

Im Kaggle Notebook lässt sich über File → Link to Colab das eigene Colab-Abo verknüpfen, und die zusätzlich geschenkten Stunden verbrauchen nicht mal Colab-CU.

Jemand schrieb, Kaggle würde bei der Anmeldung mit Google AI Pro das wöchentliche GPU-Kontingent von 30 auf 45 Stunden erhöhen.

Die zusätzlichen 15 Stunden passen. Aber [Kaggles Ankündigung](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) nennt ausdrücklich die separat abonnierten Tarife Colab Pro und Pro+. Ich habe nur Google AI Pro und mich extra mit dem Verwaltungskonto meiner Familiengruppe angemeldet: Bei mir kamen die 15 Stunden nicht dazu. Hier mein Kontingent:
![[Pasted image 20261219165753.png]]
Wer kein Geld ausgeben möchte, kann also ruhig erst mal mit Kaggle herumspielen und erst dann über die kostenpflichtige Colab-Leistung nachdenken, wenn es wirklich nicht mehr reicht.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Wenn man sagt, dass das Gemini in der Web-Oberfläche eigentlich ziemlich begriffsstutzig ist, dann steckt das wirklich schlaue Gemini tatsächlich hier: in AI Studio. Ganz ehrlich, hier zu chatten ist erst richtig angenehm.

Außerdem kannst du hier alle möglichen Modellparameter anpassen, den System Prompt setzen, strukturierte Ausgaben testen, multimodale Eingaben ausprobieren und deine eigenen KI-Anwendungen bauen.

Zusätzlich bekommst du hier einen Gemini API Key, um Gemini in deine eigenen Programme einzubinden. Im kostenlosen Tarif ist das Kontingent des Keys allerdings winzig; sobald man die kostenpflichtige Abrechnung aktiviert, sieht es mit den verfügbaren Limits deutlich besser aus.

[Die höheren Tageslimits für Modelle im Playground von AI Studio mit Pro](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) betreffen vor allem die kostenlose Nutzung. Verknüpfst du einen API-Schlüssel mit dem Chat oder verwendest ihn in deinem Programm, gelten Kontingent und Abrechnung des zugehörigen Projekts.

### Funktioniert es in Hongkong?

Ich hatte hier zuvor die [Regionenliste für AI Studio und die Gemini API](https://ai.google.dev/gemini-api/docs/available-regions) verlinkt und geschrieben, dass Hongkong dort fehlt.

Dann berichtete [jemand in Kommentar 59](https://linux.do/t/topic/3396942/59), mit einem Hongkonger Konto AI Studio und API genutzt und 100 Hongkong-Dollar vorausbezahlt zu haben. Das Konto war allerdings relativ früh eröffnet worden.

Und dann fiel mir ein: Ich hatte doch selbst mit einem Hongkonger Zweitkonto GCP-Guthaben erhalten!

Dass man mit einem Hongkonger Konto GCP-Guthaben bekommen kann, kann ich also selbst bestätigen.

Allerdings konnte ich damit damals keine Gemini-4-Modelle ausführen, nur 3.8 Flash. Das scheint eine regionale Einschränkung zu sein.

Mein Versuch war vor Googles AGY-Freischaltung in Hongkong; vielleicht ist es inzwischen anders.

### Kann ich mit den 10 Dollar im Monat Modelle nutzen?

Ja. Ich hatte selbst in den Kommentaren geschrieben, das gehe mit dem Guthaben nicht. Die Antwort kam prompt: Kommt drauf an, welches Guthaben!

- Bei Rechnungskonten, die nach dem 2. März 2026 eröffnet wurden, deckt das [Google-Cloud-Testguthaben über 300 Dollar](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) keine Kosten für Gemini API oder AI Studio.
- Die **monatlichen 10 Dollar aus dem Google Developer Program** mit Google AI Pro lassen sich für berechtigte Aufrufe der Gemini API und weitere geeignete Google-Cloud-Dienste verwenden.

Wähle auf der [Seite für Entwicklervorteile](https://me.developers.google.com/benefits) ein Cloud-Rechnungskonto aus. Hast du den Vorteil am 15. aktiviert, schau am 15. des Folgemonats nach. Du musst nicht am Ersten morgens aus dem Bett springen, um zu sehen, ob Google schon gezahlt hat.

Laut [FAQ](https://developers.google.com/profile/help/benefits) gilt jede Gutschrift ein Jahr ab Ausstellung. Mit `Always use this billing account` landen künftige Gutschriften automatisch auf diesem Konto. Sonst musst du sie jeden Monat selbst abrufen. Bereits zugeordnetes Guthaben lässt sich nicht verschieben.

### Wieso soll ich bei einem Geschenk erst mal zahlen?

Bei meinem japanischen Konto standen 800 oder 5.000 Yen zur Auswahl. Andere sahen 5 oder 50 Dollar.

**Prepay: Vorauszahlung**

Deine Einzahlung ist das [Prepaid-Guthaben der Gemini API](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay). Solange es positiv ist, werden berechtigte Nutzungen zuerst mit Aktionsguthaben verrechnet. Bei null helfen auch die vorhandenen 10 Dollar Guthaben nicht.

Einzahlungen sind normalerweise nicht erstattbar; beim Schließen eines Prepaid-Kontos verfällt der Rest. Eine Ausnahme ist der Wechsel von Prepay zu Postpay, wenn du die Voraussetzungen erfüllst: Dann geht das restliche Prepaid-Guthaben an die ursprüngliche Zahlungsmethode zurück.

**Postpay: nachträgliche Abrechnung**

Manche Konten verlangen zur Aktivierung eine Prüfzahlung. Der Betrag hängt von Region, Währung, Zahlungsmethode und Risikoprüfung ab. Er kann mit späteren Rechnungen verrechnet werden; nicht genutztes Geld kann auf Antrag oder beim Schließen des Rechnungskontos erstattet werden. Ich habe das einmal gemacht, als es noch 10 Dollar waren.

Lass die Zahlung aber nicht gleich nach der Aktivierung erstatten. [Google erklärt](https://docs.cloud.google.com/billing/docs/how-to/payment-methods), dass das Konto danach die Aktivierungsbedingungen möglicherweise nicht mehr erfüllt, wenn die tatsächlichen Zahlungen die Prüfvorgabe noch nicht erreichen. Es kann dann eingeschränkt oder geschlossen werden.

### Lassen sich Karten aus Festlandchina verknüpfen?

Ja. Ich habe sowohl für den Black-Friday-Kauf als auch für die Vorauszahlung eine 2233-Mastercard der Bank of China verwendet. [Ein anderer Leser](https://linux.do/t/topic/3396942/45) nutzte eine Mastercard der China Merchants Bank und brauchte mehrere Versuche.

Ich hatte zuvor gesagt, jede Visa oder Mastercard gehe. Das war zu pauschal: Dass meine Karte funktioniert, garantiert es nicht für deine. Probiere erst deine vorhandene Karte; für die 10 Dollar musst du nicht extra nach Hongkong reisen (lacht).

Falls du ohnehin hinfährst, findest du hier [[first-hong-kong|meinen Bericht über die Kartenbeantragung in Hongkong]].

### Und kann ich AGY damit am Leben halten?

Ja. Schau zuerst, zu welchem Projekt dein Schlüssel gehört und ob das Projekt mit dem Rechnungskonto verknüpft ist, auf dem die Gutschrift liegt.

[AGY unterstützt für lokale Gespräche deinen eigenen Gemini-API-Schlüssel](https://antigravity.google/docs/plans). Abgerechnet wird zu den [Preisen der Gemini API](https://ai.google.dev/gemini-api/docs/pricing). Ist das Guthaben weg, zahlst du womöglich selbst. Die 10 Dollar sind kein zusätzlicher Lebensbalken für AGY jeden Monat.

Ich würde erst einen kurzen Satz schicken und warten, bis auf der Rechnung Verbrauch und Verrechnung zu sehen sind. Dann darf der Agent loslegen. Eine [Budgetwarnung](https://docs.cloud.google.com/billing/docs/how-to/budgets) allein meldet sich bei 10 Dollar, stoppt aber nichts.

Ein weiterer Lesertipp: Google Cloud kann über [gcloud](https://cloud.google.com/sdk/docs/overview) oder eine API Maschinen starten. Die laufen auf der Rechnung des Cloud-Projekts, getrennt von den 200 CU bei Colab. Selbst mit [GPU-Kontingent](https://docs.cloud.google.com/compute/resource-usage) muss im Rechenzentrum eine Karte frei sein.

### Gibt es auch einen VPS?

Die Frage in [Kommentar 56](https://linux.do/t/topic/3396942/56) hat mich daran erinnert: Ich habe erklärt, wie ich meinen Server auf Googles Speicher sichere, und dabei Googles eigenen kleinen Server vergessen.

Wie Kaggle ist auch das ohne Pro nutzbar: Es gehört zum [kostenlosen Google-Cloud-Kontingent](https://cloud.google.com/free/docs/free-cloud-features) und erfordert ein nutzbares Rechnungskonto.

Wähle in Compute Engine eine normale `e2-micro` in Oregon `us-west1`, Iowa `us-central1` oder South Carolina `us-east1`. Die kostenlosen Stunden dieser drei Regionen zusammen reichen, um eine Maschine einen ganzen Monat laufen zu lassen.

Zusammen! Starte also nicht in jeder Region eine eigene Maschine (lacht).

Dazu kommen monatlich 30 GB-Monate Standard-Persistent-Disk, ungefähr eine 30-GB-Standardplatte für einen Monat. Achte auf den Plattentyp. Für ausgehenden Verkehr aus Nordamerika ist nur 1 GB pro Monat kostenlos; Verkehr nach China und Australien ist ausgeschlossen.

Warum bekommst du trotzdem eine Rechnung über mehr als drei Dollar, obwohl du nur eine Maschine einen Monat lang ungenutzt laufen lässt?

Vielleicht hast du ihr eine [öffentliche IPv4-Adresse](https://cloud.google.com/vpc/network-pricing) gegeben. Die Adresse einer normalen VM kostet 0,005 Dollar pro Stunde, eine Stunde pro Konto und Monat ist gratis. Über 30 Tage macht allein die IP ungefähr 3,60 Dollar aus.

Für ein kleines Projekt kann sich das lohnen. Wer Modelle ausführen will, schaut besser oben bei Colab: Eine GPU ist hier nicht dabei.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Erst das Bild hinbekommen, dann fürs Animieren bezahlen

Meine Methode: AGY beschreibt genau, was im Bild zu sehen ist und was die Figur macht. Mit diesem Prompt generiere ich dann bei Gemini im Browser oder bei Flow das Bild.

Eine Antwort lautete, Bilder in Flow seien kostenlos. Jemand anders war beim Ausprobieren aber eindeutig an ein Tageslimit gestoßen.

Ich hab’s nachgeschaut. Beides stimmt.

[Bilder zu generieren und hochzuskalieren kostet in Flow derzeit null Credits](https://support.google.com/flow/answer/16729550?hl=en), die Anzahl ist aber je Modell begrenzt. Mit Pro schafft Nano Banana 3 täglich bis zu 150 native 1K- oder 75 native 2K-Bilder. Die 24 Stunden laufen ab der ersten Generierung mit diesem Modell oder dem gemeinsamen Kontingent. Du musst nicht auf Mitternacht warten.

Für Videos gibt’s eigene [Flow-Credits](https://support.google.com/flow/answer/16526234?hl=en): täglich 50 und bei Pro monatlich 1.000 extra. Acht Sekunden Animation in 720p mit Veo 3.1 Lite haben mich 10 Credits gekostet.

Würde man das 30 Tage lang voll ausschöpfen, käme man auf 250 Clips. Das sind 33 Minuten und 20 Sekunden!

Für die nächste animierte Blogfolge habe ich 6.3 Astra beim Schreiben der Prompts helfen lassen.

Bei dieser Runde für den ganzen Film fiel mein Guthaben von 1.040 auf 850. Ein Clip wurde nicht heruntergeladen, und einige der 18 übrigen habe ich am Ende ebenfalls nicht verwendet.

Die 33 Minuten und 20 Sekunden sind also nur Theorie: Beim Schnitt muss ich aus jedem kurzen Clip noch die brauchbaren Sekunden auswählen (traurig).

### Kann die KI gleich eine ganze Reihe von Clips generieren?

Von derselben Person kam neben Colab MCP noch der Tipp [gflow-cli](https://github.com/ffroliva/gflow-cli). Mit CLI und MCP-Server lassen sich die einzelnen Szenen eines Projekts in eine Warteschlange stellen, nacheinander abschicken und anschließend herunterladen.

Anders als Googles Colab CLI ist das ein Community-Projekt. Den Kontostand konnte ich abrufen. Beim Abschicken eines Videos kam eine Warnung wegen ungewöhnlicher Aktivitäten, da habe ich aufgehört. Die Figuren habe ich danach auf der Flow-Website animiert.

Mit einer Version, die Flow Music unterstützt, hat das [Komponieren per Kommandozeile](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate) dagegen geklappt. Wer den Link hat, kann die so erzeugte Musik anhören.

### Flow Music

Google AI Pro enthält [Flow Music Plus](https://www.flowmusic.app/pricing) mit monatlich 10.000 Musik-Credits, getrennt vom Videoguthaben.

Beim ersten Testclip wollte ich ein Stück für die Nacht am Rechner, eins fürs Rätsel im Spiel und noch eins für den Geistesblitz. Je zwei Fassungen, sechs Stücke, 30 Credits.

Einzeln klangen sie ganz gut. Im fertigen Clip habe ich in den paar Sekunden nur noch gehört, wie ständig die Musik wechselte.

Und obwohl im Prompt ausdrücklich `no vocals, no lyrics` stand, fing ein Stück an zu singen. Hallo? Ich hab ja noch nicht mal meinen eigenen Text eingesprochen!

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

Dieses Tool dürfte für Studierende auf Dauer vielleicht sogar nützlicher sein als vieles, was ich weiter oben genannt habe (hust).

Kurz gesagt kannst du dort deine gesamten Vorlesungsfolien, PDFs, Webseiten und sonstigen Unterlagen hineinwerfen und auf dieser Basis Fragen stellen, Mindmaps erstellen, Audio-Übersichten generieren lassen und Ähnliches.

Mit Pro werden außerdem mehr Notebooks und mehr Quellen pro Notebook unterstützt.

Der Leser, der sich zuvor mit den 10 Dollar herumgeschlagen hatte, [meldete sich noch einmal](https://linux.do/t/topic/3396942/50): Gemini wusste, dass er gerade Englisch lernt, und empfahl ihm dieses Werkzeug. Er erzeugte aus Lernmaterial eine englische Audioübersicht und fand das Ergebnis ziemlich gut.

Ich selbst habe es bisher noch nicht groß genutzt, aber demnächst steht sowieso die Prüfungsvorbereitung fürs Semesterende an – vielleicht probiere ich es mal mit meinen eigenen Kursunterlagen aus und ergänze später meine Praxiserfahrungen.

## Google One && 5 TB Cloud-Speicher

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Vergiss zum Schluss nicht: Google AI Pro ist gleichzeitig auch ein Google One-Abo.

Beim 5-TB-Tarif teilen sich Google Drive, Google Fotos und Gmail den Speicher. Die [Übersicht zu Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en) nennt mittlerweile 5 und 10 TB. Schau nach, was du gebucht hast.

Statt nur Fotos und Dateien dort abzulegen, bieten diese 5 TB gerade für Leute mit eigenen Servern und diversen Entwicklungsprojekten noch ein paar ziemlich interessante Einsatzmöglichkeiten.

### Backups für den eigenen Server

Zum Beispiel kann man mit Restic und Rclone automatische Backups der Daten auf dem eigenen VPS einrichten.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic kümmert sich um Verschlüsselung, inkrementelle Backups und Datendeduplizierung, während Rclone die Verbindung zu Google Drive herstellt.

So kannst du Datenbanken, Konfigurationsdateien, Projektdaten und Ähnliches von deinem Server regelmäßig nach Google Drive sichern.

Wichtige Daten solltest du natürlich trotzdem zusätzlich lokal oder an einem anderen Ort aufbewahren – falls eines Tages mit dem Google-Konto irgendetwas schiefgeht und deine Daten gleich mit verschwinden, wäre das alles andere als lustig.

Und wenn das Abo irgendwann ausläuft und nicht verlängert wird, bleibt dir der überschüssige Speicherplatz natürlich auch nicht dauerhaft kostenlos erhalten.

### Colab + Google Drive

Diese beiden lassen sich ebenfalls super kombinieren.

Wenn du zum Beispiel stapelweise Videos, Audiodateien oder größere Datensätze verarbeiten musst, kannst du das Material direkt in Google Drive ablegen, über Colab einlesen und verarbeiten und die fertigen Ergebnisse wieder zurück in die Cloud speichern.

So musst du das Material nicht jedes Mal aufs Neue von deinem eigenen PC hochladen, sobald du eine neue Colab-Instanz startest.

Auch Modelldateien für die Sprachsynthese, Trainingsdaten oder fertig trainierte Stimmmodelle lassen sich dort gut unterbringen.

Man könnte sogar Projektdateien dort ablegen und sie dann über AI Studio importieren, um sich beim Entwickeln vom ungedrosselten Gemini helfen zu lassen – allerdings habe ich das selbst noch nicht ausprobiert (haha).

### Weitere Vorteile

Google Home Premium und Google Health Premium hängen von deiner Region und deinen Geräten ab. Die erwähnte [kostenlose US-Nummer bei Google Voice](https://support.google.com/voice/answer/9249103?hl=en) gibt’s auch ohne Pro.

[Vergleich der Google AI-Abo-Vorteile](https://gemini.google/subscriptions/)

## Familiengruppe

Bis zu fünf weitere berechtigte Familienmitglieder im selben Land oder derselben Region können mitmachen. Das Abo zu sechst zu nutzen heißt aber noch lange nicht, dass alle sechs das volle Kontingent bekommen.

- Ihr teilt euch den Google-One-Speicher. Deine Dateien werden für die Familie nicht automatisch sichtbar.
- Die [Hilfe zur Familienfreigabe](https://support.google.com/googleone/answer/9004015?hl=en) nennt Flow und Antigravity ausdrücklich. Manche Limits gelten für die ganze Familie. Also bitte die 1.000 Credits nicht mit sechs multiplizieren.
- [Die Colab-Einheiten](https://support.google.com/googleone/answer/14534406?hl=en) bekommt die Familienverwaltung. Auch die kostenpflichtigen Vorteile des Google Developer Program sind nicht teilbar. Die anderen fünf erhalten nicht jeweils 10 Dollar.

<a id="我买的这些东西到底用得上几个"></a>

# Welche meiner gekauften Vorteile kann ich wirklich nutzen?

Endlich kann ich erzählen, was [der Leser aus Kommentar 41](https://linux.do/t/topic/3396942/41) gemacht hat.

Er gab meinen Artikel direkt an Antigravity und ließ Gemini anhand seines Arbeitsbereichs und früherer Gespräche untersuchen, welche Vorteile seinen aktuellen Projekten konkret helfen.

Danach aktivierte er das erwähnte 10-Dollar-Guthaben und entdeckte nebenbei die Audioübersichten von Notebook fürs Englischlernen.

Das Interessante daran: Wenn du mich jetzt fragst, wofür du Google AI Pro einsetzen sollst,

empfehle ich dir vielleicht noch GPU-Training für ein Stimmmodell, während Gemini schon weiß, dass du Englisch lernst.

Also habe ich nach dieser Idee einen Prompt geschrieben. Gib ihn der KI, mit der du am meisten redest; es muss nicht unbedingt Gemini sein, das Google-Produkte empfiehlt (lacht).

<details>
<summary><strong>Klicke hier und finde heraus, was du mit Google AI Pro anfangen kannst</strong></summary>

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

# Zum Schluss

Während ich diesen Artikel geschrieben habe, ist mir ehrlich gesagt selbst aufgefallen, wie viele Vorteile ich seit dem Kauf noch nie benutzt habe (hust).

Man muss sich aber auch nicht krampfhaft Arbeit suchen, nur um jedes einzelne Kontingent bis auf den letzten Tropfen aufzubrauchen.

Schließlich sollen diese Tools den Aufwand beim Lernen, Entwickeln und kreativen Arbeiten senken – und uns nicht jeden Tag eine neue Pflichtaufgabe bescheren, irgendwelche Kontingente leer zu machen.

Zu wissen, welche Ressourcen man zur Hand hat, und sich genau dann daran zu erinnern und sie zu nutzen, wenn man sie wirklich braucht – das reicht meiner Meinung nach schon völlig aus.
