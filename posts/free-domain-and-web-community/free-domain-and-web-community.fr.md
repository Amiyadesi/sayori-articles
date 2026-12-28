---
title: "Associer un nom de domaine gratuit à son tout nouveau blog et se faire connaître sur les communautés de webmasters"
published: 2026-06-22
created: 2026-06-22
updated: 2026-12-28
lastEdited: 2026-12-28
updateCount: 11
description: "Des sous-domaines gratuits (point sur DNSHE, DigitalPlat DPDNS, is-a.dev, ClouDNS, dynv6) et Cloudflare DNS aux systèmes de commentaires, Travellings, Moe-beian et au Pacte de dix ans. Offrez à votre nouveau blog un domaine, de l'interaction et une chance d'exister sur le web."
image: ""
tags:
  - Tutoriel pratique
  - Création de site et Cloudflare
  - Blog indépendant
  - Avantages étudiants officiels
category: Tutoriels et guides
draft: false
alias: ""
lang: fr
translationKey: posts/free-domain-and-web-community/free-domain-and-web-community
---

Le billet précédent, [[astro-mizuki-blog-from-zero|Créer un blog épuré avec Sayori Lite]], présentait GitHub, Cloudflare Pages et le flux d'écriture facultatif sous Obsidian.

Une fois configuré, l'adresse par défaut ressemble généralement à ça :

```text
https://你的项目名.pages.dev
```

C'est fonctionnel, mais on sent qu'il manque un petit quelque chose.

Maintenant que le blog est en place, l'étape logique suivante consiste à lui trouver un nom de domaine digne de ce nom, puis à aller se montrer un peu sur les communautés de webmasters. Pas pour faire exploser le compteur de visites tout de suite, mais plutôt pour que ce site passe du statut de "simple projet local sur ma bécane" à celui de "petit coin de réseau avec sa propre adresse".

## Un domaine gratuit pour commencer (point de situation en décembre 2026)

Si vous n'avez pas envie d'acheter un domaine pour le moment, vous pouvez commencer à vous faire la main avec un sous-domaine gratuit.

Auparavant, j'utilisais pas mal DNSHE :

