---
title: "Guide officiel des avantages étudiants avec adresse e-mail académique en Chine : GitHub Student Pack, JetBrains, Azure et Alibaba Cloud"
published: 2026-06-27
created: 2026-06-27
updated: 2026-12-28
lastEdited: 2026-12-28
majorUpdated: 2026-12-28
updateCount: 14
description: "Un récapitulatif des avantages officiels encore récupérables avec une adresse e-mail académique chinoise (edu.cn) et le GitHub Student Pack (vérifié en décembre 2026). Pour faire la part des choses entre ce qui est accessible directement et ce qui nécessite absolument le pack GitHub, tout en faisant un point sur la vérification de domaine swot, les changements concernant Zed/Cursor/Copilot, les tarifs éducation d'Apple et la nuance Unity/Moteur Tuanjie."
image: ""
tags:
  - Tutoriels pratiques
  - Avantages étudiants officiels
  - E-mail universitaire
  - GitHub
  - Services cloud
category: Tutoriels et guides
draft: false
alias: ""
lang: fr
translationKey: posts/edumails-glados-student-benefits/edumails-glados-student-benefits
---

C’est une réalité assez flagrante : beaucoup d'étudiants arrivent au bout de leurs études sans même savoir qu'ils disposent d'une adresse e-mail académique gratuite.

En Chine, comme tout fonctionne d'habitude par code de validation SMS sur mobile, si on ne bidouille pas trop son PC, on ne sait parfois même pas si on a une adresse e-mail classique (en vrai, si vous utilisez QQ, vous avez d'office une adresse `QQ号@qq.com` sous la main, et vous pouvez d'ailleurs jeter un œil à mon article de vulgarisation [[email-guide|Vulgarisation sur les e-mails]]). Alors de là à aller fouiller sur le portail d'information de son université...

Pourtant, l'immense majorité des universités attribue à chaque étudiant une adresse e-mail `@xxx.edu.cn` via leur site officiel ou leur espace numérique de travail (ENT). Ça sert à recevoir les annonces de la fac, et au passage, à obtenir des licences gratuites pour un tas d'outils de développement et de recherche étrangers.

Pour ma part, j'ai adopté une routine assez simple : d'abord, récupérer l'e-mail de la fac, vérifier si le domaine est propre, puis récupérer les deux indispensables (le GitHub Student Pack et JetBrains). Ensuite, quand on a besoin d'un serveur, d'un stockage cloud ou d'acheter du matos Apple, il suffit de revenir piocher dans la liste selon ses besoins.

