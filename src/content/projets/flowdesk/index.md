---
titre: 'FlowDesk'
resume: 'J’ai conçu FlowDesk, un outil web où une PME compose ses formulaires et ses circuits de validation, puis suit chaque demande.'
descriptionSociale: 'FlowDesk : formulaires, conditions et validations parallèles pour les processus internes d’une PME.'
role: 'Conception, développement, tests et déploiement'
stack: ['React', 'TypeScript', 'PostgreSQL', 'Cloudflare', 'Playwright']
annee: 2026
type: 'Outil web'
resultat: 'Une démo sans inscription où l’on crée un processus, soumet une demande, la fait valider en parallèle et suit les statistiques, vérifiée par 37 tests et 9 scénarios navigateur.'
repoUrl: 'https://github.com/Rianala-404/FlowDesk'
couverture: './couverture.png'
couvertureAlt: 'Couverture de l’étude de cas FlowDesk : le titre à gauche, une capture du tableau de bord de démonstration dans une fenêtre de navigateur à droite.'
imageSociale: './og.png'
galerie:
  - src: './apercu-mobile.png'
    alt: 'Trois écrans mobiles de FlowDesk : la file de validation du tableau de bord, la décision sur une demande et le formulaire de nouvelle demande.'
    legende: 'J’ai vérifié les parcours de consultation, de décision et de soumission à 320 et 390 px, sans débordement horizontal.'
ordre: 20
brouillon: false
---

## Le contexte

FlowDesk est un projet personnel que j’ai mené de bout en bout en décembre 2026 : cadrage, modèle de données, API, interface, tests et déploiement. Je voulais un outil qui pourrait réellement servir à une PME — pas une démo technique — et un cas concret à montrer à des recruteurs ou à des clients.

Je n’avais pas d’entreprise pilote sous la main. J’ai donc assumé un projet personnel : l’entreprise Miaraka Distribution, ses quatre collaborateurs et ses demandes sont fictifs, mais les parcours, les règles et les cas limites sont réels. L’hébergement tient dans des offres gratuites : Cloudflare Pages et Workers pour l’application, Supabase pour PostgreSQL.

## Le besoin

Dans beaucoup de PME, une demande d’achat, un congé ou une note de frais circule dans un fichier Excel, un e-mail ou une conversation WhatsApp. Personne ne sait qui doit valider, où en est la demande, ni pourquoi elle a été refusée. Modifier la procédure demande ensuite un développeur.

Les outils génériques ne suffisent pas : un formulaire en ligne ne déclenche pas de validation conditionnelle, un gestionnaire de projet ne gère pas les refus motivés ni les branches parallèles. Je voulais qu’un administrateur non technique puisse composer lui-même un formulaire et un circuit, les publier sans casser les demandes en cours, et que chaque entreprise reste isolée des autres.

## Ce que j’ai construit

J’ai construit une application multi-entreprises autour de trois rôles : administrateur, employé et approbateur. Un même collaborateur peut demander un congé et valider un achat.

L’éditeur de formulaire gère huit types de champs — texte court, texte long, nombre, montant en Ariary, date, liste, case à cocher et pièce jointe — avec ordre, caractère obligatoire, valeurs par défaut, bornes de validation et aperçu. L’éditeur de circuit est un vrai plan visuel : point de départ, validations attribuées à un collaborateur, un rôle ou au responsable du demandeur, conditions sur les réponses, blocs `fork → validations → join` pour les validations parallèles, fins approuvée et refusée. La cohérence est contrôlée en continu et la publication est bloquée s’il reste une erreur. On peut aussi simuler un parcours avec des réponses d’exemple avant de publier.

Côté demandes, un employé enregistre un brouillon privé, joint des justificatifs, soumet et suit la progression. Un approbateur retrouve dans sa file ce qui lui est attribué, approuve ou refuse avec un motif obligatoire. Un refus dans une branche parallèle annule les branches sœurs et clôture la demande. Chaque demande garde la version du processus qui était en vigueur à sa soumission ; publier une nouvelle version n’affecte pas les parcours en cours. Les notifications arrivent dans l’application et par e-mail, et les tableaux de bord s’adaptent au rôle : statistiques d’équipe pour l’administrateur, demandes en cours pour l’employé, validations à traiter pour l’approbateur.

Pour la démonstration, une entreprise fictive tourne avec quatre personas interchangeables en un clic, quatre processus configurés — achat, congé, note de frais avec validation parallèle, intervention technique — et une vingtaine de demandes dans tous les statuts. Un guide en quatre étapes et une boîte de test pour les e-mails rendent le parcours lisible sans compte.

