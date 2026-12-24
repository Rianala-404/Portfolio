export const site = {
  name: 'Rianala',
  role: 'Développeur & consultant informatique freelance',
  url: 'https://rianala-portfolio.pages.dev',
  email: 'mamitiana.rianalaa@gmail.com',
  mailtoSubject: 'Bonjour Rianala, parlons de mon projet',
  availability: 'Disponible à temps plein',
  pricing: 'Missions sur devis',
  responseTime: 'Réponse sous 48 h ouvrées',
  firstExchange: 'Premier échange sans engagement',
  githubUrl: 'https://github.com/Rianala-404/Portfolio',
} as const;

export const meta = {
  title: 'Rianala — Développeur & consultant informatique freelance',
  description:
    'Sites et applications web, applications mobiles, refonte et conseil informatique\u00a0: des outils numériques sur mesure. Disponible à temps plein, missions sur devis.',
  ogImage: '/og-default.png',
} as const;

export const hero = {
  eyebrow: 'Développeur & consultant informatique freelance',
  titleLead: 'Bonjour, moi c’est',
  titleName: 'Rianala.',
  lead: 'Je conçois des outils numériques sur mesure — sites et applications web, applications mobiles, refonte d’outils existants — pour les structures qui veulent une solution fiable, claire et bien faite.',
  secondaryCta: 'Voir comment je travaille',
  micro: 'Réponse sous 48 h ouvrées · Premier échange sans engagement',
} as const;

export type ServiceIcon = 'terminal' | 'mobile' | 'spark';

export interface Service {
  icon: ServiceIcon;
  title: string;
  hook: string;
  body: string;
  bullets: string[];
  tag: string;
}

export const servicesIntro = {
  label: 'Prestations',
  title: 'Ce que je peux faire pour vous',
  lead: 'Trois façons concrètes de travailler ensemble. Chaque situation est différente : on clarifie votre besoin, puis vous recevez un périmètre et un devis clairs.',
  noteBefore: 'Votre besoin sort de ce cadre ?',
  noteLink: 'Racontez-moi votre situation',
  noteAfter: ' : on regardera ensemble si je peux vous aider.',
} as const;

export const services: Service[] = [
  {
    icon: 'terminal',
    title: 'Sites & applications web',
    hook: 'Un site qui inspire confiance, un outil qui épouse votre façon de travailler.',
    body: 'Vous avez besoin d’une vitrine claire, d’un espace client ou d’un outil métier qui remplace vos tableurs\u00a0? Je conçois l’ensemble, de la base de données à l’interface, avec le souci d’un outil simple à utiliser au quotidien.',
    bullets: [
      'Sites vitrines, landing pages et espaces clients',
      'Applications web et outils métier sur mesure',
      'Mise en ligne, bases du référencement et prise en main',
    ],
    tag: 'Sur devis',
  },
  {
    icon: 'mobile',
    title: 'Applications mobiles',
    hook: 'Votre service à portée de poche, pensé pour être utilisé partout.',
    body: 'Une application pour vos clients ou pour vos équipes, sur Android et iOS\u00a0: un parcours clair, des écrans sobres et une expérience fluide, même sur le terrain.',
    bullets: [
      'Cadrage du parcours et des écrans',
      'Android, iOS ou web app installable (PWA), selon le besoin',
      'Publication sur les stores ou diffusion interne',
    ],
    tag: 'Sur devis',
  },
  {
    icon: 'spark',
    title: 'Refonte, maintenance & conseil',
    hook: 'Votre existant mérite mieux que de repartir de zéro.',
    body: 'Un site lent, daté ou difficile à faire vivre\u00a0? Un outil qui ne répond plus vraiment à vos besoins\u00a0? J’améliore ce que vous avez déjà — performance, accessibilité, corrections, nouvelles fonctionnalités — et je vous aide à décider de la suite, sans jargon.',
    bullets: [
      'Audit, priorités et conseil',
      'Corrections, performance, accessibilité',
      'Évolutions et suivi dans la durée',
    ],
    tag: 'Sur devis',
  },
];

export const processIntro = {
  label: 'Déroulé',
  title: 'Comment on travaille ensemble',
  lead: 'Pas de boîte noire ni de jargon inutile : à chaque étape, vous savez où on en est et ce qui vient ensuite.',
} as const;

