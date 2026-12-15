---
title: "Vous avez acheté Google AI Pro, pas seulement Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 0
description: "Abonnement pris pendant le Black Friday : du combo Neon-Dragon aux GPU gratuits, en passant par les 10 $ de crédit API mensuel et le fait de laisser l'IA demander elle-même des serveurs cloud, voyons combien d'avantages de Google AI Pro restent encore inexploités."
image: ""
tags:
  - Google
  - Gemini
category: "Tutoriels"
draft: false
alias: ""
lang: fr
translationKey: posts/google-pro-intro/google-pro-intro
---
# Pourquoi cet article

Pendant le Black Friday, j'ai sauté sur l'occasion pour prendre un abonnement annuel Google AI Pro à moitié prix, histoire d'avoir enfin quelque chose de fiable sur le long terme.

En discutant autour de moi, j'ai toutefois remarqué que beaucoup de gens qui achètent Google AI Pro se contentent de discuter sur Gemini Web et l'application mobile, et d'écrire quelques scripts avec AGY. Je me suis donc dit que ce serait une bonne idée de lister les vrais avantages inclus dans Google AI Pro, pour que personne ne les laisse dormir pour rien.

On parle quand même de Google : le géant qui n'a jamais pris de retard, de l'ère de l'Internet mobile jusqu'à celle de l'IA aujourd'hui. Et après tout, vous avez acheté Google AI Pro, pas Gemini Pro (humour).

Bien sûr, tout dépend au final de ce dont vous avez réellement besoin : le but, c'est que ces avantages soient à votre service, et non que vous vous laissiez prendre en otage par vos quotas (rires).

Voici un état des lieux des avantages au 15 décembre 2026. Les conditions peuvent varier selon la région, le compte et la formule d'abonnement, et les quotas comme les tarifs sont susceptibles d'évoluer : fiez-vous toujours aux informations affichées dans votre compte et à la documentation officielle. Les passages signalés comme des retours personnels, des estimations communautaires ou des points non encore vérifiés ne constituent pas des engagements officiels.

# Tour d'horizon des avantages

## Gemini Web && Antigravity

Ces deux-là sont sans doute déjà bien connus (rires) : la version web permet de générer des images (Nano Banana 3), des vidéos, de faire du Deep Research, etc., sans oublier Flow pour la génération vidéo dédiée et Gemini Notebook (anciennement NotebookLM) pour organiser ses documents.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Parlons rapidement des quotas.

Actuellement, Gemini utilise un système de quotas basé sur la consommation de calcul réelle, avec un quota qui se réinitialise toutes les 5 heures et une limite hebdomadaire globale. Ce quota reste plutôt généreux, si bien que certains tentent même de relier la version web à des outils locaux via MCP pour s'en servir comme environnement de développement de secours (humour).

Quant à Antigravity — que tout le monde appelle souvent AGY —, il fonctionne lui aussi avec un quota de 5 heures et un quota hebdomadaire. En plus des modèles maison de Google, on peut y utiliser d'autres modèles comme Claude, mais le quota est minuscule, presque anecdotique : converti grossièrement en consommation API, le quota hebdomadaire de Claude Opus revient à peu près à 5 $.

D'après les tests de certains membres de la communauté, le quota hebdomadaire de l'offre Pro correspondrait grosso modo à 3 quotas complets de 5 heures ; il ne s'agit que d'une estimation officieuse, référez-vous à la page de votre compte pour connaître vos limites exactes.

Dans mon usage quotidien en CLI, je tourne surtout sur le combo Neon-Dragon (humour) : Gemini Neon pilote GPT Sol/Astra. Il suffit de dire à l'agy cli d'appeler codex cli pour l'implémentation, et il le lance et le supervise tout seul ; on peut aussi lui demander de modifier son propre mode d'orchestrateur pour mettre en place un schéma du genre Gemini en orchestrateur et GPT en exécutant.

