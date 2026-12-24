# rianala.dev — portfolio de Rianala

Site personnel de **Rianala**, développeur full-stack freelance. Une page éditoriale, un thème clair/sombre, quelques motifs ASCII animés — et beaucoup de blanc.

> **État : v1.0 en développement.** La page d'accueil, les mentions légales et la 404 sont en place. La section Projets et les études de cas sont préparées (schéma + modèle) mais pas encore branchées.

## Stack

- **Astro 7** en sortie 100 % statique, TypeScript strict
- **CSS sur mesure** : variables CSS (thème clair/sombre via `light-dark()`), `@layer`, styles scopés par composant
- **Zéro framework client** : le JavaScript se limite au thème, au menu mobile et au terminal ASCII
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
├─ scripts/theme-init.js    # Thème posé avant le premier rendu (pas de flash)
├─ favicon.svg, favicon-32.png, apple-touch-icon.png, og-default.png
└─ robots.txt
src/
├─ components/              # Sections (Hero, Services, Process…) et motifs ASCII
├─ content/
│  ├─ journal/en-ce-moment.md
│  └─ projets/_modele/      # Modèle de projet en brouillon (non publié)
├─ data/site.ts             # Tous les textes de la page, typés
├─ layouts/BaseLayout.astro
├─ lib/content.ts           # Requêtes de collections + helpers
├─ pages/                   # index, mentions-legales, 404
├─ scripts/                 # terminal.ts (frappe ASCII), motion.ts (pause hors écran)
└─ styles/                  # fonts.css, tokens.css, base.css
tests/                      # Playwright : site, mobile, accessibilité (axe-core)
astro.config.mjs            # Site, sitemap, hash CSP du JSON-LD, scripts externalisés
```

## Modifier le contenu

### Textes de la page

Tout est centralisé dans **`src/data/site.ts`** : hero, prestations, déroulé, journal (libellé), à propos, parcours, FAQ, contact, textes du pied de page, méta et mentions légales. Le composant s'occupe de la mise en forme ; les données portent le texte.

Les composants (`src/components/*.astro`) contiennent aussi quelques micro-libellés d'interface (boutons, navigation, 404).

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

- **Palette définitive** dans `src/styles/tokens.css` : papier chaud `#F8F4EA` / nuit `#0E1420`, encre `#1C1A16` / `#EEE8DC`, pastels menthe `#6FD6B9`, lilas `#B49BF0`, pêche `#F6A47C`. Les pastels bruts sont réservés au décor (ASCII, points, filets, lavis) ; sur fond papier, les accents lisibles passent par `--mint-text`, `--lilac-text`, `--peach-text`.
- **Thème** : `color-scheme` + `light-dark()`. Sans JavaScript, le thème suit le système ; avec JavaScript, `data-theme` est posé avant le premier rendu par `public/scripts/theme-init.js` puis mémorisé dans `localStorage['rianala-theme']`.
- **Typographie** : Newsreader pour les titres et le texte, IBM Plex Mono pour les labels, boutons, tags et ASCII.
- **ASCII** : chaque motif est décoratif (`aria-hidden`), réservé à une largeur de caractères fixe, avec variante mobile pour le terminal. Les animations en boucle sont mises en pause hors écran et quand l'onglet est caché ; tout est figé avec `prefers-reduced-motion`.

## Sécurité et performance

- **CSP stricte** : `default-src 'self'`, `script-src 'self'` + hash SHA-256 du JSON-LD, `style-src 'self'`, `frame-ancestors 'none'`. Aucun script ni style inline (hors JSON-LD). L'intégration `cspJsonLdHashes()` dans `astro.config.mjs` calcule le hash des blocs JSON-LD au build et l'injecte dans `dist/_headers`.
- **Assets** : scripts externalisés (`vite.build.assetsInlineLimit: 0`), styles externalisés (`inlineStylesheets: 'never'`), polices locales, aucune requête tierce, aucun cookie, aucune analytics.
- **En-têtes** : HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, cache long pour `/fonts/*` et `/_astro/*`.
- **Accessibilité** : contrastes AA vérifiés, focus visible, accordéon FAQ natif (`<details name="faq">`), menu mobile en `<dialog>` natif, lien d'évitement, tests axe-core sur les thèmes clair/sombre, les pages secondaires et le menu ouvert.
- **Sans JavaScript** : la page reste lisible et navigable (liens dans le pied de page, terminal statique, thème système).
- **Référencement** : title/description par page, canonical, Open Graph/Twitter, JSON-LD `Person` + `ProfessionalService`, sitemap, `robots.txt`, `lang="fr"`.

## Tests

```bash
pnpm test
```

- `tests/site.spec.ts` : structure et métadonnées, thème et persistance, FAQ, liens et ancres, absence de débordement horizontal de 320 à 1440 px, pages secondaires, sans JavaScript, mouvement réduit, CSP et zéro requête tierce.
- `tests/mobile.spec.ts` : menu mobile (focus, Échap, navigation), CTA contact, terminal compact à 320 px.
- `tests/a11y.spec.ts` : axe-core (WCAG 2.2 AA) sur l'accueil clair/sombre, les mentions légales, la 404 sombre et le menu mobile ouvert.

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
