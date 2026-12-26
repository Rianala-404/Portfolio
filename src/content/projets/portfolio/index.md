---
titre: 'Portfolio éditorial'
resume: 'Mon site vitrine : une page éditoriale sur papier clair, des motifs ASCII animés, zéro framework client, une CSP stricte et des tests automatisés.'
descriptionSociale: 'Mon site vitrine éditorial : Astro, CSS sur mesure, motifs ASCII animés, CSP stricte et tests automatisés.'
role: 'Conception, design éditorial et développement'
stack: ['Astro', 'TypeScript', 'CSS', 'Playwright', 'Cloudflare Pages']
annee: 2026
type: 'Site vitrine'
resultat: 'J’ai mis en ligne un site gratuit à héberger, sans cookie ni requête tierce, et j’ai verrouillé chaque détail avec des tests automatisés.'
demoUrl: 'https://rianala-portfolio.pages.dev'
repoUrl: 'https://github.com/Rianala-404/Portfolio'
couverture: './couverture.png'
couvertureAlt: 'Couverture de l’étude de cas : le titre « Portfolio éditorial » à gauche et un aperçu de la page d’accueil dans une fenêtre de navigateur à droite.'
imageSociale: './og.png'
galerie:
  - src: './apercu-mobile.png'
    alt: 'Trois écrans mobiles du portfolio : accueil avec le terminal complet, prestations avec les icônes ASCII et journal avec la tasse animée.'
    legende: 'Sur mobile, j’ai gardé le terminal complet, des icônes ASCII de dimensions identiques et un journal réorganisé.'
ordre: 10
brouillon: false
---

## Le contexte

En décembre 2026, je lance mon activité de développeur et consultant freelance. Pour trouver mes premiers clients, il me faut une vitrine qui présente clairement ce que je fais — sites et applications web, applications mobiles, refonte et conseil — et qui montre, par sa qualité, ma façon de travailler.

Pas de thème acheté ni de site assemblé à la chaîne : je voulais le concevoir et le coder moi-même, de bout en bout, avec un résultat fidèle à mon positionnement et assez solide pour devenir mon premier cas concret.

## Le besoin

Le site devait remplir trois rôles : expliquer mes prestations sans jargon, rassurer sur ma disponibilité et le déroulé d’une collaboration, et donner envie de m’écrire. Les contraintes étaient claires : hébergement entièrement gratuit, aucun cookie ni outil de suivi, chargement rapide, accessibilité AA et une expérience mobile irréprochable.

Je voulais aussi pouvoir faire évoluer le site facilement : publier un projet ou une note de journal devait demander un seul fichier Markdown, sans toucher au code des composants.

## Ce que j’ai construit

J’ai conçu une page d’accueil éditoriale, pensée comme une lecture : un hero avec un terminal animé (`whoami`, `cat mission.txt`), trois prestations présentées en lignes claires avec leurs livrables concrets, un déroulé en quatre étapes, une note « En ce moment », une présentation, un parcours, une FAQ en accordéon natif et un contact direct par email.

J’ai dessiné des motifs ASCII animés qui accompagnent chaque section sans jamais prendre le pas sur le texte : les trois icônes des prestations (fenêtre de navigateur, téléphone affichant « APP », refonte v1 → v2), le connecteur du déroulé, la tasse du journal, la bulle de contact et le `EOF` du pied de page. J’ai gardé exactement le même format pour les trois icônes — 17 colonnes sur 7 lignes, 4 trames — pour que les lignes restent alignées.

J’ai construit une section Projets et des pages d’étude de cas générées automatiquement à partir de fichiers Markdown. Cette page est le premier exemple : le même gabarit prend en charge la fiche projet, la couverture, la prose structurée et le lien vers le projet suivant. J’ai aussi écrit le petit moteur qui fait défiler les trames ASCII et la frappe du terminal, sans dépendance externe.

J’ai choisi un thème clair unique, « papier & encre » : fond papier chaud, encre adoucie, accents pastels réservés au décor, polices Newsreader et IBM Plex Mono auto-hébergées. J’ai particulièrement soigné le mobile : menu en `<dialog>` natif, terminal complet sur les petits écrans, email jamais coupé, cartes et sections réorganisées pour rester lisibles dès 320 px.

