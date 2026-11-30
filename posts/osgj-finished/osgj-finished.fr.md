---
title: J'ai créé un jeu d'énigmes, « Watchkeeper », où l'on peut voir l'avenir avant de changer le présent, et il est jouable dès maintenant
published: 2026-11-30
created: 2026-11-30
updated: 2026-11-30
lastEdited: 2026-11-30
updateCount: 0
description: Rétrospective et bilan de Watchkeeper. Le jeu est terminé et vous pouvez l'essayer sur godothub ou itch.io
image: ""
tags:
  - Développement de jeux
  - gamejam
category: Carnet personnel
draft: false
alias: ""
lang: fr
translationKey: "posts/osgj-finished/osgj-finished"
---
Enfin ! L'admin a encore terminé un jeu !

Il ne s'est passé que quelques jours depuis que j'ai écrit le « [Journal de développement Watchkeeper 01 : Préserver le présent, observer l'avenir](https://blog.sayori.org/posts/osgj-log-1/) », mais ces derniers jours, j'ai vraiment bricolé pas mal de trucs haha.

Actuellement, « Watchkeeper » (守望) est déjà publié sur GodotHub et itch.io !

Si ça vous intéresse, vous pouvez aller l'essayer, le jeu est gratuit et on peut y jouer directement dans le navigateur.

- [GodotHub](https://godothub.com/zh/1535975/watchkeeper)
- [itch.io](https://amiya-desi.itch.io/watchkeeper)

Alors, profitons-en pour présenter la version finale de « Watchkeeper », et par la même occasion faire une petite rétrospective et un bilan de cette Game Jam !

# Le « Watchkeeper » final

La version finale de « Watchkeeper » est un jeu d'énigmes temporel en 2D à défilement horizontal et en pixel art.

Le joueur y incarne une jeune fille portant une lanterne, explorant un vieil observatoire, naviguant sans cesse entre le crépuscule du présent et les nuits de pleine lune du futur.

Le joueur possède deux capacités : « Préserver » et « Observer ».

Grâce à « Observer », le joueur peut voir comment l'avenir évoluera en fonction de la situation actuelle, tandis qu'avec « Préserver », il peut figer l'état d'un élément dans le présent pour le maintenir dans le futur.

Bien sûr, les actions ordinaires entreprises par le joueur dans le présent auront également des répercussions sur l'avenir.

Le jeu s'articule autour de l'Horloge Stellaire dans le grand hall, qui relie trois zones principales : les Veines d'Eau, de Lumière et de Mécanisme.

Le joueur doit progressivement comprendre l'impact du temps sur différentes choses et utiliser ces règles pour résoudre les énigmes, avec pour objectif final de relancer l'Horloge Stellaire arrêtée.

Quant à savoir pourquoi il faut relancer cette Horloge, ou ce qu'il en est de l'histoire du jeu...

Je vous laisse le découvrir par vous-mêmes, héhé.

# Quelques idées abandonnées

En fait, si vous avez lu le précédent journal de développement, vous savez déjà que « Watchkeeper » a subi pas mal de changements pendant sa création.

Mais outre le passage de la 3D à la 2D, certaines mécaniques imaginées à l'origine n'ont finalement pas été intégrées au jeu final.

Par exemple, au tout début, j'avais discuté avec Qixian d'un objet appelé « l'Ancre Temporelle ».

Normalement, déplacer un objet dans le futur ne modifie pas sa position dans le présent.

Cependant, l'Ancre Temporelle agissait comme un objet spécial capable de transmettre les interactions physiques du futur vers le présent.

Même lorsque le joueur modifiait le présent d'une manière qui rendait le futur initial impossible, l'impact laissé par l'Ancre Temporelle pouvait persister.

Un futur inexistant qui continue d'influencer le présent.

Quand nous en avions discuté, j'aimais vraiment beaucoup cette idée.

Mais au final, je ne l'ai pas intégrée dans le jeu (oups).

Après tout, avec un temps de développement limité, réussir à peaufiner correctement les deux mécaniques de base, « Préserver » et « Observer », demandait déjà pas mal d'énergie.

De plus, il semble y avoir un long chemin entre une mécanique intéressante et un jeu intéressant.

Peut-être qu'à l'avenir j'aurai l'occasion de ressortir ces idées inachevées pour en faire quelque chose de nouveau.

# Faire un jeu avec l'IA, encore une fois

Pour moi personnellement, cette Game Jam était aussi un test et un défi.

Celui de savoir jusqu'où je pouvais aller en concevant, designant et développant un jeu avec l'IA, au vu de son niveau technologique actuel.

Cette fois, j'ai principalement utilisé ChatGPT (Qixian), Devin et Codex pour m'assister dans le développement.

De l'idée initiale du jeu jusqu'au design des mécaniques, en passant par la conception des niveaux, les assets graphiques, la programmation et les tests, l'IA a été impliquée à chaque étape.

Et par rapport à la dernière fois, ce processus de développement ressemblait beaucoup plus à une véritable division du travail et à de la collaboration.

Cependant, même si l'IA d'aujourd'hui est capable d'accomplir un nombre impressionnant de choses, il reste encore pas mal de problèmes à régler soi-même en cours de route.

Par exemple, pour certains détails des décors, l'IA pouvait multiplier les retouches sans jamais vraiment correspondre à mes attentes ; parfois, c'était tout simplement plus facile d'ouvrir Godot et de faire les ajustements moi-même.

Et puis, je dois sans cesse clarifier le type de rendu que je souhaite vraiment.

Bien souvent, tant que je n'ai pas vu le résultat final, je ne sais pas toujours moi-même ce que je veux ; ce n'est qu'après l'avoir réellement construit et testé manette en main que je me rends compte de ce qui cloche.

Puis je continue à modifier, je rejoue, et je modifie encore (rires).

Cette fois, les personnages et une partie des décors du jeu ont aussi utilisé la génération d'images par IA, suivis de scripts pour la pixellisation, l'étalonnage, l'alignement et l'assemblage des frames d'animation. D'autres mécanismes et assets ont été générés de manière procédurale.

L'utilisation de l'IA et la provenance des ressources ont également été documentées dans le projet.

Globalement, je suis plutôt satisfait du résultat de cette collaboration de développement avec l'IA.

Au moins, j'ai réussi à sortir un jeu complet et jouable à la fin, au lieu d'abandonner un énième projet inachevé.

# Mon avis sur l'œuvre finale

Si je devais évaluer « Watchkeeper » moi-même...

Je dirais que c'est un bon petit jeu.

L'ensemble est plutôt soigné, et bien que le gameplay n'ait pas une profondeur abyssale, on se laisse bien prendre au jeu.

Pour un jeu de Game Jam, je trouve ça déjà très correct.

Bien sûr, avec plus de temps de développement, j'aurais sans doute pu concevoir des combinaisons de mécanismes plus intéressantes, ainsi que des énigmes et de l'exploration plus ingénieuses.

Certaines idées conçues précédemment auraient aussi eu une chance de voir le jour.

Mais si je devais avouer un énorme regret, il n'aurait paradoxalement pas grand-chose à voir avec « Watchkeeper » lui-même.

# Avoir son propre style

Je me rends compte que, jusqu'à présent, je n'ai pas vraiment réussi à forger mon propre style de création de jeux.

Quand je traîne sur des forums ou que je regarde les œuvres d'autres développeurs indés, je repère parfois des étoiles montantes ou des vétérans que j'admire, et leurs jeux ont souvent une patte personnelle très marquée.

Pour certains, il suffit d'un coup d'œil à l'écran pour deviner à peu près qui a fait le jeu.

Mes propres créations, en revanche, n'ont pas encore atteint ce stade.

C'est peut-être lié au fait que mes compétences artistiques ne sont pas terribles, non plus.

Je suis capable d'imaginer des mécaniques que je trouve fun, et grâce à l'IA, je peux concrétiser certaines images que j'ai en tête.

Mais une fois tout ça combiné, cela ne forme pas un style identifiable au premier coup d'œil par d'autres comme étant « la touche de l'admin ».

Cependant, en y réfléchissant bien, un certain nombre de mes jeux précédents tournaient effectivement autour du temps, et j'ai toujours adoré ces énigmes qui bouleversent les repères initiaux du joueur, ainsi que l'exploration et les secrets en tout genre.

Peut-être que j'ai déjà des préférences créatives assez claires, mais que je n'ai tout simplement pas encore trouvé la bonne façon de les exprimer.

Quant à savoir comment un style personnel devrait se former, je n'ai pas de réponse évidente pour le moment.

Se forge-t-il naturellement à force de créations continues ? Ou faut-il l'étudier et le cultiver consciemment ?

Ce problème est peut-être plus qu'un simple regret lié à cette Game Jam.

C'est aussi une question sur laquelle je devrai sérieusement méditer en poursuivant ma route dans la création de jeux.

# Le mot de la fin

Quoi qu'il en soit, cette Game Jam touche officiellement à sa fin pour moi !

D'une simple idée de départ, en passant par de multiples remises en question du design, jusqu'à l'aboutissement d'un jeu complet publié sur des plateformes pour que d'autres l'essayent, le sentiment d'accomplissement est vraiment là.

Si ça vous intéresse, vous êtes les bienvenus pour jouer à « Watchkeeper », et si vous avez des idées ou des suggestions, n'hésitez pas à me les partager !

Maintenant, je vais passer à autre chose, car l'admin a tout de même son propre jeu Steam à développer (oups).

Voilà, ce sera tout pour le carnet de développement de « Watchkeeper » !

À la prochaine ❤