Deux décisions de conception ont compté. D’abord, le moteur de circuit est un module TypeScript pur, sans dépendance au DOM ni au serveur : la simulation dans l’éditeur et l’exécution réelle utilisent exactement les mêmes règles. Ensuite, l’API passe par un service unique plutôt que par des règles éparpillées dans la base : les contrôles d’accès, les transactions et les effets de bord — tâches, historique, notifications, boîte d’envoi — restent au même endroit.

## Choix techniques

- **React, TypeScript strict, Vite et Tailwind CSS** : j’ai découpé les pages en imports dynamiques pour que l’accueil ne charge ni l’éditeur ni React Flow, réservés aux écrans de processus. L’éditeur visuel repose sur React Flow et dagre, avec un panneau latéral éditable au clavier et une liste d’étapes pour ne pas dépendre du glisser-déposer.
- **Moteur de circuit partagé** : un module TypeScript pur valide le graphe (départ unique, absence de boucle, blocs parallèles appariés, branches complètes, types de conditions) et calcule les jetons, activations, regroupements et refus. Il est testé unitairement avant d’être branché à l’API et à la simulation.
- **Hono sur Cloudflare Workers avec PostgreSQL** : les transitions de demande s’appliquent dans une transaction avec verrou de ligne, ce qui évite qu’un double clic ou deux approbateurs simultanés ne faussent le circuit. Les tables sont en RLS fermée par défaut ; l’isolation par organisation est vérifiée par des tests d’API croisés entre deux espaces.
- **Authentification et fichiers maîtrisés** : mots de passe dérivés en PBKDF2-SHA256 (210 000 itérations) via WebCrypto, sessions opaques hachées, jetons d’invitation et de réinitialisation à usage unique. Les pièces jointes sont contrôlées par signature binaire, limitées à 5 Mo, avec un quota de 50 Mo par espace.
- **E-mails par boîte d’envoi** : chaque e-mail est inscrit dans la même transaction que l’action, puis envoyé par Brevo avec réessais ; une panne d’e-mail ne bloque jamais une validation. En développement, les e-mails sont capturés dans une boîte consultable, ce qui permet de tester les liens d’activation.
- **Tests sans Docker** : PostgreSQL embarqué pour le développement et les tests, 37 tests Vitest sur le moteur et l’API, 9 scénarios Playwright dont axe-core et des contrôles de débordement à 320 et 390 px, le tout dans GitHub Actions.

## Résultat

FlowDesk sait dérouler le parcours complet : créer un processus, publier une version, soumettre une demande, faire valider des étapes en parallèle, refuser, suivre l’historique et voir les statistiques bouger. Le dépôt contient le code, les migrations, les tests et la configuration de déploiement.

Ce que j’ai vérifié : les 37 tests Vitest passent, les 9 scénarios Playwright passent, axe-core ne relève aucune violation sérieuse ou critique sur les écrans principaux testés (accueil, connexion, tableau de bord, demandes, détail, constructeur), et aucune page testée ne déborde horizontalement à 320 ou 390 px. La simulation et l’exécution partagent le même moteur, donc ce que l’administrateur prévisualise correspond à ce qui se passe réellement.

Ce qui reste à valider : je n’ai pas encore confronté le produit à une entreprise réelle, donc les hypothèses d’usage restent à confirmer. Le déploiement public est préparé pour Cloudflare Pages, Cloudflare Workers et une base PostgreSQL Supabase ; il reste à brancher un projet de base et une clé Brevo pour la mise en ligne définitive.

## Ce que j’ai appris

Le plus difficile a été de rendre les validations parallèles compréhensibles et sûres. J’ai choisi de borner les blocs parallèles à des validations entre un fork et un join, sans condition ni imbrication, et de déplacer les conditions avant ou après. J’ai aussi écrit le contrôle de cohérence avant l’interface : l’éditeur affiche les erreurs au fil de l’eau, ce qui m’a évité de construire un éditeur qui laisse publier des circuits impossibles.

J’ai aussi appris que la traçabilité ne se rajoute pas à la fin. Les versions figées, le verrou de ligne au moment d’une décision, l’annulation des branches sœurs en cas de refus et l’isolation entre espaces ont façonné le modèle de données dès le départ, et les tests d’isolation entre deux entreprises m’ont servi de garde-fou à chaque évolution.

Enfin, le travail sur la démonstration m’a rappelé qu’un outil professionnel se juge aussi à ses états intermédiaires : sans compte, sans données pré-remplies et sans moyen de comprendre le parcours en quelques minutes, un visiteur ne voit qu’un formulaire vide. La bascule de rôle et les données fictives font partie du produit, pas de la décoration.