export interface ProcessStep {
  title: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Premier échange',
    body: 'On se parle 20 minutes, sans engagement. Vous m’expliquez votre contexte, ce qui vous bloque et ce que vous aimeriez obtenir.',
  },
  {
    title: 'Cadrage et devis',
    body: 'Je reformule votre besoin, je vous propose un périmètre clair et un devis détaillé. Vous validez avant que le projet ne commence.',
  },
  {
    title: 'Réalisation par itérations',
    body: 'Je construis par étapes et je vous montre régulièrement où avance le projet. Vous essayez, vous commentez, on ajuste ensemble.',
  },
  {
    title: 'Livraison et suivi',
    body: 'Mise en ligne, remise des accès et d’une documentation simple pour être autonome. On reste en contact pour les corrections et la suite.',
  },
];

export const processPromise =
  'À la livraison, le code et les accès vous appartiennent entièrement.';

export const journalIntro = {
  label: 'Journal',
  title: 'En ce moment',
} as const;

export const aboutIntro = {
  label: 'À propos',
  title: 'Pour faire plus ample connaissance',
} as const;

export const aboutParagraphs = [
  'Je m’appelle Rianala. J’ai obtenu ma licence en développement web à IT University en 2025, et je poursuis aujourd’hui un master en intelligence artificielle et big data avec l’ESTIA et Datum Academy — une formation entièrement en ligne qui me permet de travailler à temps plein en parallèle.',
  'Aujourd’hui, je suis développeur et consultant informatique freelance\u00a0: je vous aide à choisir la bonne solution — site, application web, application mobile, refonte d’un existant — avant de la construire avec vous.',
  'J’ai fait mes premières armes en entreprise lors d’un stage de trois mois chez Alpha Ciment Madagascar, comme développeur full-stack.',
  'Ce qui me plaît dans ce métier ? Partir d’un problème concret — un tableur devenu ingérable, un site qui ne reflète plus l’activité, une idée encore floue — et en faire un outil qui fonctionne vraiment, que les gens ont envie d’utiliser.',
  'Ce que vous pouvez attendre de moi : des échanges directs, sans jargon ; des étapes visibles, pour que vous sachiez toujours où avance votre projet ; et du code que vous pourrez reprendre facilement, avec des choix que je sais expliquer.',
  'J’aime apprendre en continu : une partie de mon temps passe par la veille, les expérimentations et les projets personnels.',
  'Vous vous demandez si je suis le bon interlocuteur pour votre projet ? Écrivez-moi, tout simplement : c’est toujours plus simple de se parler.',
];

export const parcoursIntro = {
  label: 'Parcours',
  title: 'Parcours & formation',
} as const;

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  note?: string;
}

export const formation: TimelineEntry[] = [
  {
    period: 'En cours',
    title: 'Master of Science eBIHAR — Intelligence artificielle & Big data',
    org: 'ESTIA & Datum Academy',
    note: 'Formation européenne 100 % en ligne (90 ECTS) articulée autour de quatre blocs : ingénierie big data, intelligence artificielle, développement full-stack, cloud & cybersécurité.',
  },
  {
    period: '2025',
    title: 'Licence en développement web',
    org: 'IT University',
  },
];

export const experience: TimelineEntry[] = [
  {
    period: 'Juillet – septembre 2025 · 3 mois',
    title: 'Développeur full-stack stagiaire',
    org: 'Alpha Ciment Madagascar',
  },
];

