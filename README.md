# rianala.dev — portfolio de Rianala

Site personnel de **Rianala**, développeur full-stack freelance. Une page éditoriale sur papier chaud, quelques motifs ASCII animés qui racontent chaque section — et beaucoup de blanc.

> **État : v1.0 en développement.** La page d'accueil, les mentions légales et la 404 sont en place. La section Projets et les études de cas sont préparées (schéma + modèle) mais pas encore branchées.

## Stack

- **Astro 7** en sortie 100 % statique, TypeScript strict
- **CSS sur mesure** : variables CSS, `@layer`, styles scopés par composant
- **Thème clair unique** (`color-scheme: light`), aucun mode sombre
- **Zéro framework client** : le JavaScript se limite au menu mobile, au moteur de trames ASCII et au terminal
- **Polices auto-hébergées** : Newsreader (variable) et IBM Plex Mono, sous-ensemble latin (SIL OFL)
- **Contenu** dans le dépôt : textes typés dans `src/data/site.ts`, note « En ce moment » en Markdown
- **Cible d'hébergement** : Cloudflare Pages + Cloudflare Email Routing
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
├─ favicon.svg, favicon-32.png, apple-touch-icon.png, og-default.png
└─ robots.txt
src/
├─ components/              # Sections (Hero, Services, Process…), StatusNote, motifs ASCII
├─ content/
│  ├─ journal/en-ce-moment.md
│  └─ projets/_modele/      # Modèle de projet en brouillon (non publié)
├─ data/site.ts             # Tous les textes de la page, typés
├─ layouts/BaseLayout.astro
├─ lib/
│  ├─ ascii.ts              # Rendu des trames ASCII balisées ({m}…{/}, etc.)
│  └─ content.ts            # Requêtes de collections + helpers
├─ pages/                   # index, mentions-legales, 404
├─ scripts/
│  ├─ motion.ts             # Trames ASCII, pause hors écran / onglet caché, mouvement réduit
│  └─ terminal.ts           # Frappe du terminal du hero
└─ styles/                  # fonts.css, tokens.css, base.css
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

### Projets (préparé, à activer)

La collection `projets` est définie dans `src/content.config.ts` et un modèle non publié se trouve dans **`src/content/projets/_modele/`**. Champs du frontmatter :

`titre`, `resume`, `role`, `stack[]`, `duree`, `annee`, `type`, `resultat`, `demoUrl`, `repoUrl`, `couverture` (image), `couvertureAlt`, `galerie[]`, `ordre`, `brouillon`.

**Reste à développer (Lot 6)** : la section Projets sur l'accueil et la page `/projets/[slug]/`. En attendant, `projectsSectionEnabled` vaut `false` dans `src/lib/content.ts` : même si un projet passe en `brouillon: false`, aucun lien cassé n'apparaît. Pour activer le tout : développer la section et la route, puis passer `projectsSectionEnabled` à `true`.

### Ajouter une page

Créer un fichier dans `src/pages/` et l'envelopper avec `BaseLayout.astro` (title, description, éventuellement `noindex`). Le JSON-LD et les balises Open Graph sont générés par `BaseHead.astro`.

## Design system

- **Palette définitive** dans `src/styles/tokens.css` : papier chaud `#F8F4EA`, surfaces `#FFFCF5`, encre `#1C1A16`, encre douce `#5C574D`, filets `#E0D8C8`, pastels menthe `#6FD6B9`, lilas `#B49BF0`, pêche `#F6A47C`. Les pastels bruts sont réservés au décor et à la bande encre ; sur papier, les accents lisibles passent par `--mint-text`, `--lilac-text`, `--peach-text`.
- **Bande de clôture** : le contact et le pied de page reposent sur un fond encre (`#1C1A16`) avec un filet dégradé menthe → lilas → pêche. Les tokens sont remappés dans `.band` pour que les composants partagés (titres de section, note de statut) s'adaptent seuls.
- **Typographie** : Newsreader pour les titres et le texte, IBM Plex Mono pour les labels, boutons, tags et ASCII.
- **En-tête** : fixée en haut de page, opaque (fond papier uni, filet bas), sans flou ni transparence.
- **Note de disponibilité** : un astérisque menthe et une phrase en italique (`* Disponible à temps plein`), façon note de marge — pas de pastille à point clignotant.
- **Lettrine** : le « J » d'À propos utilise `initial-letter: 3` (3 lignes, 2 sur mobile) avec un repli en `float` pour les navigateurs sans cette propriété.
- **ASCII animés** : chaque motif est décoratif (`aria-hidden`), à largeur de caractères fixe.
  - **Terminal du hero** : frappe unique, puis curseur clignotant. Largeur et hauteur sont réservées (44 caractères, 5 lignes) : le rail pastel ne bouge jamais pendant la frappe.
  - **Icônes des prestations** : trois petites scènes animées qui racontent leur carte — tableau de bord dont les barres grandissent (`Applications web sur mesure`), page vitrine qui s'écrit puis reçoit un clic (`Sites vitrines & landing pages`), page ancienne (`~~~`, v1) modernisée (`===`, v2) avec barre de progression (`Refonte, évolutions & maintenance`).
  - **Déroulé** : le connecteur `[01] … [04]` fait circuler la flèche active.
  - **Journal** : la vapeur de la tasse alterne deux images.
  - **Contact** : une bulle de message s'écrit toute seule (« Bonjour, / j'ai un projet en tête / et si on en parlait ? ») avec un curseur, puis une étincelle s'allume.
  - **Pied de page** : `EOF` clignote comme un curseur dans son cadre.
  - **404** : le fantôme cligne des yeux.