[https://my.dnshe.com/](https://my.dnshe.com/)

![[Pasted image 20260623151351.png]]

Cependant, en y jetant un œil en décembre 2026, la situation a un peu évolué chez DNSHE : l'offre de base gratuite est toujours là, mais le quota gratuit pour les nouveaux comptes a été réduit à environ 3 domaines. De plus, il y a désormais une règle de renouvellement manuel tous les 180 jours sous peine de suppression, et le tableau de bord propose une option payante pour obtenir un domaine "à vie" ainsi que certaines extensions premium payantes. C'est toujours très bien pour s'entraîner, mais n'espérez plus la gratuité totale et éternelle sans aucune maintenance comme à l'époque.

Si vous trouvez les règles de DNSHE trop contraignantes ou si vous cherchez simplement des alternatives solides, voici quelques options bien établies dans la communauté :

- **DigitalPlat (comme `dpdns.org`)** : Un projet de sous-domaines gratuits très populaire ces deux dernières années. Leurs extensions sont inscrites dans la Public Suffix List (PSL), ce qui vous permet de changer directement les NS pour déléguer la gestion à Cloudflare et y héberger votre blog. `.us.kg`, que tout le monde adorait auparavant, est devenu plus restrictif à cause des abus, mais son alternative `dpdns.org` fonctionne à merveille. L'inscription se fait simplement via une authentification GitHub.
- **is-a.dev (`你的名字.is-a.dev`)** : Un service de domaines gratuits et open-source destiné aux développeurs. Tout se gère via des Pull Requests sur GitHub pour les demandes et les modifications de DNS. C'est parfait pour héberger un blog technique ou un portfolio personnel, avec un petit côté "geek" très sympa.
- **ClouDNS (extensions gratuites comme `cloudns.net`)** : Un fournisseur DNS historique. L'offre gratuite comprend des sous-domaines et une gestion complète de la zone DNS. Sa grande force est sa stabilité (peu de risques de fermeture soudaine). Les extensions sont un peu longues, mais c'est idéal pour du DNS de secours ou des services auto-hébergés.
- **dynv6 (`*.dynv6.net`)** : Un service de DDNS gratuit historique. À privilégier si vous avez un routeur, un NAS ou de petits services sur IP dynamique chez vous.

Pour ma part, je préfère toujours choisir des extensions qui permettent de modifier directement les serveurs de noms (NS) pour les lier à Cloudflare (comme `dpdns.org` ou `cc.cd`).

![[Pasted image 20260622231201.png]]

Un domaine gratuit est parfait pour :

- Associer un domaine personnalisé à un blog hébergé sur Cloudflare Pages
- Apprendre le fonctionnement des enregistrements DNS
- Apprendre à utiliser Cloudflare pour la gestion de domaine
- Préparer des sous-domaines pour de futurs services auto-hébergés

Mais il n'est pas adapté pour :

- Des projets commerciaux à long terme
- Le domaine principal d'une adresse e-mail importante
- Un point d'entrée pour une marque que vous ne pouvez pas vous permettre de perdre
- Les projets pour lesquels vous refusez catégoriquement de subir le moindre risque de changement de règles

## Codes de parrainage DNSHE

DNSHE propose un système d'entraide (parrainage) pour s'entre-aider à obtenir des sous-domaines avec une validité plus longue.

Je pose quelques codes ici, j'en ajouterai d'autres plus tard si nécessaire :

```text
VJC8UQYTPK
GHGMEUGWXA
VVN9QFPEUL
UUJ22RXYDC
G4HPCNW7R4
```

Si vous voulez simplement faire un test temporaire, pas la peine de viser le "à vie" à tout prix. Prenez n'importe quel domaine fonctionnel, le plus important est de bien comprendre l'ensemble du processus.

## Les domaines gratuits officiels du GitHub Student Developer Pack

Si vous disposez d'une adresse e-mail étudiante et que vous avez validé le [GitHub Student Developer Pack](https://education.github.com/pack), vous pouvez également récupérer deux offres officielles de noms de domaine de premier niveau (TLD) gratuits la première année :

- **Namecheap** : Offre l'enregistrement gratuit d'un domaine de premier niveau en `.me` pour la première année, ainsi qu'un certificat SSL d'un an.
- **Name.com** : Offre un domaine gratuit la première année parmi une sélection d'extensions. Les extensions disponibles et les tarifs de renouvellement sont indiqués lors de la validation du panier.

Attention toutefois : ces domaines de premier niveau ne sont gratuits que la première année. Le renouvellement passe au plein tarif l'année suivante. Si vous ne voulez pas lier de carte bancaire ou vous soucier des renouvellements payants, les solutions gratuites présentées ci-dessus feront largement l'affaire.

## Associer le domaine à Cloudflare

Le rôle de DNS, Pages et Tunnel est détaillé dans le [[cloudflare-free-tier-developer-guide|Tutoriel sur l'offre gratuite de Cloudflare]]. Pour le moment, concentrons-nous sur l'association du domaine.

Once your domain is in pocket, the next step is to connect it to Cloudflare.

La procédure classique est la suivante :

1. Ajouter un site dans votre console Cloudflare
2. Modifier les serveurs de noms (NS) du domaine chez votre registraire pour pointer vers Cloudflare
3. Attendre la propagation DNS
4. Aller dans les paramètres de votre projet Cloudflare Pages pour y ajouter le domaine personnalisé
5. Ajouter l'enregistrement CNAME demandé par Pages ou laisser Cloudflare s'occuper de la configuration automatique

Si vous utilisez un sous-domaine gratuit, vérifiez d'abord s'il permet de modifier les serveurs de noms (NS). Si ce n'est pas le cas, vous devrez configurer manuellement vos enregistrements DNS sur la plateforme d'origine, ou choisir un autre sous-domaine plus adapté à une intégration avec Cloudflare.

Pas de précipitation ici : la propagation DNS peut prendre un peu de temps. Assurez-vous de savoir précisément vers quoi doivent pointer votre domaine racine et vos sous-domaines (comme `www`), pour éviter de vous emmêler les pinceaux en cours de route.

## Réserver des sous-domaines pour l'auto-hébergement

Si vous prévoyez d'utiliser plus tard un serveur étudiant de type 2 vCPU / 2 Go de RAM, c'est le bon moment pour planifier vos sous-domaines :

```text
vault.example.cc.cd  -> Vaultwarden
notes.example.cc.cd  -> Fast Note Sync
ntfy.example.cc.cd   -> ntfy
status.example.cc.cd -> Gatus
```

Évitez de tout entasser sous le domaine racine.

Un domaine, c'est comme une adresse postale. Plus c'est clair et ordonné, plus il sera facile de déménager, migrer, configurer un reverse proxy ou désactiver un service par la suite.

Pour avoir une idée de ce qu'on peut faire sur un serveur, consultez ce guide complet :

[[2c2g-server-service-index|Que faire avec un VPS étudiant 2 vCPU / 2 Go : évitez de saturer votre petite machine]]

## Domaine gratuit ou payant : comment choisir ?

Voici ma vision des choses :

Le domaine gratuit est idéal pour :

- Débuter un blog
- Découvrir le DNS
- Rédiger des tutoriels
- Tester Cloudflare Pages
- Expérimenter l'auto-hébergement

Le domaine payant s'impose pour :

- Un blog que vous comptez tenir sur le long terme
- Créer une adresse e-mail professionnelle ou principale
- Afficher votre lien sur votre avatar, vos cartes de visite ou dans la description de vos vidéos

Ce n'est pas que les domaines gratuits soient inférieurs, c'est simplement que sur un projet sérieux et durable, la perspective d'une migration fastidieuse plus tard est toujours pénible.

Si vous êtes sûr et certain de vouloir écrire sur ce blog pendant un bon moment, investir dans un nom de domaine qui vous plaît en vaut vraiment la peine. C'est votre projet perso, vous avez bien le droit de vous faire plaisir ! Un nom qu'on adore, ça motive d'autant plus à faire vivre son site.

# Faire ses premiers pas dans la communauté des webmasters

Once your domain is set up, you can take a look at some webmaster communities.

L'idée n'est pas d'y aller pour spammer sa pub, mais de s'immerger dans un écosystème actif où d'autres personnes continuent d'écrire. Le plus grand piège d'un blog indépendant, c'est de finir par écrire tout seul dans son coin. Regarder de temps en temps comment les autres rédigent, personnalisent leur design ou s'échangent des liens redonne un vrai coup de boost.

## Travellings (开往)

Travellings est un projet de relais de liens amicaux :

[https://www.travellings.cn/](https://www.travellings.cn/)

Le concept est très sympa : vous placez un bouton "Travellings" sur votre site, et lorsqu'un visiteur clique dessus, il est redirigé au hasard vers un autre blog indépendant inscrit au programme.

Instructions d'inscription :

[https://www.travellings.cn/docs/join.html](https://www.travellings.cn/docs/join.html)

À réserver aux blogs qui ont déjà un minimum de contenu.

Évitez de postuler si votre page d'accueil est encore désespérément vide. Rédigez d'abord quelques articles pour que les personnes qui atterrissent chez vous aient vraiment quelque chose à lire.

## Moe-beian (萌备)

Moe-beian est un système de "déclaration ICP" fictif axé sur la culture ACG (Anime, Comic, Games) :

[https://icp.gov.moe/](https://icp.gov.moe/)

Page d'inscription :

[https://icp.gov.moe/join.php](https://icp.gov.moe/join.php)

Attention, il ne s'agit pas de la déclaration ICP officielle des autorités chinoises. C'est plutôt un clin d'œil humoristique et un badge communautaire partagé entre sites persos et amateurs d'univers otaku/alternatif.

La page d'inscription exige certains critères : pas d'activité commerciale ou illégale, un site qui n'est pas une coquille vide, l'activation du HTTPS, et un hébergement stable dans le temps.

Si le style de votre blog s'y prête, vous pouvez demander un numéro Moe-beian à afficher en pied de page. Ça ne sert techniquement à rien, mais ça donne ce petit cachet typique des blogs indépendants amateurs.

## Le Pacte de dix ans (十年之约)

Le "Pacte de dix ans" :

[https://www.foreverblog.cn/](https://www.foreverblog.cn/)

Le principe est un engagement fort : s'engager à ne pas fermer son blog pendant au moins dix ans à compter de l'inscription, tout en maintenant des mises à jour régulières.

Ça fait un peu romanesque ou "chūnibyō", mais j'aime beaucoup cette philosophie.

Cependant, il faut un an d'ancienneté pour pouvoir postuler. Il va donc falloir être patient. Mais si votre site passe le cap de sa première année, ça vaut vraiment le coup de tenter l'expérience, ahah !

## Jiu Chan (揪蝉)

Jiu Chan :

[https://hi.jiuchan.org/docs](https://hi.jiuchan.org/docs)

Il s'agit d'un annuaire de sites personnels qui propose des visites aléatoires, un peu comme une boîte à surprises pour découvrir des blogs indépendants.

Si vous avez déjà publié quelques articles intéressants, jetez un œil à leurs conditions d'intégration. Pour un jeune site, l'intérêt n'est pas d'obtenir un trafic massif d'un coup, mais de permettre aux internautes de rebondir de site en site et de finir par tomber sur le vôtre.

# BlogFinder

[BlogFinder - Découvrez d'excellents blogs personnels](https://bf.zzxworld.com/)

## Liste des blogs indépendants chinois

GitHub : [https://github.com/timqian/chinese-independent-blogs](https://github.com/timqian/chinese-independent-blogs)

Ce dépôt répertorie des blogs indépendants en langue chinoise. C'est un index maintenu sur le long terme qui liste l'adresse du site, son flux RSS, une courte description et des tags.

À qui s'adresse-t-il ?

- Aux personnes ayant un blog stable
- Proposant un flux RSS
- Dont le contenu est principalement original (écrit par l'auteur)
- Prêt à être indexé publiquement

De nos jours, peu de gens s'abonnent activement aux blogs ; la plupart consomment ce que les algorithmes des grandes plateformes décident de leur pousser sous le nez. Cette liste de blogs indépendants a le mérite de préserver une méthode certes ancienne, mais ô combien précieuse : je m'abonne à ce qui me plaît.

Si vous souhaitez soumettre votre site, commencez par préparer ces éléments :

```text
站名
站点 URL
RSS URL
一句话介绍
主题标签
```


# D'autres pistes pour obtenir un domaine gratuit

DNSHE n'est pas l'unique option. Voici quelques autres solutions que j'ai croisées :

[Liste des domaines gratuits actuels pouvant être gérés par Cloudflare](https://www.nodeloc.com/t/topic/70964?u=amiya_desi)

[https://domain.stackryze.com/](https://domain.stackryze.com/) Petit conseil : il est possible d'enregistrer jusqu'à quatre domaines, mais pour le moment, seuls les domaines en .in et .cc peuvent être rattachés à Cloudflare.

Un sujet très utile sur nodeloc qui rassemble pas mal de ces solutions.

### Le domaine fourni par GitHub Pages

Si vous ne voulez pas vous embêter avec un service de domaine pour le moment, GitHub Pages vous en fournit un d'office :

```text
你的用户名.github.io
```

Cloudflare Pages en propose un également :

```text
你的项目名.pages.dev
```

Techniquement, ce ne sont pas "vos" domaines, mais ils font largement l'affaire pour publier des articles et présenter vos projets. Vous aurez tout le temps d'acheter un vrai domaine plus tard.

## Ajouter un espace commentaires sur son blog

Comme promis dans le précédent billet, faisons un point sur les solutions de commentaires.

Un blog sans commentaires peut très bien vivre. Mais si vous rédigez des tutoriels ou partagez vos retours d'expérience et vos galères, recevoir de temps en temps un "Merci, ça m'a débloqué !" ou un "J'ai un résultat différent à l'étape 3" facilite grandement l'apprentissage et l'entraide. Et puis, un espace commentaires reste beaucoup plus simple et convivial pour récolter des retours qu'un formulaire de contact ou un e-mail.

Voici les systèmes de commentaires que je trouve les plus adaptés pour un blog statique personnel :

### Twikoo

[https://twikoo.js.org/](https://twikoo.js.org/)

GitHub : [https://github.com/twikoojs/twikoo](https://github.com/twikoojs/twikoo)

Twikoo est très populaire dans la communauté des blogueurs indépendants chinois. Il permet les commentaires anonymes, l'envoi de notifications par e-mail, la gestion des émojis et dispose d'un panneau d'administration.

Il existe de nombreuses manières de l'héberger : Vercel, Netlify, fonctions cloud ou auto-hébergé avec Docker. Pour les étudiants, un déploiement gratuit sur Vercel est de loin l'option la plus simple.

Points forts :

- Une communauté active et une documentation bien fournie
- Un coût d'hébergement qui peut être totalement nul
- Un espace d'administration pour valider, supprimer et répondre aux messages
- Notifications par e-mail et via WeChat prises en charge

Points faibles :

- Nécessite de choisir et configurer une base de données (comme une offre gratuite MongoDB Atlas, Vercel KV ou du self-hosted)
- Si vous passez par une base de données tierce gratuite, vos données ne sont pas entièrement stockées chez vous

### Giscus

[https://giscus.app/](https://giscus.app/)

GitHub : [https://github.com/giscus/giscus](https://github.com/giscus/giscus)

Giscus s'appuie sur l'outil GitHub Discussions pour stocker et afficher les commentaires. Les visiteurs doivent se connecter avec un compte GitHub pour pouvoir participer.

Points forts :

- Les données sont conservées directement dans votre propre dépôt GitHub
- Aucun hébergement supplémentaire à prévoir
- Idéal pour un blog technique où le public cible possède déjà un compte GitHub
- Prise en charge native du Markdown et de la coloration syntaxique

Points faibles :

- Connexion GitHub obligatoire
- Un public moins technique n'aura pas forcément envie de s'inscrire sur GitHub juste pour laisser un mot
- Les commentaires sont étroitement liés à votre dépôt ; si vous changez de projet, il faudra faire une migration

### Artalk

[https://artalk.js.org/](https://artalk.js.org/)

GitHub : [https://github.com/ArtalkJS/Artalk](https://github.com/ArtalkJS/Artalk)

Artalk est une solution de commentaires auto-hébergée qui nécessite de faire tourner sa propre partie serveur. Si vous possédez déjà un VPS (2 vCPU / 2 Go), vous pouvez facilement la déployer avec Docker.

Points forts :

- Maîtrise totale de vos données
- Gestion multisite centralisée
- Fonctionnalités complètes : notifications e-mail et Telegram, système de captcha, interface d'administration

Points faibles :

- Nécessite de posséder son propre serveur
- Un service supplémentaire à surveiller, sauvegarder et mettre à jour
- Attention à la consommation de mémoire si vous commencez à accumuler les applications sur un serveur modeste

### Mon avis sur la question

Si vous débutez tout juste et que vous n'avez pas de serveur, je vous conseille de tester d'abord Giscus ou Twikoo (déployé sur Vercel).

Si vous avez déjà votre propre machine et que votre lectorat ne se limite pas aux développeurs, Artalk est une excellente option.

Et si vous n'avez pas envie de vous en soucier pour le moment, c'est tout à fait compréhensible. Concentrez-vous d'abord sur la rédaction, vous aurez tout le temps de mettre ça en place quand vous commencerez à avoir des lecteurs réguliers. Après tout, l'âme d'un blog, c'est son contenu, pas son espace commentaires.

## Où d'autre afficher le lien de son blog ?

- Page de liens d'amitié : proposez des échanges de liens à des blogueurs traitant de thèmes similaires.
- Profil GitHub : ajoutez l'adresse sur votre page de profil.
- Descriptions de vidéos (Bilibili, YouTube, Xiaohongshu...) : liez vos articles écrits en complément de vos vidéos tutoriels.
- Signatures de forums (Linux DO, V2EX, etc.) : à utiliser en respectant scrupuleusement les règles communautaires pour éviter le spam.
- Fichiers README de projets open-source : si le projet est lié au sujet de l'article, n'hésitez pas à l'intégrer aux documentations.

Multiplier les passerelles vers votre site est le meilleur moyen d'aider les gens à venir le découvrir.

## Statistiques de visite : savoir si quelqu'un passe par là

Une fois le domaine configuré et les premiers liens partagés, une question légitime va vite se poser : y a-t-il vraiment du monde qui me lit ?

Quelques alternatives légères aux outils classiques :

- **Umami** : [https://umami.is/](https://umami.is/), hébergeable soi-même ou utilisable via leur offre gratuite officielle. L'interface est très épurée et vous gardez le contrôle de vos données.
- **Cloudflare Web Analytics** : Si vous utilisez déjà Cloudflare, leur outil d'analyse intégré est gratuit, ne nécessite d'ajouter aucun script sur votre site et se consulte directement sur votre tableau de bord.
- **Plausible** : [https://plausible.io/](https://plausible.io/), principalement payant mais peut être auto-hébergé.
- **Ne rien installer du tout** : C'est une option tout à fait viable. Un blog personnel n'est pas un site e-commerce, on peut très bien vivre sans consulter les chiffres.

Mon conseil actuel : commencez par Cloudflare Web Analytics (puisque vous utilisez probablement déjà leurs services). Si vous finissez par vous sentir trop limité, vous pourrez toujours envisager une migration vers Umami.

Évitez de rafraîchir vos statistiques toutes les cinq minutes. Écrire des billets intéressants sera toujours plus constructif que d'analyser des courbes.

## Le mot de la fin

Quand on vient de lancer son blog, inutile de viser la perfection absolue dès le premier jour.

Contentez-vous d'un domaine gratuit pour l'instant, configurez Cloudflare pour que tout fonctionne, inscrivez-vous tranquillement sur les annuaires, et repoussez l'installation des commentaires à plus tard.

Ce qui compte vraiment, c'est de continuer à écrire.

Un nom de domaine, un badge Moe-beian, des liens d'amitié, un bouton Travellings ou un espace commentaires ne sont que de petites décorations pour donner au blog son allure de "site web". Mais ce sont vos articles, et eux seuls, qui lui donneront sa véritable raison d'être.