export const faqIntro = {
  label: 'FAQ',
  title: 'Les questions qu’on me pose souvent',
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'Quel genre de missions acceptez-vous\u00a0?',
    answer:
      'Surtout des sites et applications web, des applications mobiles, ainsi que la refonte, la maintenance et le conseil autour de vos outils existants. Si votre besoin est encore flou, décrivez-moi simplement votre situation\u00a0: on verra ensemble ce qui vous serait le plus utile.',
  },
  {
    question: 'Comment se déroule une collaboration\u00a0?',
    answer:
      'En quatre étapes\u00a0: un premier échange, un cadrage avec devis, la réalisation par itérations avec des points réguliers, puis la livraison et le suivi. Vous validez chaque jalon avant de passer au suivant.',
  },
  {
    question: 'Combien coûte un projet\u00a0?',
    answer:
      'Chaque projet est différent, donc je travaille sur devis. Après notre premier échange, vous recevez un montant clair et détaillé, sans surprise ni coût caché. Vous restez libre de l’accepter ou non.',
  },
  {
    question: 'Êtes-vous disponible\u00a0?',
    answer: 'Oui, à temps plein. Je peux démarrer une mission dès maintenant.',
  },
  {
    question: 'Je n’ai pas de cahier des charges, c’est un problème\u00a0?',
    answer:
      'Pas du tout, c’est même très fréquent. Expliquez-moi votre activité, le problème que vous rencontrez et ce que vous aimeriez obtenir\u00a0: le cadrage fait partie de mon travail.',
  },
  {
    question: 'Travaillez-vous uniquement pour le web\u00a0?',
    answer:
      'Non. Le web reste mon point de départ, mais je conçois aussi des applications mobiles — Android, iOS ou web app installable — et j’accompagne la refonte ou l’évolution d’outils existants. On choisit ensemble la solution la plus adaptée à votre besoin, sans dogme technique.',
  },
];

export const contact = {
  label: 'Contact',
  emailLabel: 'Écrivez-moi',
  title: 'Un projet en tête ? Parlons‑en.',
  body: 'Racontez-moi votre situation en quelques lignes : ce que vous faites, ce qui vous bloque, ce que vous aimeriez obtenir. Je vous réponds sous 48 h ouvrées pour convenir d’un premier échange, sans engagement.',
  robotNote: 'Pas de formulaire ni de robot : vous m’écrivez, je vous réponds.',
} as const;

export const footerNav = [
  { href: '/#prestations', label: 'Prestations' },
  { href: '/#a-propos', label: 'À propos' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
] as const;

export const legal = {
  updated: 'Décembre 2026',
  sections: [
    {
      title: 'Éditeur du site',
      paragraphs: [
        'ANDRIAMANANTENA Mamitiana Rianala, développeur et consultant informatique freelance.',
        'Résidant à Madagascar. Activité professionnelle non encore immatriculée à ce jour : aucun numéro d’identification d’entreprise n’est disponible. Ces mentions seront complétées dès l’immatriculation.',
        'Contact : mamitiana.rianalaa@gmail.com (aucune adresse postale n’est publiée).',
      ],
    },
    {
      title: 'Directeur de la publication',
      paragraphs: ['ANDRIAMANANTENA Mamitiana Rianala (Rianala).'],
    },
    {
      title: 'Hébergement',
      paragraphs: [
        'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis — cloudflare.com.',
      ],
    },
    {
      title: 'Propriété intellectuelle',
      paragraphs: [
        'L’ensemble des contenus (textes, visuels, code) est la propriété d’ANDRIAMANANTENA Mamitiana Rianala, sauf mention contraire.',
      ],
    },
    {
      title: 'Données personnelles',
      paragraphs: [
        'Ce site ne dépose aucun cookie et ne collecte aucune donnée de navigation. Les messages envoyés par email servent uniquement à répondre à la demande et ne sont jamais transmis à des tiers. Pour exercer vos droits d’accès, de rectification ou de suppression : mamitiana.rianalaa@gmail.com.',
      ],
    },
  ],
} as const;

export const projectsIntro = {
  label: 'Projets',
  title: 'Ce que j’ai construit',
  lead: 'Des projets conçus de bout en bout et racontés en détail : le contexte, les choix techniques, ce que ça a changé et ce que j’en ai appris.',
  cardCta: 'Lire l’étude de cas',
} as const;

export const projectPage = {
  eyebrow: 'Étude de cas',
  breadcrumbHome: 'Accueil',
  breadcrumbProjects: 'Projets',
  demoLabel: 'Voir la démo',
  codeLabel: 'Voir le code',
  resultLabel: 'Résultat',
  facts: {
    role: 'Rôle',
    duration: 'Durée',
    year: 'Année',
    type: 'Type',
    stack: 'Stack',
  },
  galleryLabel: 'Galerie du projet',
  ctaTitle: 'Un projet similaire en tête ?',
  ctaBody: 'Racontez-moi votre situation : on regardera ensemble ce qui serait le plus utile.',
  ctaLabel: 'Parlons de votre projet',
  nextLabel: 'Projet suivant',
} as const;
