---
title: "Offizieller Guide für Bildungs-E-Mails an chinesischen Hochschulen: GitHub Student Pack, JetBrains, Azure & Alibaba Cloud"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "Eine Übersicht der offiziellen Vorteile, die man 2026 noch mit einer chinesischen edu.cn-E-Mail und dem GitHub Student Developer Pack abgreifen kann (Überprüfung im Dezember 2026): Unterschieden wird zwischen direkten E-Mail-Bewerbungen und exklusiven GitHub Student Pack-Vorteilen. Dazu gibt es Infos zum swot-Domain-Check, den Änderungen bei Zed/Cursor/Copilot, den Apple-Bildungsrabatten und dem Unterschied zwischen Unity und der Tuanjie-Engine."
image: ""
tags:
  - Praxis-Guide
  - Offizielle Studentenvorteile
  - Uni-Mail
  - GitHub
  - Cloud-Dienste
category: Anleitungen & Tutorials
draft: false
alias: ""
lang: de
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

Es ist eigentlich ziemlich ernüchternd: Viele Studenten machen ihren Abschluss, ohne überhaupt zu wissen, dass sie die ganze Zeit eine kostenlose Bildungs-E-Mail-Adresse besessen haben.

Im Alltag in China läuft ohnehin fast alles über Handynummern und SMS-Codes. Wer sich nicht viel mit Computern beschäftigt, weiß oft nicht einmal, ob er überhaupt eine normale E-Mail-Adresse hat (dabei hat jeder, der QQ nutzt, automatisch eine `QQ号@qq.com` parat – schaut euch dazu gerne meinen einführenden Artikel [[email-guide|E-Mail-Wissen]] an). Da schaut erst recht niemand im Info-Portal der Uni vorbei.

Dabei richten die allermeisten Hochschulen ihren Studierenden auf der offiziellen Website oder im „Smart Campus“-Portal eine `@xxx.edu.cn`-Adresse ein. Die is nicht nur für Uni-Benachrichtigungen gut, sondern eignet sich auch hervorragend, um eine ganze Reihe von ausländischen Entwickler- und wissenschaftlichen Tools kostenlos freizuschalten.

Meine bewährte, unkomplizierte Reihenfolge sieht so aus: Zuerst reaktiviert man die Uni-E-Mail, prüft, ob die Domain „sauber“ ist, und holt sich dann die beiden wichtigsten Dinge – das GitHub Student Pack und JetBrains. Wenn man später einen Server, Cloud-Speicher oder Apple-Geräte braucht, kann man einfach gezielt hier nachschlagen.