Si vous voulez une liste encore plus exhaustive, vous pouvez aller faire un tour sur cet [Aperçu des avantages e-mail académique](https://nav.edumails.cn) compilé par d'autres. Dans cet article, je mélange de deux choses : mes propres retours d'expérience de l'époque où j'en profitais, et un état des lieux tout frais revérifié directement sur les sites officiels.

La première version date du 27 juin 2026, et cette mise à jour a été faite le **25 décembre 2026**. Les offres étudiantes changent très vite, donc cet article ne garantit la situation qu'au jour de ma vérification. Au moment de réclamer vos accès, fiez-vous toujours aux sites officiels et aux pages de paiement du jour J.

La section sur GLaDOS ci-dessous n'est qu'un historique de ce que j'avais obtenu à l'époque, rien ne garantit que l'ancienne formule soit toujours active. Quant aux outils qui ont fermé ou réduit la voilure récemment, comme Zed, Cursor ou Copilot Student Pro, j'ai tout détaillé plus bas.

Cet article sert de portail général. J'ai détaillé la marche à suivre pour chaque outil dans des billets dédiés à côté :

- **Crédits d'IA et gestion de configuration** : [[anyrouter-sharedchat-cc-switch-student-guide|Comment les étudiants peuvent utiliser les crédits d'IA officiels, AnyRouter, SharedChat et cc-switch pour gérer leur environnement de dev]]
- **Serveur Azure au Japon** : [[azure-students-100-credit-guide|Récupérer 100 $, lancer un VPS au Japon via le portail web ou PowerShell]]
- **Bon étudiant de 300 CNY chez Alibaba Cloud** : [[aliyun-student-300-voucher-guide|Que peut-on acheter avec le bon étudiant de 300 CNY d'Alibaba Cloud : un guide pour ne pas le gaspiller]]
- **La suite gratuite de Cloudflare** : [[cloudflare-free-tier-developer-guide|Ce que l'offre gratuite de Cloudflare peut faire pour les développeurs : la boîte à outils du grand samaritain du web]]
- **Domaines gratuits et domaines du pack étudiant** : [[free-domain-and-web-community|Associer un nom de domaine gratuit à son nouveau blog, et aller faire coucou sur les communautés de webmasters]]

## Avant de commencer : récupérer son e-mail et vérifier si le domaine de l'école n'est pas banni

Récupérer son adresse e-mail n'a rien de sorcier : il suffit de se rendre sur le portail d'information ou l'ENT de l'école, de chercher « e-mail étudiant » et de l'activer avec son numéro d'étudiant. Au passage, téléchargez et sauvegardez sur votre PC les certificats de scolarité en chinois et en anglais de CHSI (Xuexin). Aujourd'hui, les plateformes étrangères sont devenues très pointilleuses : un simple e-mail de validation ne suffit plus, on vous refuse l'accès d'entrée de jeu et on vous demande souvent de téléverser des justificatifs.

Mais une fois l'e-mail en main, ne vous précipitez pas pour vous inscrire partout. Allez d'abord faire un tour sur le dépôt GitHub [JetBrains/swot](https://github.com/JetBrains/swot) pour vérifier si le suffixe de votre école figure bien dans le [répertoire des universités chinoises edu.cn (lib/domains/cn/edu)](https://github.com/JetBrains/swot/tree/master/lib/domains/cn/edu), et jetez un œil aux [listes noires d'abus (abused.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/abused.txt) et de [désactivation (stoplist.txt)](https://github.com/JetBrains/swot/blob/master/lib/domains/stoplist.txt). Une quantité astronomique d'offres étudiantes à l'étranger utilisent ce dépôt comme liste blanche de référence.

Si par malheur des anciens ou des revendeurs de comptes ont un peu trop abusé des bonnes choses et que votre école a fini sur liste noire, vous risquez de rater pas mal d'avantages par simple validation automatique par e-mail. C'est le genre de situation assez rageante (triste).

Si vous êtes vraiment sur liste noire, il existe des solutions de secours. JetBrains et GitHub Education proposent tous deux une validation manuelle : transmettez votre certificat de scolarité CHSI ainsi qu'une photo lisible de votre carte d'étudiant, patientez quelques jours, et vous obtiendrez votre licence de la même manière. Si vous pensez que votre école a été bannie par erreur, vous pouvez aussi soumettre une PR sur le dépôt `swot` ou envoyer un e-mail au support.

## Ces avantages ont changé fin 2026, ne perdez pas votre temps avec de vieux guides

Petite mise en garde : beaucoup de tutoriels datant d'un ou deux ans sont aujourd'hui obsolètes. En refaisant le tour fin 2026, j'ai constaté que plusieurs avantages d'autrefois avaient fermé ou avaient été drastiquement réduits. Par exemple, j'ai pu profiter gratuitement de l'offre étudiante de Zed pendant un an, avec 10 $ de crédit mensuel pour l'Agent et de l'auto-complétion illimitée, mais après s'être fait dépouiller par des faux étudiants, l'équipe a tout simplement suspendu les nouvelles demandes (voir les détails sur [zed.dev/education](https://zed.dev/education)). Heureusement, l'éditeur reste gratuit et on peut continuer à coder en y connectant ses propres clés API ou un Agent local.

Même destin pour Cursor : l'offre qui permettait de gratter un an de Pro gratuit via SheerID a fermé fin juin 2026, il faut maintenant guetter d'éventuels codes promotionnels distribués sur les campus. Quant à Copilot Student Pro, il a disparu pour devenir GitHub Copilot Student : l'auto-complétion de code répond toujours présent, mais on ne peut plus choisir à sa guise les modèles de chat les plus puissants comme avant, c'est désormais alloué automatiquement avec un quota limité. Canva Pro n'est plus dans la liste du pack étudiant non plus, et les crédits de DigitalOcean ont également changé. Bref, fiez-vous aux pages d'accueil en temps réel (hum).

## Commencez par récupérer le GitHub Student Pack et JetBrains

Le [GitHub Student Developer Pack](https://education.github.com/pack) reste notre priorité absolue.

Il offre un accès à GitHub Pro, mais surtout, il sert de sésame pour de nombreuses collaborations de valeur rattachées au pack. Sans lui, impossible de les obtenir. Récemment, les validations via `.edu.cn` pour la Chine sont devenues bien plus strictes : je vous conseille de bien faire concorder votre certificat de scolarité CHSI en anglais, votre nom réel et vos coordonnées de localisation avant d'envoyer votre dossier, pour maximiser vos chances de passer du premier coup.

La suite complète [Licence étudiante JetBrains](https://www.jetbrains.com/community/education/#students) (IDEA, PyCharm, WebStorm, CLion, Rider, GoLand, etc.) est totalement gratuite tout au long de vos études. Si le domaine de votre e-mail n'est pas banni par `swot`, l'approbation ne prend que quelques minutes. Si le domaine pose problème, il vous suffit de lier votre compte GitHub préalablement validé ou de soumettre un document officiel (comme votre certificat CHSI), ce qui permet de contourner le domaine.

## Distinguer ce qui est accessible avec un simple `.edu.cn` de ce qui requiert le GitHub Student Pack

Azure pour étudiants et la suite JetBrains sont plutôt flexibles : vous pouvez postuler directement avec votre e-mail universitaire, ou passer par le pack GitHub.

Des services comme Notion Plus, Autodesk, Figma ou Shapr3D s'obtiennent eux aussi directement sur leurs sites respectifs avec un e-mail académique et un justificatif de scolarité. De plus, le Microsoft Store chinois propose d'office 10 % de réduction sur l'achat d'une Surface.

En revanche, pour Termius Pro, impossible de faire sans : vous devez obligatoirement obtenir le pack étudiant GitHub, puis lier votre compte pour débloquer la gratuité.

Il en va de même pour Heroku, MongoDB, Codespaces, Camber, le nom de domaine `.me` offert la première année par Namecheap, 1Password ainsi que plusieurs cours en ligne partenaires : tout est de la même manière lié au pack étudiant. Passer la validation GitHub reste donc la méthode la plus simple.

Voici un petit tableau récapitulatif pour vous y retrouver d'un coup d'œil avant de vous lancer :

| Service | Demande directe via `.edu.cn` en Chine | GitHub Student Pack | CHSI / Identité étudiante | Statut réel actuel |
| ------------------------------------------------------ | ----------------- | ------------ | ---------------- | --------------------------- |
| Azure for Students (100 $/an) | Oui | Oui | — | Pas besoin de carte bancaire à partir de 18 ans, les deux voies fonctionnent |
| Suite JetBrains | Tant que le domaine n'est pas sur la liste noire `swot` | Oui (liaison de compte) | Oui (évaluation manuelle) | Le plus sûr ; au pire, transmettez le certificat CHSI |
| Notion Education (Formule Plus) | Oui | Oui | — | Permet de passer au forfait Personnel Plus avec e-mail académique, téléversements illimités |
| Communauté éducation Autodesk (Maya/CAD/Fusion) | Oui | — | Avec certificat CHSI | Renouvelable chaque année, gratuit tout au long des études |
| Figma Éducation / Shapr3D Éducation | Oui | — | Avec carte d'étudiant ou certificat | Figma est devenu très strict en Chine récemment, soignez vos justificatifs |
| Microsoft Store Chine / Microsoft 365 | Selon l'accord de l'école | — | — | 10 % de réduction permanente sur Surface, etc., via le Microsoft Store Chine avec e-mail académique |
| Termius Pro & Team | Non | **Via le Pack uniquement** | — | Excellent client SSH multiplateforme, mais ne reconnaît pas l'e-mail seul |
| Heroku / MongoDB / Codespaces / Camber | Non | **Via le Pack uniquement** | — | Tous regroupés dans la page du Pack |
| Namecheap `.me` / Name.com / 1Password / Sentry / Cours en ligne partenaires | Non | **Via le Pack uniquement** | — | Tous font partie des avantages partenaires du Pack |
| Bon étudiant de 300 CNY chez Alibaba Cloud | Possible via certains accès | — | Validation CHSI via Alipay | La déduction réelle se vérifie uniquement sur la page de paiement |
| Cloud Alliance OSCA de l'Académie des sciences de Chine (1 To) | Oui | — | Connexion CARSI disponible | Compatible S3, peut être monté comme un lecteur sous Windows |
| Tarifs éducation Apple & Apple Music | — | — | UNiDAYS / CHSI via Alipay | Tarifs préférentiels permanents chez Apple, cadeaux supplémentaires lors du Back to School en été |

## Attention aux détails des crédits cloud : solde global vs allocation mensuelle

Les éléments ci-dessous ont été vérifiés directement sur les sites officiels en octobre 2026. Vous pouvez postuler vous-même pour Azure et Alibaba Cloud. Heroku, MongoDB, Codespaces et Camber proviennent tous du GitHub Student Pack.

| Service | Accès | Ce qui est offert | Validité et renouvellement | À vérifier avant d'y souscrire |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ---------------------- | ------------------------ |
| Azure for Students | E-mail académique direct ou Pack | 100 $ de crédit sur les services Azure | 12 mois, renouvelable si toujours étudiant | 18 ans ou plus, étudiant à plein temps ; pas de carte de crédit requise |
| [Alibaba Cloud - Yungong Kaiwu](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) | CHSI / E-mail universitaire | Un bon exclusif étudiant de 300 CNY | Un bon tous les 12 mois pendant la scolarité, valable 1 an | Ne s'applique qu'à certains produits, à vérifier dans le panier au moment du paiement |
| Heroku | GitHub Student Pack uniquement | 13 $ de crédit mensuel sur la plateforme | 24 mois consécutifs, perdu si non utilisé durant le mois | Nécessite une carte de crédit/débit valide, prélèvement direct en cas de dépassement |
| MongoDB Atlas | GitHub Student Pack uniquement | 50 $ de crédit Atlas, avantages de certification inclus | Valable 90 jours après génération du code | Nécessite une carte de crédit ou un compte PayPal, ce n'est pas un crédit de 200 $ cash |
| GitHub Codespaces | GitHub Student Pack uniquement | Formule Pro : 180 heures-coeur/mois + 20 Go-mois de stockage | Réinitialisation mensuelle | Environ 90 heures d'utilisation sur une machine 2 coeurs, stockage compté à part |
| Camber Student | GitHub Student Pack uniquement | 40 h de CPU, 5 h de GPU, 50 Go de stockage, 50 messages d'agent par mois | Disponible pendant les études, voir console de gestion | Modèles de GPU non garantis |

Tous ces avantages prennent la forme de crédits de consommation non convertibles en espèces. Lors du renouvellement à l'échéance, vous devrez à nouveau valider vos justificatifs de scolarité ; rien ne se fait automatiquement.

### Azure : 100 $ par an, sans carte bancaire, la tranquillité d'esprit absolue

[Azure for Students](https://azure.microsoft.com/en-us/free/students/) est selon moi l'avantage à récupérer en priorité : pas besoin de renseigner sa carte bancaire, et vous disposez de 100 $ de crédits à dépenser sur 12 mois pour la plupart des services Azure.

Quand on entend parler de « 100 $ par an », cela signifie en réalité que vous pouvez réclamer cette offre chaque année tant que vous êtes étudiant, après une nouvelle validation. Ce n'est pas un versement automatique à l'échéance.

Conformément aux [conditions officielles](https://azure.microsoft.com/en-us/pricing/offers/ms-azr-0170p/), vous devez être âgé d'au moins 18 ans, inscrit à temps plein dans un établissement d'enseignement supérieur, et passer la validation par votre e-mail académique ou le pack étudiant. Attention à ne pas vous tromper en choisissant Azure for Students Starter, qui est une offre bien différente et n'inclut pas ces 100 $.

C'est largement suffisant pour faire tourner une petite API, héberger un projet de cours ou s'essayer au déploiement dans le cloud. Cependant, gardez en tête que les zones et les quotas sont restreints ; n'espérez pas faire tourner des instances GPU ou consommer n'importe quel modèle payant de la Marketplace à volonté. Une fois le solde épuisé, l'abonnement s'arrête net, à moins que vous ne fassiez l'erreur de passer manuellement au paiement à l'usage.

Pour savoir comment en profiter, éviter les pièges sur les configurations gratuites et ouvrir une petite instance au Japon, j'ai rédigé un article à part : [[azure-students-100-credit-guide|Tutoriel Serveur Azure Étudiant]], qui propose deux méthodes (via le portail web ou PowerShell).

## Quelques pépites du GitHub Student Pack à récupérer au passage

Les outils suivants sont tous rattachés au [GitHub Student Developer Pack](https://education.github.com/pack). Une fois votre certification obtenue, allez sur la page des partenaires pour les activer un à un.

### 1. Termius Pro et d'autres outils bien pratiques

- **Termius Pro & Team** : Le client SSH que j'utilise au quotidien pour me connecter à mes serveurs Alibaba Cloud et Azure. L'interface est propre, et il synchronise de manière chiffrée vos configurations de serveurs et vos clés sur toutes vos machines. Pour rappel : **impossible d'en profiter en postulant directement avec un e-mail `.edu.cn` sur leur site, vous devez vous connecter en liant votre compte GitHub étudiant**.
- **GitHub Copilot Student** : Comme mentionné plus haut, l'ancienne version Pro a été retirée. On dispose aujourd'hui de l'auto-complétion de code illimitée combinée à une petite enveloppe de chat IA. C'est parfait pour boucler des projets d'études ou poser les bases d'un boilerplate.
- **Noms de domaine offerts la première année chez Namecheap / Name.com** : Vous pouvez récupérer gratuitement un nom de domaine en `.me` ou avec d'autres extensions spécifiques pour un an, certificat SSL inclus. Le renouvellement se fait au tarif normal la deuxième année. Si vous préférez éviter de payer par la suite, vous pouvez aussi opter pour des sous-domaines gratuits (nous y reviendrons).
- **Sentry et 1Password** : Sentry est idéal pour suivre les erreurs de vos applications web et mobiles en production. 1Password offre également un à deux ans de forfait Personnel, très pratique pour gérer ses clés SSH. Pensez juste à vérifier les paramètres de renouvellement avant la fin de l'offre.
- **Cours interactifs partenaires** : FrontendMasters (6 mois de cours frontend), Educative (6 mois d'accès à plus de 70 cours pratiques), DataCamp (3 mois de science des données et Python), Boot.dev (3 mois de cours backend et DevOps). Attendez d'avoir vraiment du temps libre pour les activer, pour éviter qu'ils n'expirent bêtement pendant que vous avez la tête ailleurs.

### 2. Heroku : 13 $ par mois, et non 312 $ d'un coup

Consultez l'[Accès étudiant Heroku et la FAQ](https://www.heroku.com/github-students). Cette offre requiert de disposer du pack étudiant et d'avoir au moins 18 ans.

Le crédit s'élève à 13 $ par mois pendant 24 mois, soit un total théorique de 312 $. Le solde non utilisé expire chaque fin de mois, ne se cumule pas, et l'offre ne peut pas être demandée une seconde fois. L'allocation commence le premier jour du mois de votre approbation, il est donc plus judicieux de postuler en début de mois.

Ces crédits couvrent les Dynos Eco / Basic d'Heroku, ainsi que Postgres et le Key-Value Store. Les add-ons tiers ne sont pas pris en compte. Vous devez lier une carte bancaire valide : en cas de dépassement, vous serez réellement prélevé. C'est idéal pour un petit backend léger, mais évitez d'oublier sa présence après l'activation.

### 3. MongoDB : 50 $ de crédit de base de données, ne confondez pas avec 200 $ de solde

L'[Accès étudiant MongoDB](https://www.mongodb.com/students) nécessite également le GitHub Student Pack. Les 50 $ de crédit sont valables uniquement sur les bases de données Atlas, pas sur des serveurs cloud.

Bien que la page affiche une valeur totale de 200 $, elle comprend en réalité 50 $ pour Atlas et 150 $ correspondant aux frais d'un examen de certification (auquel vous ne pouvez vous inscrire qu'après avoir validé un parcours d'apprentissage spécifique ; ce n'est pas un diplôme offert d'office). L'activation requiert une carte bancaire ou un compte PayPal, et le code généré doit être associé à votre organisation sous 90 jours. Pour vos projets de cours courants, commencez par vérifier si le cluster gratuit M0 suffit, inutile de basculer trop vite sur une offre payante.

### 4. Codespaces et Camber : des environnements de cloud facturés à l'usage

La formule Pro détaillée dans la [Facturation Codespaces](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) propose 180 heures-coeur par mois ainsi que 20 Go-mois de stockage. Elle est directement débloquée par le pack étudiant.

Attention, les heures-coeur ne correspondent pas à des heures réelles : une machine 2 coeurs qui tourne pendant 1 heure consomme 2 heures-coeur (soit environ 90 heures d'utilisation au total). Une machine 4 coeurs n'offrira que 45 heures, et une machine 8 coeurs 22,5 heures. Si éteindre la machine arrête la consommation de calcul, l'environnement sauvegardé continue de consommer du stockage. Pensez donc à faire un `git push` de votre code et à supprimer les environnements inutilisés. Si aucune carte n'est liée, le service s'interrompt automatiquement en cas de dépassement, évitant ainsi les mauvaises surprises.

L'offre [Camber Student](https://education.github.com/pack#cambercloud) s'adresse plutôt aux passionnés de science des données et d'expérimentations d'IA. Elle propose chaque mois 40 heures de CPU, 5 heures de GPU, 50 Go de stockage et 50 messages d'agent. Les spécifications matérielles des GPU et les taux de conversion sont à vérifier en temps réel dans la [Documentation Camber](https://docs.cambercloud.com/) et sur votre console de gestion.

## Les tarifs éducation Apple et d'autres opportunités rapides à mentionner

Du côté du matériel informatique, peu de grandes marques proposent des tarifs réduits permanents pour les étudiants en Chine. L'Apple Store Éducation fait figure d'exception avec son programme de remises à long terme.

La validation s'effectue en ligne via UNiDAYS ou via la vérification CHSI d'Alipay. Vous pouvez aussi vous rendre directement en boutique Apple Store munis de votre carte d'étudiant. L'achat d'un Mac ou d'un iPad vous permet d'économiser plusieurs centaines, voire plus d'un millier de yuans sur l'année, sans oublier des réductions sur l'assurance AppleCare+. Si vous visez la période promotionnelle Back to School (de juillet à septembre), vous repartirez souvent avec une paire d'AirPods ou un Apple Pencil offert. Au passage, l'abonnement étudiant Apple Music ne coûte qu'environ 6 CNY par mois pour un catalogue identique à l'offre classique, ce qui est une excellente affaire si vous écoutez beaucoup de musique.

Pour ce qui est de CARSI, de la plateforme de logiciels sous licence de votre université et des réductions de train de la 12306, ce sont des classiques connus de tous, je n'y passerai pas des heures. Pour télécharger des articles de recherche chez vous, CARSI vous évite d'avoir à activer le VPN de l'université. Avant d'installer Office ou MATLAB, vérifiez d'abord si votre école ne propose pas des licences gratuites. Pour la plateforme ferroviaire 12306, n'oubliez pas d'effectuer votre contrôle de scolarité annuel via CHSI.

## Évitez d'activer tous ces crédits en même temps, privilégiez un petit projet

Ne vous laissez pas séduire par l'effet d'annonce de « centaines de dollars offerts » en activant toutes vos offres d'un coup. Fixez-vous plutôt un petit objectif de développement et demandez les outils au fur et à mesure de vos besoins :

- **Créer un blog personnel ou un portfolio** : Suivez le [[astro-mizuki-blog-from-zero|Tutoriel Blog Épuré]] pour le déployer sur Cloudflare Pages, puis associez-y un [[free-domain-and-web-community|Nom de domaine gratuit]] (au passage, le service DNSHE, très utilisé auparavant, a récemment restreint ses quotas de comptes gratuits et propose désormais une mise à niveau payante à vie. Si vous souhaitez rester sur du 100 % gratuit, vous pouvez regarder du côté de DigitalPlat avec l'extension `dpdns.org`, de is-a.dev ou de ClouDNS. J'ai mis à jour tous les détails dans l'article sur les noms de domaine gratuits).
- **Coder à distance sur une machine légère ou un autre appareil** : Lancez une instance GitHub Codespaces à 2 coeurs, et éteignez-la dès que vous avez fini.
- **Un projet de cours nécessitant un backend et une base de données légers** : Utilisez l'offre gratuite M0 de MongoDB Atlas ou vos 50 $ de crédit pour la base de données, associez-y un hébergement Azure sans carte bancaire pour le backend, ou profitez des 13 $/mois chez Heroku.
- **Héberger de petits services auto-hébergés h24** : Déployez une petite instance grâce au [[aliyun-student-300-voucher-guide|Bon de 300 CNY chez Alibaba Cloud]] ou aux [[azure-students-100-credit-guide|Crédits étudiants Azure]]. Pour trouver des idées d'applications à faire tourner, consultez notre [[2c2g-server-service-index|Liste de services pour petits serveurs]].

## Réseau et serveurs

[GLaDOS](https://glados.space/register) - [Accès Éducation](https://glados.one/console/education)

L'offre GLaDOS Education propose :
1. Si vous êtes élève, étudiant ou enseignant (du secondaire au supérieur en Chine), vous pouvez bénéficier de 360 jours d'accès gratuit à la formule Education de GLaDOS.
2. Si vous êtes étudiant ou enseignant en faculté de médecine (en Chine), vous pouvez obtenir 360 jours d'accès gratuit au forfait Pro.
3. Si vous étudiez en dehors de la Chine continentale, vous pouvez obtenir 14 jours gratuits d'offre Education (les adresses edu.kg sont également acceptées).
4. Il s'agit d'une offre unique non renouvelable.
5. L'offre prend en charge jusqu'à 3 appareils connectés simultanément, offre jusqu'à 100 Go de trafic par mois, et utilise des serveurs économiques (non optimisés pour les flux de streaming, ne débloque pas Netflix, n'inclut pas les fonctionnalités avancées).

Vous pouvez utiliser ce code d'invitation lors de votre inscription : `JZELF-GSULR-G5LFS-BD1S4`.

Si vous décidez de passer à une formule payante, vous pouvez saisir mon code de réduction `AMIYADESI` lors du paiement pour obtenir 10 % de remise via Alipay.

Le bon de 300 CNY disponible sur l'[Accès Étudiant d'Alibaba Cloud](https://university.aliyun.com/course/promotion25-activity?clubTaskBiz=subTask..12655012..10273..&userCode=gv5jbukv) n'est pas un crédit en espèces et n'est pas applicable à l'ensemble du catalogue.

Si vous souhaitez acheter une instance ECS, un serveur léger (Lightweight), des accès d'API Bailian ou des bureaux virtuels Wuying, ajoutez-les d'abord à votre panier pour vérifier le montant final déduit sur la page de paiement.

J'ai partagé mes retours d'expérience et quelques pistes d'achat intéressantes dans l'article : [[aliyun-student-300-voucher-guide|Que peut-on acheter avec le bon étudiant de 300 CNY d'Alibaba Cloud ?]].

Si votre but est simplement d'héberger des projets de cours, de la documentation ou un portfolio sous forme de pages statiques, commencez plutôt par [GitHub Pages](https://pages.github.com/) ou [Cloudflare Pages](https://pages.cloudflare.com/). C'est amplement suffisant avant de songer à gérer un serveur.

## Cloud Alliance OSCA : stockage cloud dédié aux universités et instituts de recherche

En dehors du pack étudiant, vous pouvez vous tourner vers le [Cloud Alliance OSCA](https://user-ocloud.ihep.ac.cn/). Il s'agit d'un projet d'intérêt général de stockage cloud porté par l'Open Science Computing Alliance, géré et maintenu par le centre de calcul de l'Institut de physique des hautes énergies de l'Académie des sciences de Chine. Il fournit un service de stockage et d'accès aux données multi-sites pour les universités et les centres de recherche. Entièrement compatible with S3, il permet de gérer vos fichiers via une interface web ou avec vos outils S3 habituels, ce qui est parfait pour archiver vos travaux de cours ou vos données de recherche.

Inscrivez-vous sur le [Portail Utilisateur](https://user-ocloud.ihep.ac.cn/) et soumettez votre dossier pour examen. Si votre université est partenaire de la fédération d'identités CARSI, vous pouvez également vous y connecter directement. Une fois votre compte approuvé, vous pourrez visualiser et utiliser les ressources allouées. Pour le processus de création de compte, de connexion et les exemples d'utilisation, reportez-vous au [Guide de démarrage officiel](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fquick-start%2Fquick-start.html). L'espace de stockage disponible ainsi que les conditions d'utilisation dépendent des ressources affectées à votre compte.

### Comment utiliser 1 To : diviser l'espace en deux buckets de 512 Go

Pour ma part, j'ai obtenu un **quota total de 1 To**. On peut allouer 512 Go par bucket, et en créer deux pour cloisonner l'espace. Lors de la création, rendez-vous dans la section « Liste des buckets » de la console web, cliquez sur « Créer un bucket », donnez-lui un nom et attribuez-lui un quota de 512 Go, puis répétez l'opération pour le second.

Sachez qu'une fois créé, le nom d'un bucket ne peut plus être modifié. Il ne doit contenir que des lettres minuscules, des chiffres et des tirets, et le système y ajoutera automatiquement l'identifiant de votre compte en préfixe. Pour l'étape de montage, pensez à bien copier le **nom complet du bucket** affiché dans votre console.

De mon côté, j'ai monté mes deux buckets en tant que lecteurs Windows `X:` et `Y:`. Dans « Ce PC », ils apparaissent bien sous la forme de deux volumes distincts :

![Les deux buckets OSCA de 512 Go montés comme lecteurs X et Y sous Windows](osca-windows-drives.png)

Ces lecteurs pointent vers vos buckets distants hébergés dans le cloud, ils n'augmentent pas l'espace physique de vos disques locaux. Le quota global et l'espace encore disponible sur votre compte restent consultables sur la console d'administration.

### Monter les volumes sous Windows pour y accéder comme un disque local

J'utilise le client en ligne de commande JCli développé par OSCA, associé à WinFsp pour réaliser le montage. Prenons l'exemple de deux lettres de lecteur libres, `X:` et `Y:` :

1. Commencez par installer [WinFsp](https://winfsp.dev/rel/), puis téléchargez la version Windows adaptée à votre ordinateur depuis les [Instructions de téléchargement officielles de JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Finstall.html), et placez `jcli.exe` dans un endroit facile d'accès.
2. Connectez-vous à la console d'OSCA, récupérez vos clés d'accès AK (Access Key) et SK (Secret Key) dans la rubrique « Gestion des clés », et l'adresse de votre passerelle S3 sous l'onglet « Liste des passerelles ». Ces clés constituent vos identifiants d'accès, gardez-les précieusement et ne les partagez avec personne.
3. Ouvrez une fenêtre PowerShell dans le dossier où se trouve `jcli.exe`, puis lancez la commande suivante. Renseignez l'AK, la SK, l'adresse de la passerelle et le nom de votre bucket comme demandé pour valider l'authentification :

```powershell
.\jcli.exe auth
```

4. Munis des deux noms complets de vos buckets récupérés sur la console, exécutez les commandes suivantes pour les monter sur deux lettres de lecteur **disponibles**. Remplacez `第一个桶的完整名称` et `第二个桶的完整名称` par vos propres noms de buckets :

```powershell
.\jcli.exe mount -bucket "第一个桶的完整名称" -f X:
.\jcli.exe mount -bucket "第二个桶的完整名称" -f Y:
```

Une fois l'opération terminée, rendez-vous dans « Ce PC » : vous pourrez parcourir et gérer les fichiers de vos buckets exactement comme s'il s'agissait de disques locaux. Pour découvrir d'autres paramètres ou les méthodes de montage sur d'autres systèmes d'exploitation, consultez les [Instructions de montage officielles de JCli](https://ocloud.ihep.ac.cn/docs?slug=%2Fdocs%2Fosca-oss%2Fclient%2Fjcli%2Fmount.html).

Le débit d'écriture et de lecture sur ces volumes montés dépend étroitement de votre connexion réseau. JCli utilise un système de cache local et effectue les écritures en arrière-plan. Après avoir copié des documents importants, il est plus prudent d'aller sur la console web pour vérifier que l'envoi s'est bien finalisé, et d'en conserver une copie de sauvegarde locale indépendante. Ce système diffère d'un véritable disque dur physique, car il effectue des téléversements en continu : à moins de disposer d'une connexion Wi-Fi stable et illimitée, je vous conseille de vous y connecter et déconnecter à la demande. Pour ma part, j'ai créé un petit script d'activation/désactivation directement sur mon bureau.
