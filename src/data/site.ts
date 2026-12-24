export const site = {
  name: 'Rianala',
  role: 'Développeur full-stack freelance',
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
  title: 'Rianala — Développeur full-stack freelance',
  description:
    'Applications et sites web sur mesure, de la base de données à l’interface. Disponible à temps plein pour des missions freelance, sur devis.',
  ogImage: '/og-default.png',
} as const;

export const hero = {
  eyebrow: 'Développeur full-stack freelance',
  titleLead: 'Bonjour, moi c’est',
  titleName: 'Rianala.',
  lead: 'Je conçois des applications et des sites web sur mesure — de la base de données à l’interface — pour les structures qui veulent un outil fiable, clair et bien fait.',
  secondaryCta: 'Voir comment je travaille',
  micro: 'Réponse sous 48 h ouvrées · Premier échange sans engagement',
} as const;

export type ServiceIcon = 'terminal' | 'page' | 'spark';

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
    title: 'Applications web sur mesure',
    hook: 'Un outil qui épouse votre façon de travailler, pas l’inverse.',
    body: 'Vous gérez encore tout sur un tableur, ou avec un logiciel qui ne colle pas à vos besoins ? Je conçois l’outil qui vous manque : espace client, outil métier, petite plateforme — de la base de données à l’interface.',
    bullets: [
      'Cadrage du besoin et des parcours',
      'Développement du back-end à l’interface',
      'Mise en ligne et prise en main',
    ],
    tag: 'Sur devis',
  },
  {
    icon: 'page',
    title: 'Sites vitrines & landing pages',
    hook: 'Un site rapide et soigné, qui inspire confiance au premier regard.',
    body: 'Présentez votre activité avec un site clair, agréable à lire et pensé pour transformer vos visiteurs en prises de contact — sur mobile comme sur ordinateur.',
    bullets: [
      'Structure et contenus',
      'Design sur mesure et responsive',
      'Mise en ligne et bases du référencement',
    ],
    tag: 'Sur devis',
  },
  {
    icon: 'spark',
    title: 'Refonte, évolutions & maintenance',
    hook: 'Votre existant mérite mieux que de repartir de zéro.',
    body: 'Un site lent, daté ou difficile à faire vivre ? J’améliore ce que vous avez déjà : performance, accessibilité, corrections, nouvelles fonctionnalités — et je reste disponible pour la suite.',
    bullets: [
      'Audit et priorisation',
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
    question: 'Quel genre de missions acceptez-vous ?',
    answer:
      'Surtout des applications web sur mesure, des sites vitrines ou landing pages, et la refonte ou l’évolution de projets existants. Si votre besoin est encore flou, décrivez-moi simplement votre situation : on verra ensemble ce qui vous serait le plus utile.',
  },
  {
    question: 'Comment se déroule une collaboration ?',
    answer:
      'En quatre étapes : un premier échange, un cadrage avec devis, la réalisation par itérations avec des points réguliers, puis la livraison et le suivi. Vous validez chaque jalon avant de passer au suivant.',
  },
  {
    question: 'Combien coûte un projet ?',
    answer:
      'Chaque projet est différent, donc je travaille sur devis. Après notre premier échange, vous recevez un montant clair et détaillé, sans surprise ni coût caché. Vous restez libre de l’accepter ou non.',
  },
  {
    question: 'Êtes-vous disponible ?',
    answer: 'Oui, à temps plein. Je peux démarrer une mission dès maintenant.',
  },
  {
    question: 'Je n’ai pas de cahier des charges, c’est un problème ?',
    answer:
      'Pas du tout, c’est même très fréquent. Expliquez-moi votre activité, le problème que vous rencontrez et ce que vous aimeriez obtenir : le cadrage fait partie de mon travail.',
  },
  {
    question: 'Utilisez-vous l’IA pour développer ?',
    answer:
      'Oui, comme un copilote : elle m’aide à avancer plus vite sur certaines tâches. Mais c’est moi qui comprends votre besoin, conçois la solution, vérifie ce qui est produit et réponds du résultat livré.',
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
        'ANDRIAMANANTENA Mamitiana Rianala, développeur full-stack freelance.',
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
