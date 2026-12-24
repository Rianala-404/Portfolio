---
titre: 'Portfolio éditorial'
resume: 'Mon site vitrine : une page éditoriale sur papier clair, des motifs ASCII animés, zéro framework client, une CSP stricte et des tests automatisés.'
descriptionSociale: 'Mon site vitrine éditorial : Astro, CSS sur mesure, motifs ASCII animés, CSP stricte et tests automatisés.'
role: 'Conception, design éditorial et développement'
stack: ['Astro', 'TypeScript', 'CSS', 'Playwright', 'Cloudflare Pages']
annee: 2026
type: 'Site vitrine'
resultat: 'Un site en ligne, gratuit à héberger, sans cookie ni requête tierce, dont chaque détail est verrouillé par des tests automatisés.'
demoUrl: 'https://rianala-portfolio.pages.dev'
repoUrl: 'https://github.com/Rianala-404/Portfolio'
couverture: './couverture.png'
couvertureAlt: 'Couverture de l’étude de cas : le titre « Portfolio éditorial » à gauche et un aperçu de la page d’accueil dans une fenêtre de navigateur à droite.'
imageSociale: './og.png'
galerie:
  - src: './apercu-mobile.png'
    alt: 'Trois écrans mobiles du portfolio : accueil avec le terminal complet, prestations avec les icônes ASCII et journal avec la tasse animée.'
    legende: 'Sur mobile : terminal complet, prestations et icônes ASCII de dimensions identiques, journal réorganisé.'
ordre: 10
brouillon: false
---

## Le contexte

En décembre 2026, je lance mon activité de développeur et consultant informatique freelance. Pour trouver mes premiers clients, il me faut une vitrine qui présente clairement ce que je fais — sites et applications web, applications mobiles, refonte et conseil — et qui montre, par sa qualité, ma façon de travailler.

Pas de thème acheté ni de site assemblé à la chaîne : je voulais un site conçu de bout en bout, fidèle à mon positionnement, et suffisamment solide pour devenir mon premier cas concret.

## Le besoin

Le site devait remplir trois rôles : expliquer mes prestations sans jargon, rassurer sur ma disponibilité et le déroulé d’une collaboration, et donner envie de m’écrire. Les contraintes étaient claires : hébergement entièrement gratuit, aucun cookie ni outil de suivi, chargement rapide, accessibilité AA et une expérience mobile irréprochable.

Il fallait aussi que le site reste simple à faire évoluer : publier un projet ou une note de journal doit demander un seul fichier Markdown, sans toucher au code des composants.

## Ce que j’ai construit

Une page d’accueil éditoriale, pensée comme une lecture : un hero avec un terminal animé (`whoami`, `cat mission.txt`), trois prestations présentées en lignes claires avec leurs livrables concrets, un déroulé en quatre étapes, une note « En ce moment », une présentation, un parcours, une FAQ en accordéon natif et un contact direct par email.

Des motifs ASCII animés qui accompagnent chaque section sans jamais prendre le pas sur le texte : les trois icônes des prestations (fenêtre de navigateur, téléphone affichant « APP », refonte v1 → v2), le connecteur du déroulé, la tasse du journal, la bulle de contact et le `EOF` du pied de page. Toutes les icônes des prestations respectent exactement le même format — 17 colonnes sur 7 lignes, 4 trames — pour que les lignes restent alignées.

Une section Projets et des pages d’étude de cas générées automatiquement à partir de fichiers Markdown. Cette page en est le premier exemple : fiche projet, couverture, prose structurée et lien vers le projet suivant sont pris en charge par le même gabarit.

Un thème clair unique, « papier & encre » : fond papier chaud, encre adoucie, accents pastels réservés au décor, polices Newsreader et IBM Plex Mono auto-hébergées. Un soin particulier a été porté au mobile : menu en `<dialog>` natif, terminal complet sur les petits écrans, email jamais coupé, cartes et sections réorganisées pour rester lisibles dès 320 px.

## Choix techniques

- **Astro 7 en sortie statique, sans framework client** : le HTML et le CSS sont générés au build ; le JavaScript se limite au menu mobile, au moteur de trames ASCII et au terminal, soit moins de 4 Ko au total. Aucune bibliothèque d’interface n’est embarquée.
- **CSS sur mesure** : variables CSS, `@layer`, styles scopés par composant, aucune dépendance externe. Le rendu tient dans une poignée de fichiers et reste facile à faire évoluer.
- **Contenu typé** : les textes de la page vivent dans `src/data/site.ts` (TypeScript strict), les notes de journal et les projets dans des collections de contenu validées par schéma. Un champ manquant fait échouer le build.
- **Sécurité dès le départ** : CSP stricte (`default-src 'self'`), aucun script ni style inline, hash SHA-256 du JSON-LD calculé au build et injecté dans les en-têtes, HSTS, `frame-ancestors 'none'`. Les polices sont servies localement, sans aucune requête tierce.
- **Accessibilité et mouvement** : contrastes AA, focus visible, lien d’évitement, animations décoratives en `aria-hidden`, mises en pause hors écran et lorsque l’onglet est caché, respect de `prefers-reduced-motion` et version lisible sans JavaScript.
- **Qualité verrouillée par les tests** : des tests Playwright couvrent la structure, les liens, le mobile, l’absence de débordement de 320 à 1440 px, les dimensions des icônes ASCII, la CSP et l’absence d’erreur console ; axe-core vérifie l’accessibilité WCAG 2.2 AA de l’accueil, des mentions légales, de la 404, du menu mobile et de cette étude de cas.
- **Déploiement gratuit** : GitHub pour le code, GitHub Actions pour la CI, Cloudflare Pages pour l’hébergement. Chaque push sur `main` déclenche le build et met le site en ligne en moins d’une minute, pour 0 €.

## Résultat

Le site est en ligne à l’adresse [rianala-portfolio.pages.dev](https://rianala-portfolio.pages.dev). Il ne charge que son propre HTML, son CSS, deux polices et quelques scripts maison : zéro cookie, zéro traqueur, zéro requête vers un tiers.

Les tests passent à chaque push, ce qui permet de retoucher le design sans casser l’accessibilité ni les promesses. Publier un nouveau projet ou une note de journal se résume à ajouter un dossier ou un fichier Markdown : la section Projets, la page d’étude de cas, le sitemap et les liens de navigation se mettent à jour automatiquement.

## Ce que j’ai appris

Le plus difficile n’a pas été de faire tenir le site, mais de le rendre calme et lisible. Les prestations ont connu trois formes successives — cartes, colonnes éditoriales, puis lignes détaillées — avant de trouver le bon équilibre entre texte et décor. À chaque itération, une question simple guidait la décision : un visiteur comprend-il ce que je fais en quelques secondes ?

Les motifs ASCII m’ont appris la même leçon : un décor n’a de valeur que s’il reste compréhensible et discret. L’icône mobile a été redessinée plusieurs fois avant d’arriver à un téléphone lisible affichant « APP », et les trois icônes sont désormais verrouillées sur des dimensions strictement identiques par un test automatisé.

Enfin, concevoir ma propre vitrine m’a forcé à clarifier mon offre : ce que je propose, à qui, et comment je travaille. C’est exactement le travail que je propose à mes clients.