## Choix techniques

- **Astro 7 en sortie statique, sans framework client** : Astro génère le HTML et le CSS au build. Côté navigateur, je n’ai gardé que le strict nécessaire — le menu mobile, le moteur de trames ASCII et le terminal —, soit moins de 4 Ko de JavaScript. Aucune bibliothèque d’interface n’est embarquée.
- **CSS sur mesure** : j’ai tout écrit en CSS natif, avec des variables, `@layer` et des styles scopés par composant. Aucune dépendance externe, et le rendu tient dans une poignée de fichiers faciles à faire évoluer.
- **Contenu typé** : j’ai rassemblé les textes de la page dans `src/data/site.ts` (TypeScript strict), et mes notes de journal et mes projets dans des collections de contenu validées par schéma. Un champ manquant fait échouer le build.
- **Sécurité dès le départ** : j’ai mis en place une CSP stricte (`default-src 'self'`), sans script ni style inline. Une petite intégration Astro que j’ai écrite calcule le hash SHA-256 du JSON-LD au build et l’injecte dans les en-têtes ; j’ai aussi ajouté HSTS et `frame-ancestors 'none'`. Les polices sont servies localement, sans aucune requête tierce.
- **Accessibilité et mouvement** : j’ai vérifié les contrastes AA, le focus visible et le lien d’évitement, passé les animations décoratives en `aria-hidden`, avec mise en pause hors écran et lorsque l’onglet est caché, respect de `prefers-reduced-motion` et version lisible sans JavaScript.
- **Qualité verrouillée par les tests** : j’ai écrit des tests Playwright pour couvrir la structure, les liens, le mobile, l’absence de débordement de 320 à 1440 px, les dimensions des icônes ASCII, la CSP et l’absence d’erreur console. J’utilise aussi axe-core pour vérifier WCAG 2.2 AA sur l’accueil, les mentions légales, la 404, le menu mobile et cette étude de cas.
- **Déploiement gratuit** : j’ai choisi GitHub pour le code, GitHub Actions pour la CI et Cloudflare Pages pour l’hébergement. Chaque push sur `main` déclenche le build et met le site en ligne en moins d’une minute, pour 0 €.

## Résultat

J’ai mis le site en ligne à l’adresse [rianala-portfolio.pages.dev](https://rianala-portfolio.pages.dev). Il ne charge que son propre HTML, son CSS, deux polices et quelques scripts maison : zéro cookie, zéro traqueur, zéro requête vers un tiers.

Je lance les tests à chaque push, ce qui me permet de retoucher le design sans casser l’accessibilité ni les promesses. Pour publier un nouveau projet ou une note de journal, il me suffit d’ajouter un dossier ou un fichier Markdown : la section Projets, la page d’étude de cas, le sitemap et les liens de navigation se mettent à jour automatiquement.

## Ce que j’ai appris

Le plus difficile n’a pas été de faire tenir le site, mais de le rendre calme et lisible. J’ai d’abord essayé des cartes, puis des colonnes éditoriales, avant de revenir à des lignes détaillées : c’est cette troisième version que j’ai gardée, parce qu’un visiteur comprend ce que je fais en quelques secondes.

Les motifs ASCII m’ont appris la même leçon : un décor n’a de valeur que s’il reste compréhensible et discret. J’ai redessiné l’icône mobile plusieurs fois avant d’arriver à un téléphone lisible affichant « APP », puis j’ai ajouté un test automatisé pour verrouiller des dimensions strictement identiques (17 colonnes × 7 lignes) entre les trois icônes.

J’ai aussi appris à penser mobile dès le départ : le terminal complet tient à 320 px grâce à une taille proportionnelle, l’email reste sur une ligne, et les tests mobiles vérifient tout ça. Enfin, concevoir ma propre vitrine m’a forcé à clarifier mon offre : ce que je propose, à qui, et comment je travaille. C’est exactement le travail que je propose à mes clients.
