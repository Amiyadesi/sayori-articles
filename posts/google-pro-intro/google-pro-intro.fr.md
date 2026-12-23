---
title: "Vous avez acheté Google AI Pro, pas seulement Gemini Pro"
published: 2026-12-15
created: 2026-12-15
updated: 2026-12-15
lastEdited: 2026-12-15
updateCount: 1
description: "Google AI Pro en promo au Black Friday : en plus de Gemini et du duo Neon-Dragon, j’ai découvert les 200 CU mensuelles de Colab, les crédits développeur et Flow. Sur vos conseils, j’ai testé l’animation et la musique pour ma prochaine vidéo. Et j’ai enfin compris comment dépenser ces 10 $ !"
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

La première version date du 15 décembre. Après [ma première vidéo](https://www.bilibili.com/video/BV11pmoz6E2A), quelqu’un a fait remarquer qu’avec tout ce que propose Google, on n’arriverait même pas à trouver tous les quotas, alors de là à les épuiser…

J’allais répondre que j’avais quand même bien fouillé. J’avais même parlé de Flow Music !

J’ai relu. Ah oui. Deux lignes.

Justement, il me fallait des animations et de la musique pour l’épisode suivant. J’ai essayé vos suggestions et ajouté ici mes retours et les réponses aux questions les plus fréquentes.


Je suis revenu compléter cet article le 23 décembre. Après l'avoir publié sur [LINUX DO](https://linux.do/t/topic/3396942), j'ai vu des lecteurs le donner directement à leur IA : c'est une très bonne idée aussi.

Pour demander à votre IA de regarder, rendez-vous au [prompt de la fin](#我买的这些东西到底用得上几个).

# Tour d'horizon des avantages

## Gemini Web && Antigravity

Ces deux-là sont sans doute déjà bien connus (rires) : la version web permet de générer des images (Nano Banana 3), des vidéos, de faire du Deep Research, etc., sans oublier Flow pour la génération vidéo dédiée et Gemini Notebook (anciennement NotebookLM) pour organiser ses documents.

- [Gemini](https://gemini.google.com/)
- [Antigravity](https://antigravity.google/)

Parlons rapidement des quotas.

Sur [le site et l’appli Gemini](https://support.google.com/gemini/answer/16275805?hl=zh-Hans), la consommation dépend du modèle, de la complexité de la tâche et de la longueur de la conversation. Le quota se renouvelle toutes les cinq heures jusqu’au plafond hebdomadaire. Voir les limites d’utilisation dans les paramètres.

Même principe pour [Antigravity](https://antigravity.google/docs/plans), alias AGY, avec Pro payant : cinq heures et un plafond hebdomadaire. En plus des modèles Google, on a notamment Claude, mais c’est un petit bonus : à la louche, l’équivalent de 5 $, et à peine 50 $ même avec Ultra 20x.

D’après certaines estimations de la communauté, une semaine de Pro équivaudrait à trois quotas complets de cinq heures, soit environ 120 $.

Dans le terminal, j’utilise surtout le duo Neon-Dragon : Gemini Neon pilote GPT Sol/Astra. Je dis à AGY CLI « Confie l’implémentation à Codex CLI », et il le lance et suit son travail. On peut aussi lui faire modifier son propre mode d’orchestration : Gemini organise, GPT exécute.

Avant l'ère de la 6.3, ce duo était vraiment pratique et permettait en plus d'économiser pas mal de quota ; une fois que Sa Majesté la 6.3 est sortie, plus besoin de tous ces détours (humour).

Quant à laisser Neon modifier les choses lui-même, son front-end n'est franchement pas terrible. J'ai essayé de lui faire écrire des scènes de jeu et, comparé à la rigueur de GPT, il a effectivement beaucoup plus tendance à laisser passer de petites erreurs.

Je préfère donc l'utiliser pour des tâches plus divergentes, comme partenaire de créativité et de sens esthétique.

### Où se cache encore Gemini ?

Certains de ces outils sont accessibles sans Pro. Les fonctions disponibles dépendent du compte et de la région.

Pour préparer la page de présentation d’un jeu, je peux demander au [mode IA de la recherche Google](https://support.google.com/websearch/answer/16011537?hl=zh-Hans) comment font les autres. Une fois quinze onglets ouverts, plutôt que de tout copier, je sélectionne ceux que je veux comparer pour [Gemini dans Chrome](https://support.google.com/chrome/answer/16283624?hl=zh-Hans).

Pour visualiser ma propre page, je peux jouer avec [Stitch](https://stitch.google.com/) de Google Labs. Ça me tente plus que de demander directement à Neon de coder l’interface.

On peut aussi appeler Gemini dans [Gmail, Docs, Sheets et Slides](https://support.google.com/drive/answer/13952129?hl=zh-Hans). Sur téléphone, ce que j’aime avec [Gemini Live](https://support.google.com/gemini/answer/15274899?hl=zh-Hans), c’est que si on ne connaît même pas le nom d’un objet, on peut le montrer à la caméra.

On m’a aussi parlé de Gemini Agent. Je n’y ai pas encore accès, j’en reparlerai quand j’aurai pu le faire travailler.

D’après un commentaire, chacun de ces services aurait son propre quota. J’ai trouvé les limites de chacun, mais aucun tableau qui détaille ce qui est débité où. Il faut dire que chez Google, il y en a partout !

Une certitude : depuis le 18 juin 2026, [l’ancien Gemini CLI](https://github.com/google-gemini/gemini-cli/discussions/28017) ne traite plus les requêtes des particuliers en gratuit, Pro ou Ultra. Pour utiliser son abonnement dans le terminal, il faut passer par Antigravity CLI. Avec sa propre clé API, c’est autre chose.

### Ultra et les applications tierces

Avec Ultra, on peut se connecter via Google dans les clients compatibles comme Hermes, OpenClaw et OpenCode pour utiliser Gemini. Rien à voir avec un proxy inverse utilisant vos identifiants AGY, qui peut vous valoir une suspension d’AGY.

Bon, et pour Pro, c’est quand la connexion aux applis tierces ?

[FAQ officielle d'Antigravity](https://antigravity.google/docs/faq/)

## Google Colab && Kaggle

Voici maintenant deux services que beaucoup de personnes paient sans doute avec leur abonnement sans jamais les avoir utilisés.

- [Google Colab](https://colab.research.google.com/)
- [Kaggle](https://www.kaggle.com/)

Ce sont tous les deux des plateformes de calcul dans le cloud appartenant à Google, qui permettent d'exécuter directement du code Python dans le navigateur en profitant de GPU et de TPU fournis par Google.

En clair, si la carte graphique de votre ordinateur est un peu juste, ou si vous n'avez pas envie de laisser votre machine tourner non-stop sur une tâche, vous pouvez très bien envoyer tout ça tourner là-bas.

### Google Colab

En septembre 2026, Google a commencé à intégrer les avantages payants de Colab aux abonnements Google AI. Voici les dotations mensuelles.

|Abonnement|Unités de calcul mensuelles|
|---|---|
|[Google AI Plus](https://support.google.com/googleone/answer/16882689?hl=en)|50 CU|
|[Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en)|200 CU|
|[Google AI Ultra](https://support.google.com/googleone/answer/16286513?hl=en)|1 000 ou 2 000 CU selon la formule|

Une personne au [commentaire 71](https://linux.do/t/topic/3396942/71) indique 2 500 CU pour Ultra. J'avais répondu que ma recherche était peut-être erronée, puis j'ai rouvert les liens du tableau : Google indique toujours 1 000 ou 2 000.

Je laisse donc le tableau ainsi pour l'instant. Si vous avez Ultra et pouvez vérifier le montant nouvellement crédité chaque mois, indiquez aussi votre formule : le solde peut inclure des unités inutilisées du mois précédent.

CU signifie *Compute Unit*, c'est-à-dire unité de calcul. Comme chaque GPU consomme un nombre différent de CU par heure, 200 CU ne veulent pas dire 200 heures.

Vous pouvez consulter le taux de consommation horaire exact une fois connecté à un environnement d'exécution.

Par exemple, si un environnement consomme 2 CU par heure, alors 200 CU correspondent à 100 heures d'exécution.

On m’a demandé pourquoi je parlais d’un versement mensuel alors que Gemini parlait de 90 jours.

**On reçoit des unités tous les mois. Les 90 jours, c’est leur durée de validité.** La [FAQ de Colab](https://research.google.com/colaboratory/faq.html) précise que l’échéance mensuelle dépend de la date d’activation ; la [page des tarifs](https://colab.research.google.com/signup) indique quand les unités expirent. Pas besoin de tout dépenser avant la fin du mois ni d’attendre trois mois pour le prochain versement.

Pro mais 0 CU ? Vérifiez le compte en haut à droite de Colab, puis Paramètres → Abonnement. Les essais gratuits Google One sont exclus. En famille, regardez le compte du responsable. Il faut aussi que Colab payant soit disponible dans votre région. Avoir accès à Gemini ne suffit pas.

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

Puisqu’il existe un [CLI Colab](https://github.com/googlecolab/google-colab-cli), pourquoi ne pas laisser l’agent local demander la machine ? Le CLI officiel prend en charge Linux et macOS. Sous Windows, j’utilise WSL.

Après installation, `colab usage` affiche le solde et la consommation horaire. Quand vous avez quelque chose à exécuter, demandez une machine :

```bash
colab new -s demo --gpu T4
colab status -s demo
```

Le T4 est le modèle demandé, sous réserve de disponibilité. Récupérez vos résultats avant de libérer la machine avec `colab stop -s demo`.

On m’a conseillé le [serveur MCP Colab communautaire](https://github.com/amgallego8/Colab-MCP). Pour travailler cellule par cellule avec l’IA dans un notebook, essayez [l’officiel](https://github.com/googlecolab/colab-mcp). Moi, je voulais écrire un script en local, l’envoyer tourner là-bas et récupérer les fichiers. La version communautaire appelle directement le CLI, pile ce qu’il me fallait.

Pour l’animation, je comptais détourer la main qui tient le stylo afin que le trait ajouté passe derrière. MCP connecté, solde vérifié… et j’ai changé de prise. Plus besoin de détourage.

Bilan de la mission confiée à l’IA sur Colab : regarder combien de calcul il me restait. Pas un seul GPU démarré.

J'ai ensuite vu [un lecteur](https://linux.do/t/topic/3396942/73) qui avait déjà obtenu une A100 et y faisait tourner Qwen.

Bien entendu, Colab n'est pas un VPS : n'espérez pas y héberger durablement un site web, un proxy ou un quelconque service censé rester en ligne 24 h/24. Les environnements ont une durée de vie limitée, alors pensez à sauvegarder vos données importantes à temps.

### Kaggle

Là, c'est encore plus intéressant, car même sans avoir acheté Google AI Pro, vous pouvez profiter de la puissance de calcul gratuite de Kaggle.

Voici les options que je voyais souvent sur Kaggle. Pour savoir ce qui est disponible, consultez la liste Accelerator du notebook.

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

Dans un notebook Kaggle, on peut passer par File → Link to Colab pour lier son abonnement Colab, et les heures offertes en bonus ne consomment pas les CU de Colab.

Selon un commentaire, en se connectant à Kaggle avec Google AI Pro, on passerait de 30 à 45 heures de GPU par semaine.

Les 15 heures supplémentaires correspondent bien. Mais [l'annonce de Kaggle](https://www.kaggle.com/blog/level-up-your-compute-more-gpu-hours-on-kaggle-wit) mentionne les abonnements Colab Pro et Pro+ souscrits séparément. Je n'ai acheté que Google AI Pro et j'ai vérifié avec le compte administrateur de mon groupe familial : chez moi, ces 15 heures ne se sont pas ajoutées. Voici mon quota :
![[Pasted image 20261219165753.png]]
Pour ceux qui ne veulent pas dépenser d'argent, autant commencer par explorer Kaggle, et ne se tourner vers la puissance payante de Colab que si cela ne suffit plus.

## Google AI Studio && Google Cloud

- [Google AI Studio](https://aistudio.google.com/)
- [Google Cloud](https://console.cloud.google.com/)

Si le Gemini de l'interface web fait parfois un peu idiot, le vrai Gemini intelligent est ici, dans AI Studio : franchement, c'est là que discuter est vraiment agréable.

On peut aussi y ajuster les différents paramètres du modèle, définir un System Prompt, tester les sorties structurées, essayer les entrées multimodales et construire ses propres applications IA.

On peut également y récupérer une clé API Gemini pour intégrer Gemini dans ses propres programmes. Le quota de la clé gratuite reste toutefois minuscule ; une fois la facturation activée, les limites deviennent nettement plus confortables.

[Le plafond quotidien plus élevé de Pro dans le Playground d’AI Studio](https://discuss.ai.google.dev/t/daily-usage-limits-for-models-in-ai-studio/185935) concerne surtout le quota gratuit. Si vous associez une clé API à votre conversation ou l’utilisez dans votre programme, les quotas et la facturation du projet auquel elle appartient s’appliquent.

### Est-ce utilisable à Hong Kong ?

J'avais indiqué que Hong Kong n'apparaissait pas dans la [liste des régions d'AI Studio et de l'API Gemini](https://ai.google.dev/gemini-api/docs/available-regions).

Puis [un lecteur au commentaire 59](https://linux.do/t/topic/3396942/59) a expliqué avoir utilisé les deux avec un compte de Hong Kong et prépayé 100 dollars hongkongais, mais son compte avait été ouvert assez tôt.

En y repensant, j'avais moi-même obtenu des crédits GCP avec un compte secondaire de Hong Kong !

Je peux donc confirmer que c'est possible.

En revanche, à l'époque, mes crédits de Hong Kong ne pouvaient faire tourner que 3.8 Flash, pas Gemini 4 : cela ressemble à une restriction régionale.

C'était avant l'ouverture d'AGY à Hong Kong ; la situation a peut-être changé depuis.

### Les 10 $ mensuels permettent-ils d’utiliser les modèles ?

Oui. J’avais même répondu que les crédits ne le permettaient pas. On m’a tout de suite rappelé que ça dépendait des crédits !

- Pour les comptes de facturation ouverts après le 2 mars 2026, les [300 dollars de crédit d'essai Google Cloud](https://ai.google.dev/gemini-api/docs/billing#cloud-credits) ne couvrent pas l'API Gemini ni AI Studio.
- Les **10 $ mensuels du Google Developer Program** inclus avec Google AI Pro couvrent les usages admissibles de l’API Gemini et d’autres services Google Cloud.

Sur la [page des avantages développeur](https://me.developers.google.com/benefits), choisissez un compte Cloud Billing. Si vous activez l’avantage le 15, rendez-vous le 15 du mois suivant. Inutile de vous lever à l’aube le 1er pour voir si Google a payé.

Selon la [FAQ](https://developers.google.com/profile/help/benefits), chaque versement est valable un an. Cochez `Always use this billing account` pour créditer automatiquement ce compte les mois suivants. Sinon, il faudra réclamer les crédits chaque mois. Une fois affectés, ils ne sont plus transférables.

### Si c’est offert, pourquoi avancer de l’argent ?

Sur mon compte japonais, j'avais le choix entre 800 et 5 000 yens. Certains lecteurs ont vu 5 dollars, d'autres 50.

**Prepay : paiement anticipé**

L'argent que vous versez constitue le [solde prépayé de l'API Gemini](https://ai.google.dev/gemini-api/docs/billing#cloud-credits-prepay). Tant qu'il est positif, les crédits promotionnels couvrent d'abord les usages admissibles. S'il est à zéro, les 10 dollars de crédit ne suffisent pas.

Ce versement est généralement non remboursable : fermer un compte prépayé fait perdre le solde restant. Exception : après un passage admissible de Prepay à Postpay, le solde est remboursé sur le moyen de paiement initial.

**Postpay : paiement après utilisation**

Certains comptes exigent aussi un versement de vérification à l'activation. Le montant dépend de la région, de la devise, du moyen de paiement et des contrôles de risque. Il peut servir à payer les factures ; la partie inutilisée peut être remboursée sur demande ou à la fermeture du compte de facturation. Je l'ai fait à l'époque où le montant était de 10 dollars.

Attention toutefois à ne pas le faire rembourser juste après l'activation : [Google précise](https://docs.cloud.google.com/billing/docs/how-to/payment-methods) que si les paiements effectifs n'atteignent pas encore le seuil de vérification, un remboursement peut rendre le compte à nouveau inadmissible, voire entraîner sa restriction ou sa fermeture.

### Peut-on utiliser une carte de Chine continentale ?

Oui : j'ai utilisé une Mastercard 2233 de Bank of China pour mon achat du Black Friday et le prépaiement. [Un autre lecteur](https://linux.do/t/topic/3396942/45) a utilisé une Mastercard de China Merchants Bank, après plusieurs essais.

J'avais dit qu'une Visa ou une Mastercard suffisait ; c'était trop catégorique. Que ma carte passe ne garantit pas que la vôtre passera. Essayez d'abord celle que vous avez : inutile de faire un voyage à Hong Kong juste pour 10 dollars (rire).

Si vous comptiez y aller de toute façon, voici [[first-hong-kong|mon récit d'ouverture de cartes à Hong Kong]].

### Et pour prolonger la vie d’AGY ?

Oui, mais vérifiez d’abord à quel projet appartient votre clé et si le projet est lié au compte de facturation qui a reçu les crédits.

[AGY accepte votre propre clé API Gemini](https://antigravity.google/docs/plans) pour les conversations locales. Au [tarif de l’API Gemini](https://ai.google.dev/gemini-api/docs/pricing), une fois les crédits épuisés, vous risquez de payer de votre poche. Les 10 $ ne rajoutent pas automatiquement une barre de vie à AGY tous les mois.

Je commencerais par un petit message. Attendez de voir la consommation et la déduction sur la facture avant de lâcher l’agent. Une simple [alerte budgétaire](https://docs.cloud.google.com/billing/docs/how-to/budgets) vous préviendra à 10 $, sans rien arrêter.

On m’a rappelé que Google Cloud permet aussi de lancer des machines avec [gcloud](https://cloud.google.com/sdk/docs/overview) ou une API. C’est facturé au projet cloud, indépendamment des 200 CU Colab. Même avec un [quota GPU](https://docs.cloud.google.com/compute/resource-usage), encore faut-il qu’une carte soit disponible dans le centre de données.

### Un VPS est-il inclus aussi ?

La question au [commentaire 56](https://linux.do/t/topic/3396942/56) me l'a rappelé : j'ai expliqué comment sauvegarder mon serveur sur le stockage Google, mais oublié la petite machine de Google !

Comme Kaggle, l'offre est accessible sans Pro : c'est le [niveau gratuit de Google Cloud](https://cloud.google.com/free/docs/free-cloud-features), avec un compte de facturation valide.

Dans Compute Engine, choisissez une `e2-micro` standard en Oregon `us-west1`, dans l'Iowa `us-central1` ou en Caroline du Sud `us-east1`. Les heures gratuites cumulées sur ces trois régions suffisent à faire tourner une machine pendant un mois.

Elles sont cumulées : ne lancez pas une machine dans chaque région (rire).

Il y a aussi 30 Go-mois de disque persistant standard par mois, soit environ un disque standard de 30 Go pendant un mois : vérifiez bien le type de disque. Le trafic sortant d'Amérique du Nord ne comprend qu'1 Go gratuit par mois, hors trafic vers la Chine et l'Australie.

Pourquoi recevoir quand même une facture de plus de 3 dollars après avoir laissé une seule machine inactive tout le mois ?

Vous lui avez peut-être attribué une [IPv4 publique](https://cloud.google.com/vpc/network-pricing). Celle d'une VM ordinaire coûte 0,005 dollar par heure, avec une heure gratuite par compte et par mois. Sur 30 jours, l'IP seule revient à environ 3,60 dollars.

Cela peut convenir à un petit projet ; pour faire tourner des modèles, remontez plutôt à Colab : cette machine n'a pas de GPU.

## Google Flow && Flow Music

- [Google Flow](https://labs.google/fx/tools/flow)
- [Google Flow Music](https://www.flowmusic.app/)

### Réussir l’image avant de payer pour l’animer

Ma méthode : demander à AGY de décrire précisément la scène et l'action du personnage, puis utiliser ce prompt dans Gemini sur le Web ou Flow pour générer l'image.

Quelqu’un disait que les images étaient gratuites dans Flow. Quelqu’un d’autre avait pourtant atteint une limite quotidienne.

J’ai vérifié. Les deux avaient raison.

[Générer et agrandir des images dans Flow coûte actuellement zéro crédit](https://support.google.com/flow/answer/16729550?hl=en), avec un plafond par modèle. Sur Pro, Nano Banana 3 permet jusqu’à 150 images natives en 1K ou 75 en 2K par jour. Les 24 heures démarrent à la première génération sur le modèle ou le quota partagé. N’attendez pas minuit.

La vidéo utilise des [crédits Flow](https://support.google.com/flow/answer/16526234?hl=en) distincts : 50 par jour, plus 1 000 par mois avec Pro. Une animation de huit secondes en 720p avec Veo 3.1 Lite m’a coûté 10 crédits.

À ce tarif, en dépensant tout chaque jour pendant 30 jours, ça ferait 250 clips. Soit 33 minutes et 20 secondes !

Pour le prochain épisode animé du blog, j'ai demandé à 6.3 Astra de m'aider à écrire les prompts.

Lors de cette session pour le film, mon solde est passé de 1 040 à 850. Une vidéo n'a pas été téléchargée et plusieurs des 18 restantes n'ont finalement pas été utilisées.

Les 33 minutes et 20 secondes sont donc théoriques : au montage, il faut encore sélectionner quelques secondes parmi chaque séquence (tristesse).

### L’IA peut-elle générer toute une série de vidéos ?

La personne qui m’a conseillé Colab MCP m’a aussi parlé de [gflow-cli](https://github.com/ffroliva/gflow-cli). Il propose un CLI et un serveur MCP pour mettre les plans d’un projet en file d’attente, les envoyer un par un, puis les télécharger.

Contrairement au CLI Colab de Google, c’est un projet communautaire. Le solde s’affichait bien, mais j’ai arrêté à l’apparition d’une alerte d’activité inhabituelle à l’envoi d’une vidéo. J’ai animé les personnages sur le site de Flow.

Pour la musique, après installation d'une version compatible Flow Music, j'ai réussi à [générer une bande-son en ligne de commande](https://ffroliva.github.io/gflow-cli/docs/USAGE/#gflow-audio-generate). Les morceaux ainsi créés sont accessibles à toute personne disposant du lien.

### Flow Music

Google AI Pro inclut [Flow Music Plus](https://www.flowmusic.app/pricing), soit 10 000 crédits musique par mois, distincts de ceux de la vidéo.

Pour le premier essai, j’avais prévu un morceau pour la séance nocturne devant l’ordinateur, un pour l’énigme du jeu, un pour le déclic. Deux versions de chaque, six pistes, 30 crédits.

Séparément, ça passait bien. Sur ces quelques dizaines de secondes d’animation, je n’entendais plus que les changements de musique.

Et malgré le `no vocals, no lyrics` écrit noir sur blanc, un morceau s’est mis à chanter. Hé, je n’ai même pas encore enregistré ma voix !

## Gemini Notebook (NotebookLM)

- [Gemini Notebook](https://notebook.google/)

Pour les étudiants, cet outil risque de servir bien plus longtemps que pas mal de ceux cités plus haut (humour).

En gros, vous pouvez y balancer tous vos supports de cours, PDF, pages web et autres documents, puis poser des questions dessus, générer des cartes mentales, des résumés audio, etc.

L'offre Pro augmente également le nombre de notebooks autorisés ainsi que le nombre de sources qu'on peut importer dans chacun d'eux.

La personne qui avait passé du temps à obtenir les 10 dollars est [revenue commenter](https://linux.do/t/topic/3396942/50) : Gemini savait qu'elle apprenait l'anglais et lui a recommandé cet outil. Elle a généré un aperçu audio en anglais à partir de ses supports de cours et a trouvé l'expérience plutôt bonne.

Je ne m'en suis pas encore vraiment servi moi-même, mais comme les révisions de fin de semestre approchent, c'est peut-être le moment de le tester avec mes propres cours — je viendrai compléter mon retour d'expérience plus tard.

## Google One && 5 To de stockage cloud

- [Google One](https://one.google.com/)
- [Google Drive](https://drive.google.com/)

Enfin, n'oubliez pas que Google AI Pro est aussi un abonnement Google One.

Les 5 To se répartissent entre Google Drive, Google Photos et Gmail. La [page des avantages Google AI Pro](https://support.google.com/googleone/answer/14534406?hl=en) indique désormais 5 ou 10 To selon la formule.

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

Google Home Premium et Google Health Premium dépendent de la région et des appareils. Le [numéro américain gratuit Google Voice](https://support.google.com/voice/answer/9249103?hl=en) évoqué précédemment existe sans abonnement Pro.

[Comparatif des avantages des abonnements Google AI](https://gemini.google/subscriptions/)

## Le groupe familial

On peut ajouter jusqu’à cinq membres de sa famille admissibles vivant dans le même pays ou la même région. Six personnes qui y ont accès, ce n’est pas six fois le quota.

- Vous partagez le stockage Google One, mais vos fichiers ne sont pas automatiquement visibles par les autres.
- [L’aide sur le partage familial](https://support.google.com/googleone/answer/9004015?hl=en) cite Flow et Antigravity : certaines limites valent pour toute la famille. Ne multipliez pas les 1 000 crédits par six.
- [Les unités Colab](https://support.google.com/googleone/answer/14534406?hl=en) vont au responsable du groupe. Les avantages payants du Google Developer Program ne sont pas partagés non plus : les cinq autres ne touchent pas 10 $ chacun.

<a id="我买的这些东西到底用得上几个"></a>

# Parmi ces avantages, lesquels vais-je vraiment utiliser ?

Je peux enfin raconter l'idée du [lecteur au commentaire 41](https://linux.do/t/topic/3396942/41).

Il a donné mon article à Antigravity et demandé à Gemini de croiser son espace de travail et ses conversations précédentes pour voir à quoi chaque avantage pourrait servir dans ses projets.

Il a ensuite activé le crédit de 10 dollars et découvert les aperçus audio de Notebook pour apprendre l'anglais.

Ce que je trouve amusant : si vous me demandez quoi faire de Google AI Pro,

je risque encore de vous recommander d'entraîner une voix sur GPU, alors que Gemini sait déjà que vous apprenez l'anglais.

J'ai donc écrit un prompt dans cet esprit. Donnez-le à l'IA avec laquelle vous discutez le plus : ce n'est pas forcément à Gemini de recommander les produits Google (rire).

<details>
<summary><strong>Cliquez pour découvrir à quoi peut vous servir Google AI Pro</strong></summary>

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

# Pour finir

En écrivant cet article, je me suis moi-même rendu compte qu'il y avait pas mal d'avantages que je n'avais encore jamais utilisés depuis mon achat (j'avoue).

Mais il n'y a aucune raison non plus de se créer du travail exprès juste pour épuiser tous ses quotas.

Après tout, ces outils sont là pour réduire le coût de notre apprentissage, de notre développement et de notre création, pas pour nous rajouter une corvée quotidienne consistant à vider des compteurs.

Savoir quelles ressources on a sous la main, s'en souvenir au moment où l'on en a vraiment besoin et les utiliser à bon escient, je trouve que c'est déjà largement suffisant.
