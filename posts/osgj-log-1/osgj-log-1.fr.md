---
title: "Journal de dév de « Watchkeeper » 01 : Garder le présent, observer le futur"
published: 2026-11-27
created: 2026-11-27
updated: 2026-11-27
lastEdited: 2026-11-27
updateCount: 0
description: Premier journal de développement, je note mes idées de game design
image: ""
tags:
  - Développement de jeu
  - Game design
category: Journal personnel
draft: false
lang: fr
translationKey: posts/osgj-log-1/osgj-log-1
alias: ""
---
J'ai recommencé à faire des Game Jams récemment !

Cette fois, je participe à l'Open Source Game Jam 2026.

Le thème de ce concours de développement de jeux open source est « Garder · Observer », et le jeu que je développe en ce moment s'appelle donc très directement *Watchkeeper* (Le Gardien).

Mais même si j'ai trouvé le nom très vite, quant à savoir à quoi le jeu devrait vraiment ressembler, ça m'a fait cogiter un bon bout de temps ces derniers jours...

# Les origines

En voyant le thème « Garder · Observer », j'ai pensé au temps. Que voulez-vous, l'admin du site a déjà fait beaucoup de choses en rapport avec le temps, et j'aime vraiment ça haha.

Garder, ça peut être de préserver quelque chose dans le présent, et observer, regarder vers un avenir qui ne s'est pas encore produit.