Wer eine noch vollständigere Liste sucht, kann sich die von anderen gepflegte [Übersicht der Bildungs-E-Mail-Vorteile](https://nav.edumails.cn) ansehen. Dieser Artikel hier ist eine Mischung aus zwei Dingen: Zum einen meinen eigenen Erfahrungen und Aufzeichnungen aus der Vergangenheit, zum anderen dem aktuellen Status, den ich kürzlich anhand der offiziellen Seiten überprüft habe.

Die erste Fassung entstand am 27. Juni 2026, und dieses Update stammt vom **25. Dezember 2026**. Die Angebote für Studenten ändern sich rasend schnell. Dieser Artikel garantiert also nur den Stand an dem Tag, an dem ich ihn überprüft habe. Wenn ihr euch anmeldet, gelten die Konditionen auf den jeweiligen offiziellen Websites und Bezahlseiten an diesem Tag.

Der unten aufgeführte GLaDOS-Eintrag ist lediglich eine ältere Aufzeichnung; ich kann nicht garantieren, dass es diesen Tarif noch gibt. Was die in letzter Zeit eingestellten oder zusammengestrichenen Angebote wie Zed, Cursor und Copilot Student Pro betrifft, habe ich diese ebenfalls direkt unten vermerkt.

Dieser Beitrag dient als Hauptportal. Die detaillierten Schritte für die einzelnen Tools habe ich in separate Artikel ausgelagert:

- **KI-Guthaben & Konfigurationsmanagement**: [[anyrouter-sharedchat-cc-switch-student-guide|Wie Studierende offizielle KI-Guthaben, AnyRouter, SharedChat und cc-switch zur Verwaltung ihrer Entwicklungsumgebungen nutzen]]
- **Azure Japan-Server**: [[azure-students-100-credit-guide|100 USD abgreifen und einen japanischen VPS über das Webportal oder via PowerShell aufsetzen]]
- **Alibaba Cloud 300 RMB Studentengutschein**: [[aliyun-student-300-voucher-guide|Was man mit dem 300-RMB-Studentengutschein von Alibaba Cloud kaufen kann: Ein Leitfaden, um ihn nicht zu verschwenden]]
- **Kostenloses Cloudflare-Gesamtpaket**: [[cloudflare-free-tier-developer-guide|Was der kostenlose Cloudflare-Tarif für Entwickler tun kann: Das Rundum-sorglos-Paket des barmherzigen Cyber-Samariters]]
- **Kostenlose Domains & Student Pack-Domains**: [[free-domain-and-web-community|Einen kostenlosen Domainnamen für den frisch erstellten Blog einrichten und sich in Webmaster-Foren blicken lassen]]

## Vor dem Start: E-Mail wiederherstellen und Uni-Domain auf „Verschmutzung“ prüfen

Der Zugriff auf die E-Mail-Adresse ist meist kinderleicht: Einfach im Info-Portal oder dem „Smart Campus“-System der Uni nach „Studenten-E-Mail“ suchen und sich mit der Matrikelnummer anmelden. Am besten lädt man sich direkt auch den Studiennachweis (Chinesisch/Englisch) von CHSI (Xuexinwang) herunter und speichert ihn auf dem PC. Ausländische Plattformen sind mittlerweile extrem misstrauisch geworden; oft reicht eine Bestätigungs-E-Mail nicht mehr aus und man wird direkt abgelehnt, wenn man keine zusätzlichen Nachweise hochlädt.

Bevor ihr euch jetzt aber wild überall registriert, solltet ihr zuerst auf GitHub im Repository [JetBrains/swot](https://github.com/JetBrains/swot) nachschauen. Sucht dort, ob das E-Mail-Suffix eurer Hochschule im [Verzeichnis für chinesische Hochschulen (lib/domains/cn/edu)](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu) gelistet ist. Werft außerdem einen Blick in die [Blacklist wegen Missbrauchs (abused.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) und die [Deaktivierungsliste (stoplist.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt). Unzählige ausländische Bildungsrabatte nutzen dieses Repository direkt als Whitelist für berechtigte Bildungseinrichtungen.

Sollte eure Uni-Domain in der Vergangenheit von früheren Jahrgängen oder Account-Verkäufern zu stark strapaziert worden und auf der Blacklist gelandet sein, könnt ihr bei einer automatischen E-Mail-Verifizierung viele Vorteile nicht mehr nutzen. Das ist dann natürlich echt bitter (sad face).

Aber selbst auf der Blacklist gibt es Auswege. JetBrains und GitHub Education bieten manuelle Prüfungsverfahren an. Dort lädt man einfach den CHSI-Bericht und ein scharfes Foto des Studierendenausweises hoch – nach ein paar Tagen Wartezeit bekommt man die Freigabe in der Regel trotzdem. Wer vermutet, dass die eigene Uni fälschlicherweise geblockt wurde, kann im `swot`-Repository einen PR einreichen oder dem Support eine E-Mail schreiben.

## Ende 2026 haben sich diese Rabatte geändert – fallt nicht auf veraltete Guides rein

Noch eine kleine Warnung: Viele ein bis zwei Jahre alte Anleitungen im Netz sind mittlerweile völlig veraltet. Ich habe das Ende 2026 selbst noch einmal überprüft und einige frühere Vergünstigungen wurden bereits komplett eingestellt oder stark eingeschränkt. Das Studentenprogramm von Zed zum Beispiel konnte ich anfangs ein Jahr lang kostenlos nutzen – inklusive 10 USD monatlichem Agent-Guthaben und unbegrenzter Code-Vervollständigung. Nachdem die Plattform jedoch von Fake-Studenten überrannt wurde, hat das Team neue Bewerbungen kurzerhand ausgesetzt (Details unter [zed.dev/education](https://zed.dev/education)). Zum Glück ist der Editor selbst Open Source und kostenlos, sodass man ihn mit eigenen API-Keys oder lokalen Agents problemlos weiternutzen kann.

Cursor ereilte das gleiche Schicksal: Die Aktion, bei der man über SheerID ein Jahr lang kostenlos Pro abstauben konnte, endete Ende Juni 2026. Jetzt kann man höchstens noch auf spezielle Campus-Aktionscodes hoffen. Auch „Copilot Student Pro“ gehört der Vergangenheit an und heißt nun schlicht „GitHub Copilot Student“. Die Code-Vervollständigung funktioniert zwar weiterhin einwandfrei, aber man kann die Chat-Modelle nicht mehr wie früher beliebig auf die High-End-Varianten umstellen – stattdessen gibt es eine automatische Zuweisung mit begrenztem Guthaben. Canva Pro ist ebenfalls nicht mehr im Student Pack enthalten, und das Guthaben bei DigitalOcean wurde angepasst. Schaut also am besten immer direkt am Tag der Anmeldung auf die aktuellen Bedingungen.

## Zuerst das GitHub Student Pack und JetBrains sichern

Das [GitHub Student Developer Pack](https://education.github.com/pack) steht nach wie vor ganz oben auf der Liste.

Es beinhaltet nicht nur GitHub Pro, sondern ist vor allem der Schlüssel zu einer Vielzahl fantastischer Partnervorteile, die man sonst gar nicht erst beantragen kann. Da die Prüfungen für `.edu.cn` in China in letzter Zeit deutlich strenger geworden sind, empfiehlt es sich, den englischsprachigen CHSI-Studiennachweis, den echten Namen und die Standortdaten präzise abzugleichen, um Verzögerungen zu vermeiden.

Die [JetBrains Studentenlizenz](https://www.jetbrains.com/community/education/#students) für die gesamte Produktpalette (darunter IntelliJ IDEA, PyCharm, WebStorm, CLion, Rider, GoLand) ist für die gesamte Dauer des Studiums absolut kostenlos. Wenn eure Uni-E-Mail-Domain nicht bei `swot` gesperrt ist, dauert die Freischaltung nur wenige Minuten. Falls die Domain doch blockiert sein sollte, klickt einfach auf die GitHub-Konto-Verknüpfung oder ladet euren CHSI-Nachweis unter „Official Document“ hoch, um die E-Mail-Sperre zu umgehen.

## Direkt per `.edu.cn` bewerben oder über das GitHub Student Pack? Ein feiner Unterschied

Die Studentenversionen von Azure und JetBrains machen es einem leicht: Beide lassen sich sowohl direkt mit der Uni-E-Mail-Adresse als auch über den Umweg des Student Packs freischalten.

Auch Notion Plus, Autodesk, Figma und Shapr3D lassen sich meist direkt über die jeweiligen offiziellen Websites mit der Uni-E-Mail und einem Studiennachweis beantragen. Im Microsoft Store China gibt es zudem pauschal 10 % Bildungsrabatt auf Surface-Geräte.

Bei Termius Pro hingegen geht ohne das GitHub Student Pack gar nichts – man muss sich zwingend über das verknüpfte GitHub-Konto anmelden, um die kostenlose Pro-Version freizuschalten.

Das Gleiche gilt für Heroku, MongoDB, Codespaces, Camber, die kostenlose `.me`-Domain im ersten Jahr bei Namecheap, 1Password sowie diverse Partner-Onlinekurse: Sie sind alle fest im GitHub Student Pack verankert. Die Freischaltung des GitHub-Pakets ist hier also der eleganteste Weg.

Hier ist eine praktische Übersichtstabelle zu den verschiedenen Wegen, damit ihr vor der Registrierung direkt wisst, welcher Pfad der richtige ist:

| Projekt | Direkte Bewerbung via `.edu.cn` | GitHub Student Pack | CHSI (Xuexinwang) / Campus-ID | Aktueller Status |
| :--- | :--- | :--- | :--- | :--- |
| Azure for Students (100 USD/Jahr) | Ja | Ja | — | Ab 18 Jahren, keine Kreditkarte nötig, beide Wege funktionieren |
| JetBrains-Gesamtpaket | Solange die Domain nicht auf der `swot`-Blacklist steht | Ja (Verknüpfung) | Manuelle Prüfung möglich | Am sichersten; zur Not CHSI-Nachweis hochladen |
| Notion Education (Plus-Tarif) | Ja | Ja | — | Upgrade des persönlichen Kontos auf Plus mit Bildungs-E-Mail, unbegrenzter Dateiupload |
| Autodesk Education Community (Maya/CAD/Fusion) | Ja | — | Mit CHSI-Studiennachweis | Jährlich verlängerbar, während des Studiums komplett kostenlos nutzbar |
| Figma Education / Shapr3D Education | Ja | — | Mit Studierendenausweis oder Studienbescheinigung | Figma prüft in letzter Zeit in China recht streng, Dokumente gut lesbar fotografieren |
| Microsoft Store China / Microsoft 365 | Abhängig von Uni-Rahmenverträgen | — | — | Dauerhaft 10 % Rabatt auf Surface & Co. im Microsoft Store China mit Bildungs-E-Mail |
| Termius Pro & Team | Nein | **Zwingend über Student Pack** | — | Großartiger plattformübergreifender SSH-Client, akzeptiert jedoch keine reine E-Mail-Verifizierung |
| Heroku / MongoDB / Codespaces / Camber | Nein | **Zwingend über Student Pack** | — | Alle direkt auf der Student Pack-Vorteilsseite verknüpft |
| Namecheap `.me` / Name.com / 1Password / Sentry / Partner-Kurse | Nein | **Zwingend über Student Pack** | — | Sind alles exklusive Partner-Angebote des Student Packs |
| Alibaba Cloud 300 RMB Studentengutschein | Über bestimmte Portale möglich | — | CHSI-Verifizierung via Alipay | Ob der Rabatt anwendbar ist, sieht man erst auf der Bezahlseite |
| OSCA Federation Cloud der Chinesischen Akademie der Wissenschaften (1 TB) | Ja | — | Unterstützt CARSI-Single-Sign-On | S3-kompatibel, lässt sich als Windows-Laufwerksbuchstabe einbinden |
| Apple Bildungsrabatt & Apple Music | — | — | UNiDAYS / Alipay CHSI-Verifizierung | Dauerhafte Apple-Bildungspreise, zusätzliche Geschenke während der Back-to-School-Aktion im Sommer |

## Cloud-Guthaben im Detail: Was ist Echtgeld-Budget und was ein monatliches Kontingent?

Die folgenden Punkte habe ich im Oktober 2026 auf den offiziellen Seiten überprüft. Für Azure und Alibaba Cloud bewerbt ihr euch direkt auf deren Plattformen; Heroku, MongoDB, Codespaces und Camber sind alle im GitHub Student Pack integriert.

| Projekt | Portal / Zugang | Inhalt | Gültigkeit & Verlängerung | Wichtige Hinweise vorab |
| :--- | :--- | :--- | :--- | :--- |
| Azure for Students | Uni-E-Mail oder Student Pack | 100 USD Azure-Serviceguthaben | 12 Monate, während des Studiums jährlich verlängerbar | Ab 18 Jahren, Vollzeitstudium; keine Kreditkarte erforderlich |
| [Alibaba Cloud „Yungong Kaiwu“](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | CHSI / Uni-E-Mail | Ein exklusiver 300-RMB-Studentengutschein | Ein Gutschein alle 12 Monate (gültig für 1 Jahr) während der Studienzeit | Gilt nur für bestimmte Produkte, Abzug erst im Warenkorb sichtbar |
| Heroku | Nur über GitHub Student Pack | 13 USD monatliches Plattformguthaben | 24 Monate; verfällt am Monatsende, wenn nicht genutzt | Erfordert eine gültige Kredit- oder Debitkarte; Überziehung wird direkt in Rechnung gestellt |
| MongoDB Atlas | Nur über GitHub Student Pack | 50 USD Atlas-Guthaben + Gutschein für Zertifizierungsprüfung | Gültig für 90 Tage nach Code-Generierung | Kreditkarte oder PayPal erforderlich; kein Barguthaben von 200 USD |
| GitHub Codespaces | Nur über GitHub Student Pack | Pro-Tarif: monatlich 180 Core-Stunden + 20 GB-Monat Speicher | Monatlicher Reset | Reicht für ca. 90 Stunden mit einer 2-Core-Instanz, Speicher wird separat berechnet |
| Camber Student | Nur über GitHub Student Pack | Monatlich 40 CPU-Stunden, 5 GPU-Stunden, 50 GB Speicher, 50 Agent-Nachrichten | Verfügbar während der Studienzeit, siehe Anzeige in der Konsole | Keine Garantie auf bestimmte GPU-Modelle |

All dies sind Dienstleistungsguthaben, die nicht ausgezahlt werden können. Um das Guthaben nach Ablauf zu verlängern, müsst ihr euch erneut manuell verifizieren – eine automatische Verlängerung gibt es nicht.

### Azure: 100 USD jährlich, stressfrei ohne Kreditkarte

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) ist meiner Meinung nach das Angebot, das man sich als Erstes sichern sollte: Es erfordert keine Kreditkarte und bietet 100 USD Guthaben für die meisten Azure-Dienste über einen Zeitraum von 12 Monaten.

Wenn überall von „100 USD pro Jahr“ die Rede ist, bedeutet das genauer gesagt: Ihr könnt das Guthaben während eures Studiums jedes Jahr aufs Neue manuell beantragen und verifizieren. Es wird euch nach Ablauf keineswegs automatisch gutgeschrieben.

Gemäß den [offiziellen Bedingungen](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/) müsst ihr mindestens 18 Jahre alt sein, an einer staatlich anerkannten Hochschule studieren und die Verifizierung über eure Uni-E-Mail oder das Student Pack abschließen. Achtet darauf, nicht versehentlich das Angebot „Azure for Students Starter“ auszuwählen – das ist ein anderes Paket ohne die 100 USD Guthaben.

Das Guthaben reicht völlig aus, um eine kleine API zu betreiben, Semesterprojekte umzusetzen oder erste Erfahrungen mit Cloud-Deployments zu sammeln. Es gibt allerdings Einschränkungen bei Regionen und Quoten – geht also nicht davon aus, dass ihr beliebige GPUs oder kostenpflichtige Modelle aus dem Marketplace starten könnt. Sobald das Guthaben aufgebraucht ist, wird das Abonnement automatisch pausiert, es sei denn, ihr stuft das Konto manuell auf ein kostenpflichtiges Pay-as-you-go-Modell hoch.

Die genauen Details zum Anmeldeprozess, Tipps zu kostenlosen Tarifen und eine Anleitung, wie man eine kleine Instanz in der Region Japan startet, habe ich im [[azure-students-100-credit-guide|Azure-Studentenserver-Tutorial]] zusammengefasst – inklusive Anleitungen für das Webportal und für PowerShell.

## Nützliche Tools aus dem GitHub Student Pack, die man direkt mitnehmen sollte

Die folgenden Vorteile sind alle an das [GitHub Student Developer Pack](https://education.github.com/pack) gekoppelt. Sobald eure Student-Pack-Verifizierung durch ist, könnt ihr sie auf der Partnerseite einzeln aktivieren:

### 1. Termius Pro und weitere praktische Werkzeuge

- **Termius Pro & Team**: Mein bevorzugter SSH-Client, um mich mit meinen Instanzen bei Alibaba Cloud oder Azure zu verbinden. Die Oberfläche ist super aufgeräumt, und Serverkonfigurationen sowie Schlüssel lassen sich Ende-zu-Ende-verschlüsselt über mehrere Geräte hinweg synchronisieren. Nochmals als Erinnerung: **Das lässt sich nicht direkt mit der `.edu.cn` auf der offiziellen Website beantragen, sondern setzt zwingend eine Anmeldung über das GitHub Student Pack voraus.**
- **GitHub Copilot Student**: Wie bereits erwähnt, gibt es die alte Pro-Version nicht mehr. Was bleibt, ist eine unbegrenzte Code-Vervollständigung sowie ein gewisses Kontingent für Chat-Interaktionen mit KI-Modellen – für Hausarbeiten und das Aufsetzen von Projekten immer noch extrem nützlich.
- **Kostenlose Domain im ersten Jahr bei Namecheap / Name.com**: Hier gibt es eine kostenlose `.me`-Domain oder eine Domain mit ausgewählten Suffixen inklusive SSL-Zertifikat für ein Jahr geschenkt. Ab dem zweiten Jahr fallen die regulären Verlängerungsgebühren an. Wer sich darum keine Gedanken machen möchte, kann auch auf kostenlose Subdomains ausweichen (dazu später mehr).
- **Sentry & 1Password**: Wer Webseiten oder Apps entwickelt und Fehlermeldungen im Live-Betrieb überwachen möchte, kann Sentry direkt mitnehmen. 1Password bietet zudem eine kostenlose Lizenz für ein bis zwei Jahre (inklusive Verwaltung von SSH-Schlüsseln). Achtet hierbei auf die Einstellungen zur automatischen Verlängerung nach Ablauf.
- **Interaktive Partner-Onlinekurse**: FrontendMasters (6 Monate Frontend-Kurse), Educative (6 Monate Zugriff auf über 70 praxisnahe Kurse), DataCamp (3 Monate Datenwissenschaft & Python) und Boot.dev (3 Monate Backend & DevOps). Aktiviert diese Kurse am besten erst dann, wenn ihr wirklich Zeit zum Lernen habt, damit sie nicht ungenutzt ablaufen.

### 2. Heroku: 13 USD im Monat – nicht 312 USD auf einen Schlag

Für den [Heroku-Studentenbereich samt FAQ](https://www.heroku.com/github-students) müsst ihr das Student Pack erfolgreich verifiziert haben und mindestens 18 Jahre alt sein.

Ihr erhaltet über einen Zeitraum von 24 Monaten ein monatliches Guthaben von 13 USD, was insgesamt bis zu 312 USD entspricht. Ungenutztes Guthaben verfällt am Monatsende und kann weder in den Folgemonat übertragen noch erneut beantragt werden. Da das Guthaben ab dem 1. des Monats berechnet wird, in dem die Freigabe erfolgt, lohnt sich die Anmeldung am Monatsanfang am meisten.

Das Guthaben deckt die Heroku-eigenen Tarife Eco/Basic Dynos, Postgres und Key-Value Store ab; Add-ons von Drittanbietern sind ausgeschlossen. Da eine gültige Kreditkarte hinterlegt werden muss, werden Überschreitungen tatsächlich in Rechnung gestellt. Perfekt für kleine Backend-Dienste, aber nichts, was man nach der Einrichtung einfach unüberlegt laufen lassen sollte.

### 3. MongoDB: 50 USD Datenbank-Guthaben, kein 200-USD-Cash-Guthaben

Der [MongoDB-Studentenzugang](https://www.mongodb.com/students) läuft ebenfalls über das GitHub Student Pack. Die 50 USD beziehen sich rein auf das Guthaben für MongoDB Atlas-Datenbanken und nicht auf Cloud-Server.

Auf der Seite ist zwar von einem Gesamtwert von 200 USD die Rede, dieser setzt sich jedoch aus den 50 USD Atlas-Guthaben und einem Gutschein für eine Zertifizierungsprüfung im Wert von 150 USD zusammen. Um die Prüfung abzulegen, müsst ihr zudem erst den entsprechenden Lernpfad abschließen – ein direktes Zertifikat gibt es also nicht. Für die Aktivierung is eine Kreditkarte oder ein PayPal-Konto erforderlich, und der Code muss innerhalb von 90 Tagen nach der Erstellung in eurer Organisation hinterlegt werden. Prüft für kleinere Projekte am besten erst, ob die kostenlose M0-Instanz ausreicht, bevor ihr voreilig auf kostenpflichtige Cluster umstellt.

### 4. Codespaces und Camber: Cloud-Umgebungen nach Verbrauch

Die Pro-Vorteile in den [Codespaces-Abrechnungsrichtlinien](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces), die monatlich 180 Core-Stunden sowie 20 GB-Monat Speicher beinhalten, werden mit dem Student Pack direkt freigeschaltet.

Bitte beachten: Core-Stunden entsprechen nicht den realen Betriebsstunden. Wenn eine Instanz mit 2 Cores 1 Stunde lang läuft, entspricht das 2 Core-Stunden (reicht also für ca. 90 Stunden). Eine 4-Core-Instanz läuft entsprechend 45 Stunden, eine 8-Core-Instanz 22,5 Stunden. Durch das Herunterfahren der Instanz stoppt der Rechenzeit-Verbrauch, ungenutzte Umgebungen belegen jedoch weiterhin Speicherplatz. Denkt also daran, euren Code nach getaner Arbeit per `git push` zu sichern und nicht mehr benötigte Umgebungen zu löschen. Wenn keine Kreditkarte hinterlegt ist, wird der Dienst bei Überschreitung des Limits einfach pausiert, sodass keine unerwarteten Kosten entstehen.

Die [Camber-Studentenvorteile](https://education.github.com/pack#cambercloud) sind primär auf Datenanalysen und KI-Experimente ausgelegt. Sie umfassen monatlich 40 CPU-Stunden, 5 GPU-Stunden, 50 GB Speicher und 50 Agent-Nachrichten. Die genauen GPU-Spezifikationen und Umrechnungsfaktoren entnehmt ihr bitte direkt der [Camber-Dokumentation](https://docs.cambercloud.com/) bzw. den Live-Angaben in der Konsole.

## Apple Bildungsrabatt und ein paar weitere erwähnenswerte Dinge

Im Hardware-Sektor bieten große Hersteller in China selten dauerhafte, feste Rabatte für Studierende an. Der Apple Store Bildung ist hier eine der wenigen rühmlichen Ausnahmen – Apple bietet diese Sonderkonditionen langfristig an.

Auf der offiziellen Apple-Website erfolgt die Verifizierung über UNiDAYS oder die CHSI-Anbindung in Alipay. Alternativ könnt ihr auch direkt mit eurem Studierendenausweis in einen Apple Store vor Ort gehen. Beim Kauf von Macs und iPads spart man das ganze Jahr über mehrere hundert bis über tausend RMB, und es gibt Rabatte auf AppleCare+. Wer im Zeitraum von Juli bis September während der Back-to-School-Aktion zuschlägt, erhält oft noch ein Paar AirPods oder einen Apple Pencil gratis dazu. Nebenbei bemerkt kostet die Studentenversion von Apple Music umgerechnet nur etwa 6 RMB im Monat und bietet denselben Musikkatalog wie die Standard-Mitgliedschaft – für Musikliebhaber ein echter No-Brainer.

Angebote wie CARSI, universitäre Software-Lizenzen und die Rabatte für Zugtickets über die 12306-App sind hierzulande ohnehin fast jedem bekannt, weshalb ich sie nur kurz erwähne. Um in den Semesterferien von zu Hause aus wissenschaftliche Arbeiten herunterzuladen, könnt ihr CARSI nutzen, ohne euch erst mühsam ins Uni-VPN einwählen zu müssen. Bevor ihr Office oder MATLAB kauft, solltet ihr prüfen, ob eure Hochschule kostenlose Lizenzen anbietet, und vergesst nicht, euren Studentenstatus für Zugtickets jährlich in der 12306-App über CHSI zu verifizieren.

## Aktiviert nicht alle Angebote auf einmal – baut lieber gezielt kleine Projekte auf

Lasst euch nicht von der Verlockung blenden, Gutscheine im Wert von hunderten Dollar alle am selben Tag einzulösen. Setzt euch lieber ein kleines Ziel und aktiviert genau das, was ihr gerade braucht:

- **Einen eigenen Blog oder ein Portfolio erstellen**: Hostet euer Projekt einfach gemäß dem [[astro-mizuki-blog-from-zero|Minimalistischen Blog-Tutorial]] auf Cloudflare Pages und verknüpft es mit einer [[free-domain-and-web-community|kostenlosen Domain]] (nebenbei bemerkt hat der früher beliebte Anbieter DNSHE kürzlich die Limits für neue kostenlose Konten verschärft und ein optionales, kostenpflichtiges lebenslanges Upgrade eingeführt; für komplett kostenlose Setups könnt ihr euch stattdessen die `dpdns.org` von DigitalPlat, is-a.dev oder ClouDNS ansehen – alle Details dazu habe ich im Artikel über kostenlose Domains aktualisiert).
- **Wenn der eigene PC zu schwach ist oder ihr flexibel programmieren wollt**: Startet einfach eine GitHub Codespaces-Instanz mit 2 Cores und fahrt sie nach getaner Arbeit wieder herunter.
- **Leichte Backend- und Datenbankdienste für Uni-Projekte**: Verwendet für die Datenbank zunächst den kostenlosen M0-Tarif von MongoDB Atlas oder euer 50-USD-Guthaben, und hostet das Backend auf Azure (wofür keine Kreditkarte nötig ist) oder im Rahmen des monatlichen 13-USD-Guthabens auf Heroku.
- **Nützliche Self-Hosting-Dienste rund um die Uhr betreiben**: Richtet euch mit dem [[aliyun-student-300-voucher-guide|Alibaba Cloud 300 RMB Studentengutschein]] oder dem [[azure-students-100-credit-guide|Azure-Studentenguthaben]] eine kleine VM ein. Inspirationen für passende Dienste findet ihr in der [[2c2g-server-service-index|Liste für kleine Serverdienste]].

## Netzwerk und Server

[GLaDOS](https://glados.space/register): [Bildungsportal](https://glados.one/console/education)

GLaDOS Education bietet:
1. Wenn Sie Schüler, Student oder Lehrkraft an einer Schule oder Hochschule (in China) sind, erhalten Sie den GLaDOS Education Plan für 360 Tage kostenlos.
2. Wenn Sie Student oder Lehrkraft an einer medizinischen Fakultät (in China) sind, erhalten Sie den GLaDOS Pro Plan für 360 Tage kostenlos.
3. Wenn Sie außerhalb von Festlandchina studieren, erhalten Sie den GLaDOS Education Plan für 14 Tage kostenlos (edu.kg wird ebenfalls unterstützt).
4. Dies ist ein einmaliges Angebot.
5. Unterstützt bis zu 3 aktive Geräte, bietet bis zu 100 GB Traffic pro Monat über Budget-Server (nicht für Streaming-Inhalte optimiert, kein Netflix-Unlock und keine erweiterten Premium-Funktionen).

Für die Registrierung könnt ihr diesen Einladungscode nutzen: `JZELF-GSULR-G5LFS-BD1S4`

Falls ihr euch für einen kostenpflichtigen Tarif entscheidet, könnt ihr beim Bezahlen meinen Gutscheincode `AMIYADESI` eingeben, um 10 % Rabatt bei der Zahlung via Alipay zu erhalten.

Der 300-RMB-Gutschein im [Alibaba Cloud-Studentenportal](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) ist kein Bargeld und lässt sich nicht auf beliebige Produkte anwenden.

Wenn ihr ECS-Instanzen, Lightweight-Server, die Bailian-API oder Wuying-Cloud-Desktops erwerben möchtet, legt die Produkte zunächst in den Warenkorb und prüft den Abzug auf der Bezahlseite.

Meine persönlichen Erfahrungen und Stolpersteine sowie einige empfehlenswerte Alternativen habe ich im Artikel [[aliyun-student-300-voucher-guide|Was man mit dem 300-RMB-Studentengutschein von Alibaba Cloud kaufen kann]] zusammengefasst.

Wenn ihr lediglich Webseiten für Uni-Projekte, Dokumentationen oder Portfolios hosten wollt, greift am besten zuerst auf [GitHub Pages](https://pages.github.com/) oder [Cloudflare Pages](https://pages.cloudflare.com/) zurück. Ein echter Server ist erst dann sinnvoll, wenn diese Plattformen an ihre Grenzen stoßen.

## OSCA Federation Cloud: Cloud-Speicher für Hochschulen und Forschungseinrichtungen

Neben dem klassischen Student Pack lohnt sich auch ein Blick auf die [OSCA Federation Cloud](https://user-ocloud.ihep.ac.cn/). Dabei handelt es sich um ein gemeinnütziges Cloud-Speicherprojekt der Open Science Computing Association, das vom Rechenzentrum des Instituts für Hochenergiephysik der Chinesischen Akademie der Wissenschaften betrieben und gepflegt wird. Es bietet Hochschulen und Forschungseinrichtungen standortübergreifende Datenspeicherung und -zugriffe. Der Speicher ist vollständig S3-kompatibel, lässt sich über eine Weboberfläche verwalten oder über gängige S3-Tools einbinden – ideal für die Speicherung von Projektarbeiten und Forschungsdaten.

Die Registrierung und Freischaltung erfolgt über das [Benutzerportal](https://user-ocloud.ihep.ac.cn/). Falls eure Hochschule das CARSI-Single-Sign-On unterstützt, könnt ihr euch auch direkt darüber anmelden. Nach erfolgreicher Prüfung könnt ihr auf die eurem Konto zugewiesenen Ressourcen zugreifen. Eine detaillierte Anleitung zur Registrierung, Anmeldung und Nutzung findet ihr in der [offiziellen Schnellstart-Anleitung](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html). Die verfügbare Kapazität und die genauen Nutzungsbedingungen richten sich nach den Angaben in eurem Benutzerkonto und auf der Plattform.

### Sinnvolle Nutzung von 1 TB: Aufgeteilt in zwei 512-GB-Buckets

In meinem Fall wurden mir **insgesamt 1 TB Speicherkontingent** zugewiesen. Ich habe jedem Speicher-Bucket 512 GB zugeteilt, um den Speicherplatz mit zwei Buckets flexibel aufteilen zu können. Geht dazu in der Webkonsole auf „Bucket-Liste“, klickt auf „Bucket erstellen“, vergebt einen Namen und setzt das Limit auf 512 GB. Wiederholt diesen Schritt anschließend für den zweiten Bucket.

Bitte beachtet, dass der Name eines Buckets nach der Erstellung nicht mehr geändert werden kann. Er darf ausschließlich Kleinbuchstaben, Zahlen und Bindestriche enthalten, zudem wird ihm vom System automatisch ein Benutzer-ID-Präfix vorangestellt. Kopiert euch für die spätere Einbindung unbedingt den **vollständigen Bucket-Namen**, der in der Konsole angezeigt wird.

Ich habe meine beiden Buckets unter Windows als Laufwerke `X:` und `Y:` eingebunden. Im Explorer unter „Dieser PC“ werden sie nun wie zwei separate Laufwerke angezeigt:

![Zwei 512-GB-Buckets von OSCA, die unter Windows als Laufwerke X und Y eingebunden sind](osca-windows-drives.png)

Diese beiden Laufwerke spiegeln die Buckets in der Cloud wider und erweitern nicht euren tatsächlichen lokalen Festplattenspeicher. Das Gesamtkontingent eures Kontos sowie die noch freie Kapazität lassen sich jederzeit in der Konsole einsehen.

### Einbindung unter Windows zur Nutzung wie lokale Laufwerke

Für die Einbindung nutze ich den Kommandozeilen-Client JCli von OSCA in Kombination mit WinFsp. Im folgenden Beispiel verwende ich die beiden noch freien Laufwerksbuchstaben `X:` und `Y:`:

1. Installiert zuerst [WinFsp](https://winfsp.dev/rel/) und ladet euch anschließend die passende Windows-Version von der [offiziellen JCli-Downloadseite](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html) herunter. Legt die Datei `jcli.exe` an einem Ort ab, den ihr leicht wiederfindet.
2. Meldet euch in der OSCA-Konsole an, entnehmt unter „Schlüsselverwaltung“ eure Zugriffsschlüssel (AK und SK) und kopiert unter „Gateway-Liste“ die S3-Gateway-Adresse. Behandelt diese Schlüssel wie sensible Zugangsdaten und gebt sie keinesfalls an Dritte weiter.
3. Öffnet PowerShell im Verzeichnis, in dem sich die Datei `jcli.exe` befindet, und führt den folgenden Befehl aus. Tragt die Werte für AK, SK, Gateway-Adresse und Bucket-Namen ein, um die Authentifizierung abzuschließen:

```powershell
.\jcli.exe auth
```

4. Führt mit den beiden vollständigen Bucket-Namen aus der Konsole die folgenden Befehle aus, um sie als noch **nicht belegte** Laufwerke einzubinden. Ersetzt dabei `第一个桶的完整名称` und `第二个桶的完整名称` durch eure tatsächlichen Bucket-Namen:

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

Sobald das erledigt ist, könnt ihr im Windows-Explorer unter „Dieser PC“ wie auf gewöhnliche lokale Laufwerke zugreifen, um Dateien in den beiden Buckets zu verwalten. Weitere Parameter und Anleitungen für andere Betriebssysteme findet ihr in der [offiziellen JCli-Einbindungsanleitung](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html).

Die Lese- und Schreibgeschwindigkeit der eingebundenen Laufwerke hängt direkt von eurer Netzwerkverbindung ab. JCli verwendet zudem einen lokalen Cache und schreibt die Daten im Hintergrund in die Cloud. Nach dem Kopieren wichtiger Dateien solltet ihr kurz in der Webkonsole prüfen, ob die Übertragung abgeschlossen ist, und stets ein unabhängiges Backup bereithalten. Da sich der Speicher von echten lokalen Festplatten unterscheidet und ständig Daten hochlädt, empfiehlt es sich – sofern ihr nicht im WLAN seid –, die Laufwerke nur bei Bedarf zu verbinden. Ich habe mir dafür einfach ein kurzes Skript zum Verbinden und Trennen auf dem Desktop hinterlegt.
