# Portfolio de Rianala — rianala-portfolio.pages.dev

Site personnel de **Rianala**, développeur & consultant informatique freelance (sites et applications web, applications mobiles, refonte et conseil). Une page éditoriale sur papier clair, quelques motifs ASCII animés qui racontent chaque section — et beaucoup de blanc.

> **État : v1.2.** Le site complet est en place : accueil, section Projets ouverte avec un premier projet publié — l'étude de cas « Portfolio éditorial » —, mentions légales et 404.

## Stack

- **Astro 7** en sortie 100 % statique, TypeScript strict
- **CSS sur mesure** : variables CSS, `@layer`, styles scopés par composant
- **Thème clair unique** (`color-scheme: light`), aucun mode sombre
- **Zéro framework client** : le JavaScript se limite au menu mobile, au moteur de trames ASCII et au terminal
- **Polices auto-hébergées** : Newsreader (variable) et IBM Plex Mono, sous-ensemble latin (SIL OFL)
- **Contenu** dans le dépôt : textes typés dans `src/data/site.ts`, note « En ce moment » en Markdown
- **Hébergement** : Cloudflare Pages (offre gratuite, URL `*.pages.dev`, sans domaine personnalisé)
- **Qualité** : Biome, `astro check`, Playwright, axe-core, CSP stricte

## Démarrage