Officiellement, Google autorise l'appel d'un Antigravity CLI non modifié via les interfaces prises en charge, mais interdit de modifier ou de contourner son environnement d'exécution, de s'en servir comme proxy vers des modèles tiers ou de partager ses avantages personnels. Avant d'expérimenter avec l'orchestration, consultez la [FAQ officielle](https://antigravity.google/docs/faq/) afin d'éviter toute violation des conditions d'utilisation.

Avant l'ère de la 6.3, ce duo était vraiment pratique et permettait en plus d'économiser pas mal de quota ; une fois que Sa Majesté la 6.3 est sortie, plus besoin de tous ces détours (humour).

Quant à laisser Neon modifier les choses lui-même, son front-end n'est franchement pas terrible. J'ai essayé de lui faire écrire des scènes de jeu et, comparé à la rigueur de GPT, il a effectivement beaucoup plus tendance à laisser passer de petites erreurs.

Je préfère donc l'utiliser pour des tâches plus divergentes, comme partenaire de créativité et de sens esthétique.

### L'accès aux clients tiers pour l'offre Ultra

Au passage, Google a enfin ouvert aux abonnés Ultra un moyen d'utiliser leur abonnement dans des clients tiers : on peut désormais se connecter directement avec son compte Google dans des clients pris en charge comme Hermes, OpenClaw ou OpenCode pour utiliser Gemini.

Auparavant, passer par un reverse proxy exposait très facilement à une suspension de l'accès à AGY — la première fois, on pouvait encore récupérer son accès en faisant amende honorable, mais en cas de récidive, c'était le bannissement définitif.

C'est vraiment une bonne chose que Google ouvre enfin officiellement cette porte, d'autant qu'AGY lui-même continue de s'améliorer. Zut, à quand l'arrivée de cette option sur l'offre Pro ? (humour)

[FAQ officielle d'Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Voici maintenant deux services que beaucoup de personnes paient sans doute avec leur abonnement sans jamais les avoir utilisés.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ce sont tous les deux des plateformes de calcul dans le cloud appartenant à Google, qui permettent d'exécuter directement du code Python dans le navigateur en profitant de GPU et de TPU fournis par Google.

En clair, si la carte graphique de votre ordinateur est un peu juste, ou si vous n'avez pas envie de laisser votre machine tourner non-stop sur une tâche, vous pouvez très bien envoyer tout ça tourner là-bas.

### Google Colab

En septembre 2026, Google a intégré les avantages payants de Colab aux abonnements Google AI. Voici les quotas actuels pour chaque formule :

|Abonnement|Unités de calcul mensuelles|
|---|---|
|Google AI Plus|50 CU|
|Google AI Pro|200 CU|
|Google AI Ultra|2000 CU|

CU signifie *Compute Unit*, c'est-à-dire unité de calcul. Comme chaque GPU consomme un nombre différent de CU par heure, 200 CU ne veulent pas dire 200 heures.

Vous pouvez consulter le taux de consommation horaire exact une fois connecté à un environnement d'exécution.

Par exemple, si un environnement consomme 2 CU par heure, alors 200 CU correspondent à 100 heures d'exécution.

Et pour ce qui est des usages, il y a vraiment de quoi faire :

- Faire tourner des modèles open source trop lourds pour votre ordinateur local
- Entraîner des LoRA
- Lancer Whisper pour la reconnaissance vocale et la génération de sous-titres
- Utiliser Qwen-TTS pour la synthèse vocale
- Entraîner des modèles de voix RVC
- Utiliser MinerU pour analyser des documents PDF complexes
- Faire tourner ComfyUI pour générer des images dans le cloud
- Mener des expériences de machine learning

En ce moment, je bidouille pas mal autour du TTS et de RVC, donc cette puissance de calcul m'est franchement utile.

Par exemple, je génère d'abord la voix qui me plaît avec Qwen-TTS, puis j'entraîne un modèle vocal avec RVC, et enfin j'utilise la conversion vocale pour obtenir une intonation et un rythme beaucoup plus maîtrisés : c'est exactement le pipeline que je suis en train de tester.

Et pour quelqu'un qui n'a besoin de puissance GPU qu'occasionnellement, utiliser directement celle qui est incluse dans l'abonnement est clairement beaucoup plus pratique que de louer un serveur dédié ou de changer de carte graphique.

### Laisser l'IA piloter Colab à votre place

Évidemment, devoir à chaque fois ouvrir le navigateur, écrire le code, configurer l'environnement puis télécharger les résultats finit vite par être pénible.

Il y a donc une approche que je trouve plutôt sympa : déployer Colab CLI sur Linux ou le connecter en MCP afin de laisser son propre agent IA piloter Colab. Si vous êtes sous Windows, vous pouvez aussi essayer de l'installer dans WSL.

- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- [Google Colab MCP](https://github.com/googlecolab/colab-mcp)

Le CLI officiel permet déjà de créer un environnement d'exécution :

```
colab new
```

On peut également spécifier le GPU souhaité :

```
colab new --gpu T4
```

En théorie, vous pouvez ainsi laisser votre AGY ou votre Codex local demander lui-même une machine dans le cloud, configurer l'environnement, lancer le modèle, récupérer les résultats, puis libérer la machine.

Cela ne se limite même pas aux tâches d'IA : on peut aussi y déporter du traitement de données classique ou des environnements de test temporaires.

Je n'ai pas encore réussi à faire tourner tout ce flux automatisé de bout en bout, mais je trouve ça quand même bien plus amusant que d'aller tout bricoler moi-même sur l'interface web à chaque fois (rires).

Bien entendu, Colab n'est pas un VPS : n'espérez pas y héberger durablement un site web, un proxy ou un quelconque service censé rester en ligne 24 h/24. Les environnements ont une durée de vie limitée, alors pensez à sauvegarder vos données importantes à temps.

### Kaggle

Là, c'est encore plus intéressant, car même sans avoir acheté Google AI Pro, vous pouvez profiter de la puissance de calcul gratuite de Kaggle.

Voici les ressources gratuites les plus courantes actuellement :

|Matériel|Caractéristiques|
|---|---|
|NVIDIA Tesla T4 × 2|16 Go de VRAM par carte|
|NVIDIA Tesla P100|16 Go de VRAM|
|TPU v3-8|Accélérateur TPU|

Le quota gratuit de GPU est généralement de 30 heures par semaine, et les TPU disposent eux aussi d'un quota gratuit séparé, qui peut être ajusté selon la disponibilité des ressources.

Autrement dit, même sans dépenser un centime, vous avez la possibilité d'utiliser environ 120 heures de puissance GPU par mois.

Attention toutefois : les 32 Go de VRAM cumulés des deux T4 ne sont pas équivalents à une seule carte graphique de 32 Go de VRAM ; il faut que le programme prenne en charge le multi-GPU.

Kaggle propose en outre un avantage croisé plutôt intéressant :

|Abonnement|Heures GPU supplémentaires par semaine|
|---|---|
|Colab Pro|15 heures|
|Colab Pro+|30 heures|

Dans un notebook Kaggle, on peut passer par `File → Link to Colab` pour lier son abonnement Colab, et les heures offertes en bonus ne consomment pas les CU de Colab.

Cependant, il s'agissait à l'origine d'une offre lancée pour Colab Pro et Pro+ : je n'ai pas encore vérifié si les avantages Colab inclus dans Google AI Pro permettent aussi d'en profiter.

[Présentation officielle de l'offre](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit/)

Pour ceux qui ne veulent pas dépenser d'argent, autant commencer par explorer Kaggle, et ne se tourner vers la puissance payante de Colab que si cela ne suffit plus.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Si le Gemini de l'interface web fait parfois un peu idiot, le vrai Gemini intelligent est ici, dans AI Studio : franchement, c'est là que discuter est vraiment agréable.

On peut aussi y ajuster les différents paramètres du modèle, définir un System Prompt, tester les sorties structurées, essayer les entrées multimodales et construire ses propres applications IA.

On peut également y récupérer une clé API Gemini pour intégrer Gemini dans ses propres programmes. Le quota de la clé gratuite reste toutefois minuscule ; une fois la facturation activée, les limites deviennent nettement plus confortables.

De son côté, Google AI Pro offre aussi un quota gratuit plus élevé sur certains modèles et certaines fonctionnalités d'AI Studio — largement suffisant pour discuter, en tout cas — et certains passent même par un reverse proxy pour développer avec, d'autant que cette voie est moins susceptible d'entraîner un bannissement.

### 10 $ de crédit API par mois

De plus, grâce aux avantages du Google Developer Program, il est possible de réclamer 10 $ de crédit par mois.

- [Google Developer Program](https://developers.google.com/program)
- [Détails des avantages développeurs](https://developers.google.com/profile/help/benefits)

Attention cependant : réclamer ce crédit implique actuellement d'ouvrir un compte de facturation Google Cloud.

D'après ce que j'ai constaté, selon les comptes, Google peut demander un prépaiement ou une vérification du moyen de paiement ; sur mon compte japonais, on me proposait une option à 800 yens ou 5 000 yens. Pour savoir si un montant est débité, remboursé et à quelles conditions, il faut se référer à la page de facturation et aux conditions de Google.

À vous donc de voir, selon votre compte, si vous êtes prêt à avancer de l'argent pour profiter de ces 10 $ de crédit mensuel.

En particulier si vous avez déjà enregistré une carte bancaire, pensez à vérifier votre mode de facturation, histoire de ne pas finir plumé en voulant faire une bonne affaire (humour).

Les alertes de budget de Google Cloud ne constituent pas non plus un plafond strict de dépense : restez donc vigilant lorsque vous appelez l'API.

### Prolonger la durée de vie d'AGY

Si vous récupérez ce crédit, il y a d'ailleurs une utilisation plutôt intéressante.

La [documentation officielle](https://antigravity.google/docs/pay-as-you-go/) confirme que les comptes Google personnels peuvent utiliser leur propre clé API Gemini dans Antigravity CLI et dans l’application de bureau, aux tarifs de l’API Gemini. L’application des crédits développeur dépend du compte de facturation et des conditions applicables : vérifiez donc les paramètres de facturation avant utilisation.

En dehors de ça, si vous développez vos propres applications IA ou des scripts d'automatisation, vous pouvez très bien utiliser ce crédit directement.

10 $ par mois, ce n'est pas énorme, mais ce n'est pas rien non plus, surtout quand on utilise des modèles bon marché pour des tâches simples.

[Tarification de l'API Gemini](https://ai.google.dev/gemini-api/docs/pricing)

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)

Je ne l'ai pas vraiment utilisé jusqu'ici (j'avoue), donc je vais simplement présenter rapidement les quotas.

Actuellement, Flow offre 50 crédits gratuits par jour, et l'abonnement Pro ajoute 1 000 crédits supplémentaires par mois.

En prenant l'exemple d'une vidéo 720p avec Veo 3.1 Lite, une génération coûte 10 crédits : cela fait donc 5 générations gratuites par jour, plus 100 générations supplémentaires par mois grâce aux crédits Pro.

Si vous utilisez tout chaque jour sur un mois de 30 jours, cela représente 250 générations : en générant uniquement des vidéos de 8 secondes, on obtient en théorie environ 33 minutes de rushs bruts.

Quant à savoir quelle proportion de tout ça sera vraiment exploitable, ça, c'est une autre histoire (rires).

Il existe aussi Flow Music pour la génération musicale. D'après ce que j'ai lu, l'offre Pro inclurait 10 000 crédits musique par mois, séparés des crédits vidéo ; je n'ai pas encore vérifié ce quota, donc référez-vous à la page de votre compte.

Je n'ai pas encore vraiment essayé ces deux outils pour le moment ; je m'y pencherai plus tard quand j'aurai besoin de créer une vidéo promotionnelle de jeu ou des pistes musicales.

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

Pour les étudiants, cet outil risque de servir bien plus longtemps que pas mal de ceux cités plus haut (humour).

En gros, vous pouvez y balancer tous vos supports de cours, PDF, pages web et autres documents, puis poser des questions dessus, générer des cartes mentales, des résumés audio, etc.

L'offre Pro augmente également le nombre de notebooks autorisés ainsi que le nombre de sources qu'on peut importer dans chacun d'eux.

Je ne m'en suis pas encore vraiment servi moi-même, mais comme les révisions de fin de semestre approchent, c'est peut-être le moment de le tester avec mes propres cours — je viendrai compléter mon retour d'expérience plus tard.

## Google One && 5 To de stockage cloud

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Enfin, n'oubliez pas que Google AI Pro est aussi un abonnement Google One.

Actuellement, la formule Pro standard affichée sur le site officiel inclut 5 To de stockage cloud, utilisables pour Google Drive, Google Photos et Gmail — vérifiez tout de même la capacité affichée sur votre propre compte.

Au-delà du simple stockage de photos et de fichiers, ces 5 To offrent pas mal d'idées intéressantes si vous avez votre propre serveur et divers projets de développement.

### Sauvegarder son serveur personnel

On peut par exemple combiner Restic et Rclone pour automatiser les sauvegardes de son VPS.

- [Restic](https://restic.net/)
- [Rclone](https://rclone.org/)

Restic gère le chiffrement, les sauvegardes incrémentales et la déduplication, tandis que Rclone permet de se connecter à Google Drive.

Vous pouvez ainsi sauvegarder régulièrement les bases de données, fichiers de configuration et données de projets de votre serveur vers Google Drive.

Bien entendu, mieux vaut conserver aussi une copie de vos données importantes en local ou ailleurs : si un jour votre compte Google a un souci, perdre toutes vos données en même temps ne serait pas très drôle.

Et si vous ne renouvelez pas votre abonnement à son expiration, l'espace de stockage dépassant le quota gratuit ne restera pas conservé gratuitement indéfiniment.

### Colab + Google Drive

Ces deux services se combinent d'ailleurs très bien.

Par exemple, si vous devez traiter par lots des vidéos, des fichiers audio ou des jeux de données volumineux, vous pouvez les déposer directement dans Google Drive, les lire et les traiter depuis Colab, puis enregistrer les résultats dans votre Drive.

Cela évite de devoir renvoyer tous vos fichiers depuis votre ordinateur à chaque fois que vous lancez une nouvelle machine Colab.

On peut aussi y stocker tout ce qui touche à la synthèse vocale : fichiers de modèles, données d'entraînement, modèles vocaux déjà entraînés, etc.

On pourrait même y placer ses fichiers de projet pour ensuite les importer dans AI Studio afin de laisser Gemini à pleine puissance nous aider à développer — même si je n'ai pas encore testé ça moi-même (rires).

### Autres avantages

Il existe encore d'autres avantages dont je ne dispose pas pour l'instant, comme YouTube Premium Lite, Google Home Premium, Google Health Premium dans certaines formules et régions, les fonctionnalités Gemini dans Gmail et Google Docs, ou encore un numéro virtuel Google Voice pour les comptes Google américains.

Je ne vais pas m'étendre dessus : si cela vous intéresse, allez jeter un œil à la page des avantages Google One, car ce qui est disponible varie pas mal selon les régions.

[Comparatif des avantages des abonnements Google AI](https://gemini.google/subscriptions/)

## Le groupe familial

Si vous avez de bons amis, d'autres comptes éligibles au groupe familial, ou même votre vraie famille (humour), une fois que votre compte principal dispose d'un abonnement Pro ou supérieur, jetez un œil à la fonction de partage familial.

Vous pouvez partager les avantages éligibles de votre abonnement avec jusqu'à 5 autres membres de la famille.

Attention toutefois : faire partie du groupe familial ne veut pas dire que tout le monde bénéficie de l'intégralité des avantages.

Voici quelques points à garder en tête actuellement :

- L'espace de stockage cloud Google One est partagé.
- Pour le partage familial et les limites de quota d'AGY, référez-vous aux conditions officielles et à ce qui s'affiche dans votre compte.
- L'éligibilité des membres de la famille aux 10 $ de crédit développeur mensuel dépend des conditions réelles de réclamation affichées dans le compte.
- Les crédits d'abonnement de Flow fonctionnent sur un pot commun familial, à bien distinguer des crédits gratuits quotidiens propres à chaque compte.
- Pour les quotas et le périmètre d'utilisation de l'application Gemini et d'AI Studio, vérifiez la page de chaque compte.

[Explication du partage familial Google One](https://support.google.com/googleone/answer/9004015?hl=en)

# Pour finir

En écrivant cet article, je me suis moi-même rendu compte qu'il y avait pas mal d'avantages que je n'avais encore jamais utilisés depuis mon achat (j'avoue).

Mais il n'y a aucune raison non plus de se créer du travail exprès juste pour épuiser tous ses quotas.

Après tout, ces outils sont là pour réduire le coût de notre apprentissage, de notre développement et de notre création, pas pour nous rajouter une corvée quotidienne consistant à vider des compteurs.

Savoir quelles ressources on a sous la main, s'en souvenir au moment où l'on en a vraiment besoin et les utiliser à bon escient, je trouve que c'est déjà largement suffisant.