Comme pour *[DelayTrace](https://amiya-desi.itch.io/delaytrace)* et *[Last Minute Echo](https://amiya-desi.itch.io/last-minute-echo)* que j'ai créés auparavant, ou encore l'ancien *[TimeRewindLinker](https://amiya-desi.itch.io/time-rewind-linker)*.

Avant, quand je développais *Delay Trace*, j'avais déjà conçu les trois états : passé, présent et futur.

J'aime sans doute vraiment cette sensation de trinité.

Le un engendre le deux, le deux engendre le trois, le trois engendre toutes choses !

Mais cette fois, j'avais envie d'essayer quelque chose d'un peu différent.

Et si l'avenir n'était pas figé ?

Le joueur pourrait se rendre dans le futur pour voir ce que deviendrait le monde actuel en continuant de se développer, ou retourner dans le présent pour changer certaines choses, puis voyager à nouveau vers le futur pour voir exactement quels changements ses actions viennent d'apporter.

Mais en plus du présent qui influence l'avenir, l'avenir peut aussi influencer le présent.

L'exemple le plus simple, c'est quand le joueur obtient certaines informations dans le futur, et que celles-ci l'aident à accomplir dans le présent des choses qui lui étaient autrement impossibles.

Même si le joueur a modifié le présent, rendant impossible la réalisation du futur qu'il avait vu auparavant, le joueur, lui, se souvient toujours de ce futur.

Pour le monde, c'est quelque chose qui ne s'est pas encore produit, ou qui ne se produira même jamais, mais pour le joueur, c'est déjà un passé qu'il a vécu personnellement.

J'aime assez cette sensation de décalage temporel.

Et c'est ainsi que les trois concepts de base sont nés :

**Garder, Observer, Se souvenir**

Bien sûr, à ce moment-là, je ne savais pas encore combien de fois j'allais refaire de A à Z cette idée qui paraissait pourtant sympa...

# De la 3D à la 2D

À l'origine, *Watchkeeper* était en fait un jeu 3D, et plus précisément un jeu en pixel art 3D en vue isométrique.

À l'époque, j'avais imaginé un monde composé d'îles flottantes, avec des engrenages tournoyants, des îles à la dérive, et divers chemins qui nécessitaient de faire des allers-retours entre deux époques pour passer.

Le joueur pouvait même changer d'époque en plein saut pour atterrir sur une plateforme qui n'existait que dans l'autre temporalité.

Ça a l'air plutôt pas mal, non ?

Et puis j'y ai joué moi-même.

C'était pas amusant (tristesse.

En réalité, toutes les mécaniques techniques étaient déjà implémentées, mais y jouer n'avait aucun intérêt, et ça ne reflétait pas très bien les notions de « Garder » et « Observer ».

Tout ce que le joueur faisait, c'était grosso modo figer un truc, voyager dans l'autre monde, puis avancer.

Quant à savoir pourquoi figer, pourquoi voyager, ça n'avait pas l'air si important.

J'ai ensuite essayé des environnements en intérieur, différents angles de caméra, d'autres styles visuels, et j'avais même conçu une ébauche de scénario où une fille devait sauver son père.

Et j'ai fini par tout jeter petit à petit.

Jusqu'au moment où je me suis soudainement dit : pourquoi ça doit absolument être un jeu 3D ?

D'où l'actuelle version 2D en pixel art à défilement horizontal.

Et comme je suis un grand fan du level design des Metroidvania, j'adore particulièrement courir un peu partout dans le jeu pour voir si je n'ai pas oublié quelque chose.

Si le jeu me donne deux chemins, et que l'un d'eux a clairement l'air d'être la quête principale, il y a de fortes chances que je prenne d'abord l'autre (rires.

J'espère donc que *Watchkeeper* pourra offrir ce genre d'expérience d'exploration aux joueurs.

# Qu'est-ce que « Garder » exactement ?

C'est une question dont on a longuement débattu avec Qixian ces derniers jours pendant le développement.

À la base, le design pour « Garder » était très simple : c'était figer l'état actuel d'un objet pour qu'il conserve cet état dans le futur.

Mais lors de nos discussions par la suite, Qixian a proposé une idée que j'ai beaucoup aimée :

**Pourquoi préserver un instant devrait-il obligatoirement figer l'objet dans le présent ?**

Prenons par exemple une plateforme qui monte et descend continuellement.

Le joueur utilise « Garder » quand la plateforme atteint une certaine hauteur, enregistrant ainsi sa position à cet instant précis.

Cependant, dans le présent, la plateforme continuera de monter et descendre.

Quand le joueur se rend dans le futur, la plateforme, qui devait normalement être en panne et immobilisée tout en bas, apparaîtra à la hauteur que le joueur avait enregistrée.

Le joueur a préservé un instant et l'a confié au futur.

Et le monde actuel, lui, continuera de tourner.

J'ai tout de suite trouvé ce design super !

De plus, si le joueur ne peut préserver qu'une seule chose à la fois, cela veut dire qu'à chaque fois qu'il choisit de garder un nouvel élément, il abandonne ce qu'il préservait précédemment.

Ça permettrait de créer des combinaisons plutôt intéressantes.

# Que va changer le temps exactement ?

Pour éviter que le jeu ne devienne qu'une simple collection de mécanismes sans aucun lien entre eux, j'essaie dans la version actuelle de synthétiser l'impact du temps sur différentes choses sous la forme de quelques règles unifiées :

- **Bois** : les ponts, échelles et caisses en bois vont progressivement pourrir avec le temps.
    
- **Pierre** : les murs déjà fissurés vont s'effondrer dans le futur, ce qui pourrait aussi créer de nouveaux passages.
    
- **Eau** : un flux d'eau activé dans le présent s'accumulera dans le futur, soulevant des objets ou inondant certains endroits.
    
- **Plantes** : les plantes exposées à l'eau et à la lumière pousseront continuellement, pouvant créer de nouvelles voies d'escalade, ou bloquer des passages existants.
    
- **Mécanique** : les mécanismes en marche constante s'arrêteront dans le futur, et le joueur peut choisir de conserver leur état à un instant T pour l'avenir.


Prenons une simple caisse en bois.

Le joueur peut la pousser dans le présent, et ce changement de position affectera aussi le futur.

Si le joueur préserve la caisse en bois, elle ne pourrira pas dans le futur, et pourra même flotter grâce au niveau de l'eau futur, devenant une plateforme sur laquelle le joueur pourra se tenir.

Mais avec la montée des eaux, des chemins praticables ailleurs risquent aussi d'être inondés.

La croissance des plantes est tout aussi intéressante : bien que les lianes qui poussent puissent aider le joueur à atteindre des zones en hauteur, des plantes trop touffues peuvent aussi bloquer une porte.

Le joueur devra donc parfois préserver l'état de la plante avant qu'elle ne pousse, et d'autres fois la laisser pousser.

J'espère que les joueurs pourront se familiariser progressivement avec ces règles, puis essayer de les combiner.

Ou même se dire soudainement : « Hé, ce truc pourrait s'utiliser comme ça aussi ? »

C'est probablement l'une de mes expériences préférées quand je joue à des jeux d'énigmes.

Bien sûr, ce que je viens de raconter concerne surtout mes idées de design pour *Watchkeeper*. Quant à ce à quoi ces idées ressembleront une fois vraiment transformées en jeu, et à ce que j'ai fait subir au jeu ces derniers jours...

On gardera ça pour le prochain journal de dév, héhé.

Eh bien, ce sera tout pour le carnet de dév de cette fois !

À la prochaine ❤