Prérequis : **Node 24** (voir `.node-version`) et **pnpm 12** (voir `packageManager` dans `package.json`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

## Scripts

| Commande | Rôle |
| --- | --- |
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Build statique dans `dist/` |
| `pnpm preview` | Prévisualisation du build |
| `pnpm check` | Vérification TypeScript et contenus (`astro check`) |
| `pnpm lint` | Biome (lint + format, sans écriture) |
| `pnpm format` | Biome (écrit les corrections) |
| `pnpm test` | Build puis tests Playwright (utilise Chrome installé sur la machine) |
| `pnpm serve:dist` | Sert `dist/` avec les en-têtes de `_headers` (tests, débogage) |

Les tests Playwright ont besoin de Google Chrome installé (canal `chrome`), aucun navigateur n'est téléchargé.

## Structure

```text
public/
├─ _headers                 # En-têtes Cloudflare Pages (CSP, HSTS…)
├─ fonts/                   # Newsreader + IBM Plex Mono (woff2) et licences OFL
├─ scripts/boot.js          # Ajoute la classe `js` sur <html> avant le rendu
└─ favicon.svg, favicon-32.png, apple-touch-icon.png, og-default.png
   (robots.txt est généré par src/pages/robots.txt.ts)
src/
├─ components/              # Sections (Hero, Services, Projects, Process…), StatusNote, motifs ASCII
├─ content/
│  ├─ journal/en-ce-moment.md
│  └─ projets/
│     ├─ portfolio/         # Premier projet publié (étude de cas + couverture + aperçu mobile)
│     └─ _modele/           # Modèle de projet en brouillon (non publié)
├─ data/site.ts             # Tous les textes de la page, typés
├─ layouts/BaseLayout.astro
├─ lib/
│  ├─ ascii.ts              # Rendu des trames ASCII balisées ({m}…{/}, etc.)
│  └─ content.ts            # Requêtes de collections + helpers
├─ pages/
│  ├─ index.astro
│  ├─ mentions-legales.astro
│  ├─ 404.astro
│  ├─ projets/[id].astro    # Étude de cas générée pour chaque projet publié
│  └─ robots.txt.ts         # robots.txt construit depuis l’URL du site
├─ scripts/
│  ├─ motion.ts             # Trames ASCII, pause hors écran / onglet caché, mouvement réduit
│  └─ terminal.ts           # Frappe du terminal du hero
└─ styles/                  # fonts.css, tokens.css, base.css, prose.css
tests/                      # Playwright : site, mobile, accessibilité (axe-core)
astro.config.mjs            # Site, sitemap, hash CSP du JSON-LD, scripts externalisés
```

## Modifier le contenu

### Textes de la page

Tout est centralisé dans **`src/data/site.ts`** : hero, prestations, déroulé, journal (libellé), à propos, parcours, FAQ, contact, textes du pied de page, méta et mentions légales. Les composants s'occupent de la mise en forme ; les données portent le texte.

Quelques micro-libellés d'interface (boutons, navigation, 404) restent dans les composants.

### Note « En ce moment »

Fichier : **`src/content/journal/en-ce-moment.md`**.

```md
---
date: 2026-12-24
statut: Disponible pour une mission
brouillon: false
---

Le texte de la note, en Markdown.
```

La note publiée la plus récente s'affiche dans la carte « En ce moment ». Si toutes les notes sont en brouillon ou absentes, la section disparaît et la numérotation des sections se décale automatiquement.

### Projets et études de cas

La collection `projets` est définie dans `src/content.config.ts` et un modèle non publié se trouve dans **`src/content/projets/_modele/`**.

**Publier un projet :**

1. Duplique le dossier `_modele/` sous `src/content/projets/<slug>/` — le nom du dossier devient l'URL `/projets/<slug>/`.
2. Remplis le frontmatter et le corps Markdown, remplace `couverture.png` par une capture réelle (format 16/10 conseillé, 1200×750 minimum ; Astro génère les WebP responsives).
3. Passe `brouillon` à `false` et pousse : la section Projets apparaît sur l'accueil, la page d'étude de cas est générée, les liens « Projets » s'ajoutent dans l'en-tête et le pied de page, la numérotation des sections et le sitemap se mettent à jour.

| Champ | Type | Rôle |
| --- | --- | --- |
| `titre`, `resume` | texte | Titre de la carte et de la page ; le résumé sert aussi de meta description. |
| `role` | texte | Ton rôle sur le projet (affiché dans la fiche). |
| `stack` | liste | Technologies, affichées en tags `[ … ]`. |
| `duree`, `type` | texte (optionnel) | Durée et nature du projet. |
| `annee` | nombre | Année affichée sur la carte et dans la fiche. |
| `resultat` | texte (optionnel) | Résultat marquant, mis en exergue dans la fiche. |
| `demoUrl`, `repoUrl` | URL (optionnel) | Boutons « Voir la démo » et « Voir le code ». |
| `couverture`, `couvertureAlt` | image + texte | Visuel de la carte et de l'en-tête d'étude de cas (format 16/10, 1200×750). |
| `imageSociale` | image (optionnel) | Image Open Graph dédiée au format 1200×630 ; à défaut, la couverture est utilisée. |
| `galerie` | liste (optionnel) | `- src: './image.png'`, `alt: '…'`, `legende: '…'` (optionnel). |
| `ordre` | nombre | Ordre d'affichage (croissant). |
| `brouillon` | booléen | `true` = invisible partout. |

Le corps Markdown suit le gabarit : `## Le contexte`, `## Le besoin`, `## Ce que j'ai construit`, `## Choix techniques`, `## Résultat`, `## Ce que j'ai appris`. Titres, listes, citations, blocs de code et tableaux sont stylés par `src/styles/prose.css`. La page gère aussi le lien vers le projet suivant quand plusieurs projets sont publiés.

### Ajouter une page

Créer un fichier dans `src/pages/` et l'envelopper avec `BaseLayout.astro` (title, description, éventuellement `noindex`). Le JSON-LD et les balises Open Graph sont générés par `BaseHead.astro`.

## Design system

- **Palette définitive** dans `src/styles/tokens.css` : papier clair `#FCFAF5`, surfaces `#FFFEFB`, encre adoucie `#2E2A24`, encre douce `#655F54`, filets `#E8E2D7`, pastels menthe `#6FD6B9`, lilas `#B49BF0`, pêche `#F6A47C`. Le fond a été éclairci et l’encre légèrement adoucie (contraste ~13,7:1 au lieu de ~15,8:1) pour limiter la fatigue visuelle sans descendre sous les seuils AA. Les pastels bruts sont réservés au décor et à la bande encre ; sur papier, les accents lisibles passent par `--mint-text`, `--lilac-text`, `--peach-text`.
- **Bande de clôture** : le contact et le pied de page reposent sur un fond encre adoucie (`#2E2A24`) avec un filet dégradé menthe → lilas → pêche. Les tokens sont remappés dans `.band` pour que les composants partagés (titres de section, note de statut) s'adaptent seuls.
- **Typographie** : Newsreader pour les titres et le texte, IBM Plex Mono pour les labels, boutons, tags et ASCII.
- **Rayons** : cartes, couvertures et images à 12 px ; boutons et pastilles en pilule.
- **Prestations** : trois lignes éditoriales sans cadre (filet supérieur), avec numéro, titre, description en clair, livrables concrets séparés par des points, icône ASCII animée uniforme (17 × 7, 4 trames). Sur mobile, le titre se place à gauche de l'icône (réduite à 12 px) et la description passe dessous en pleine largeur.
- **Mobile** : menu en `<dialog>` avec options resserrées (24–26 px) et filets fins, terminal du hero complet (les 5 lignes tiennent de 320 à 1440 px grâce à une taille proportionnelle), journal avec illustration rangée en bas à droite de la carte, email jamais coupé sur deux lignes.
- **Projets** : cartes en grille (une seule colonne de 760 px alignée sur la grille s'il n'y a qu'un projet, deux colonnes au-delà), couverture 16/10 optimisée, tags mono, titre serif. L'étude de cas reprend le langage éditorial : fil d'Ariane, grand titre, boutons démo/code, couverture pleine largeur, fiche projet à gauche (faits + résultat), prose Markdown à droite, bloc CTA contact et lien vers le projet suivant.
- **En-tête** : fixée en haut de page, opaque (fond papier uni, filet bas), sans flou ni transparence.
- **Note de disponibilité** : un astérisque menthe et une phrase en italique (`* Disponible à temps plein`), façon note de marge — pas de pastille à point clignotant.
- **Lettrine** : le « J » d'À propos utilise `initial-letter: 3` (3 lignes, 2 sur mobile) avec un repli en `float` pour les navigateurs sans cette propriété.
- **ASCII animés** : chaque motif est décoratif (`aria-hidden`), à largeur de caractères fixe.
  - **Terminal du hero** : frappe unique, puis curseur clignotant. Largeur et hauteur sont réservées (40 caractères, 5 lignes) : le rail pastel ne bouge jamais pendant la frappe. Sur mobile, la taille de police est proportionnelle à la largeur pour que les 5 lignes complètes tiennent dès 320 px.
  - **Icônes des prestations** : trois scènes ASCII animées de dimensions identiques (17 colonnes × 7 lignes, 4 trames) — fenêtre de navigateur où s'écrit « web » (`Sites & applications web`), téléphone dont l'écran affiche « APP » avec curseur puis étincelle (`Applications mobiles`), refonte v1 → v2 dont la barre de progression se remplit (`Refonte, maintenance & conseil`).
  - **Déroulé** : le connecteur `[01] … [04]` fait circuler la flèche active.
  - **Journal** : la vapeur de la tasse alterne deux images.
  - **Contact** : une bulle de message s'écrit toute seule (« Bonjour, / j'ai un projet en tête / et si on en parlait ? ») avec un curseur, puis une étincelle s'allume.
  - **Pied de page** : `EOF` clignote comme un curseur dans son cadre.
  - **404** : le fantôme cligne des yeux.
- **Moteur de trames** (`motion.ts`) : chaque série `[data-frames]` contient ses images dans des `<pre>` superposés ; le script fait défiler `data-frame` quand l'élément est visible, met en pause hors écran et quand l'onglet est caché, et fige tout avec `prefers-reduced-motion`. Sans JavaScript, la première image reste visible.

## Sécurité et performance

- **CSP stricte** : `default-src 'self'`, `script-src 'self'` + hash SHA-256 du JSON-LD, `style-src 'self'`, `frame-ancestors 'none'`. Aucun script ni style inline (hors JSON-LD). L'intégration `cspJsonLdHashes()` dans `astro.config.mjs` calcule le hash des blocs JSON-LD au build et l'injecte dans `dist/_headers`.
- **Assets** : scripts externalisés (`vite.build.assetsInlineLimit: 0`), styles externalisés (`inlineStylesheets: 'never'`), polices locales, aucune requête tierce, aucun cookie, aucune analytics.
- **En-têtes** : HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy: cross-origin` (pour que les images Open Graph s'affichent aussi dans les aperçus de partage côté client), cache long pour `/fonts/*` et `/_astro/*`.
- **Accessibilité** : contrastes AA vérifiés, focus visible, accordéon FAQ natif (`<details name="faq">`), menu mobile en `<dialog>` natif, lien d'évitement, tests axe-core sur l'accueil, les pages secondaires et le menu ouvert.
- **Sans JavaScript** : la page reste lisible et navigable (liens dans le pied de page, terminal et trames ASCII statiques).
- **Référencement** : title/description par page (description ≤ 160 caractères pour la recherche, description sociale dédiée ≤ 125 caractères), canonical, Open Graph/Twitter, JSON-LD `Person` + `ProfessionalService`, sitemap, `robots.txt`, `lang="fr"`. Une clé IndexNow (`public/<clé>.txt`) permet de signaler les nouvelles URLs à Bing et aux moteurs partenaires sans compte.

## Tests

```bash
pnpm test
```

- `tests/site.spec.ts` : structure et métadonnées, thème clair unique (même système en sombre) et en-tête fixe opaque, trames ASCII animées (prestations, déroulé, bulle de message), stabilité du terminal pendant la frappe, FAQ, liens et ancres, absence de débordement horizontal de 320 à 1440 px, pages secondaires (mentions légales, étude de cas publiée, 404), sitemap et lisibilité mobile de l'étude de cas à 320 px, sans JavaScript, mouvement réduit, CSP et zéro requête tierce.
- `tests/mobile.spec.ts` : menu mobile (focus, Échap, navigation, taille des options), CTA contact, terminal complet sans débordement à 320 px, prestations / journal / email sans casse à 320 et 390 px.
- `tests/a11y.spec.ts` : axe-core (WCAG 2.2 AA) sur l'accueil, les mentions légales, l'étude de cas, la 404 et le menu mobile ouvert.

Le serveur de test (`scripts/serve-dist.mjs`) sert `dist/` en appliquant `dist/_headers`, ce qui permet de tester la CSP réelle.

## Déploiement gratuit (Cloudflare Pages)

Le site est prévu pour être hébergé **gratuitement** sur Cloudflare Pages, sans domaine personnalisé : URL de production `https://rianala-portfolio.pages.dev`.

1. Le dépôt `Rianala-404/Portfolio` est poussé sur GitHub (`main`).
2. Dans le tableau de bord Cloudflare : **Workers & Pages → Create → Pages → Connect to Git**, puis autoriser l’accès au dépôt `Rianala-404/Portfolio`.
3. Réglages du projet :
   - **Project name** : `rianala-portfolio` (donne l’URL `https://rianala-portfolio.pages.dev`)
   - **Production branch** : `main`
   - **Framework preset** : `Astro`
   - **Build command** : `pnpm build`
   - **Build output directory** : `dist`
   - **Variables d’environnement** : `NODE_VERSION=24.24.0` et `PNPM_VERSION=12.30.1` (le lockfile est généré avec pnpm 12, or l’image Cloudflare utilise pnpm 10 par défaut).
4. Chaque `git push` sur `main` redéploie automatiquement ; chaque pull request obtient une préversion gratuite.
5. Email de contact : adresse Gmail dédiée `mamitiana.rianalaa@gmail.com` (pas d’alias de domaine).
6. Après mise en ligne : vérifier l’accueil, `/mentions-legales/`, `/projets/portfolio/`, une URL inexistante (404) et le lien email ; déclarer le site dans Google Search Console / Bing Webmaster Tools (connexion requise) et y envoyer `https://rianala-portfolio.pages.dev/sitemap-index.xml` ; tester la carte Open Graph (LinkedIn Post Inspector, opengraph.xyz). La propriété Google Search Console est validée par le fichier `public/googlef6590026581c3b28.html` (à conserver), et Bing Webmaster Tools importe les sites et sitemaps depuis Search Console. La clé IndexNow `public/cdf1776ff67d8248fc66ef5e5832809c.txt` permet aussi de soumettre les URLs directement à Bing.

**Coût : 0 €** — GitHub public, GitHub Actions, Cloudflare Pages, email gratuit, aucune analytics. Un domaine personnalisé (`rianala.dev`) reste une option payante plus tard : il suffira de l’ajouter dans Pages, de mettre à jour `site` (`astro.config.mjs`), `site.url` (`src/data/site.ts`) et les tests ; `robots.txt` et le sitemap suivent automatiquement.

### À vérifier avant la mise en ligne

- **Mentions légales** : à jour (Madagascar, activité non encore immatriculée, aucune adresse postale publiée). À compléter dans `src/data/site.ts` → `legal` dès l’immatriculation (numéro d’identification, adresse si nécessaire).
- Vérifier que le build Cloudflare passe et que l’URL `rianala-portfolio.pages.dev` est bien la bonne.

## Licence

- **Code** : MIT (voir `LICENSE`).
- **Textes, contenus et identité visuelle** : tous droits réservés.
- **Polices** : Newsreader et IBM Plex Mono sous SIL Open Font License (voir `public/fonts/OFL-*.txt`).