- **Moteur de trames** (`motion.ts`) : chaque série `[data-frames]` contient ses images dans des `<pre>` superposés ; le script fait défiler `data-frame` quand l'élément est visible, met en pause hors écran et quand l'onglet est caché, et fige tout avec `prefers-reduced-motion`. Sans JavaScript, la première image reste visible.

## Sécurité et performance

- **CSP stricte** : `default-src 'self'`, `script-src 'self'` + hash SHA-256 du JSON-LD, `style-src 'self'`, `frame-ancestors 'none'`. Aucun script ni style inline (hors JSON-LD). L'intégration `cspJsonLdHashes()` dans `astro.config.mjs` calcule le hash des blocs JSON-LD au build et l'injecte dans `dist/_headers`.
- **Assets** : scripts externalisés (`vite.build.assetsInlineLimit: 0`), styles externalisés (`inlineStylesheets: 'never'`), polices locales, aucune requête tierce, aucun cookie, aucune analytics.
- **En-têtes** : HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, cache long pour `/fonts/*` et `/_astro/*`.
- **Accessibilité** : contrastes AA vérifiés, focus visible, accordéon FAQ natif (`<details name="faq">`), menu mobile en `<dialog>` natif, lien d'évitement, tests axe-core sur l'accueil, les pages secondaires et le menu ouvert.
- **Sans JavaScript** : la page reste lisible et navigable (liens dans le pied de page, terminal et trames ASCII statiques).
- **Référencement** : title/description par page, canonical, Open Graph/Twitter, JSON-LD `Person` + `ProfessionalService`, sitemap, `robots.txt`, `lang="fr"`.

## Tests

```bash
pnpm test
```

- `tests/site.spec.ts` : structure et métadonnées, thème clair unique (même système en sombre) et en-tête fixe opaque, trames ASCII animées (prestations, déroulé, bulle de message), stabilité du terminal pendant la frappe, FAQ, liens et ancres, absence de débordement horizontal de 320 à 1440 px, pages secondaires, sans JavaScript, mouvement réduit, CSP et zéro requête tierce.
- `tests/mobile.spec.ts` : menu mobile (focus, Échap, navigation), CTA contact, terminal compact à 320 px.
- `tests/a11y.spec.ts` : axe-core (WCAG 2.2 AA) sur l'accueil, les mentions légales, la 404 et le menu mobile ouvert.

Le serveur de test (`scripts/serve-dist.mjs`) sert `dist/` en appliquant `dist/_headers`, ce qui permet de tester la CSP réelle.

## Déploiement (Cloudflare Pages)

1. Pousser le dépôt sur GitHub (`Rianala-404/Portfolio`).
2. Dans Cloudflare Pages : créer un projet connecté au dépôt.
   - Commande de build : `pnpm build`
   - Répertoire de sortie : `dist`
   - Version de Node : 24 (lue depuis `.node-version`) ; au besoin, définir `NODE_VERSION=24.24.0` et `PNPM_VERSION=12.30.1` dans les variables d'environnement du projet.
3. Domaine personnalisé : `rianala.dev` (DNS chez Cloudflare, HTTPS automatique, redirection `www` → apex).
4. Email : Cloudflare Email Routing, `contact@rianala.dev` redirigé vers la boîte personnelle.
5. Au lancement : Search Console + Bing Webmaster (sitemap `https://rianala.dev/sitemap-index.xml`), test des cartes Open Graph.

### À compléter avant la mise en ligne

- **Mentions légales** : renseigner le statut juridique et le pays de résidence dans `src/data/site.ts` (section `legal`).
- Vérifier l'adresse de l'hébergeur et la date de mise à jour.
- Réserver `rianala.dev` et configurer les comptes Cloudflare / GitHub.

## Licence

- **Code** : MIT (voir `LICENSE`).
- **Textes, contenus et identité visuelle** : tous droits réservés.
- **Polices** : Newsreader et IBM Plex Mono sous SIL Open Font License (voir `public/fonts/OFL-*.txt`).
