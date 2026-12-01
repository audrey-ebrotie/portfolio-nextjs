/**
 * Contenu par défaut du site.
 * Sert à deux choses :
 *  1. le script de seed (`pnpm seed`) qui remplit Payload au premier lancement ;
 *  2. une valeur de secours si la base est vide, pour que le site s'affiche toujours.
 * Une fois le site en ligne, tout se modifie depuis /admin.
 */

export const siteDefaults = {
  name: 'Tristan Martinage',
  role: 'Développeur web freelance à Lille',
  email: 'contact@tristanmartinage.fr',
  phone: '07 62 89 33 82',
  linkedin: 'https://www.linkedin.com/in/tristan-martinage/',
  // Photo de profil : fichier à déposer dans public/profil/ (voir le LISEZ-MOI).
  photo: '/profil/tristan.jpg',
  heroTitle: 'Des sites rapides, faits sur mesure, qui tiennent dans le temps.',
  heroIntro:
    'Je conçois, développe et maintiens des sites pour les indépendants, les créatifs et les PME. Un seul interlocuteur, du cahier des charges à la mise en ligne, puis au suivi.',
  services: [
    {
      title: 'Création de sites',
      text: "Sites vitrines et e-commerce construits à partir de vos besoins réels, pas d'un thème tout fait. On définit ensemble les fonctionnalités, je livre un site rapide et facile à faire évoluer.",
    },
    {
      title: 'Maintenance et performance',
      text: 'Mises à jour de sécurité, sauvegardes, optimisation de la vitesse et du référencement naturel. Des contrats souples, adaptés à votre budget.',
    },
    {
      title: 'Développement sur mesure',
      text: "Fonctionnalités spécifiques avec Symfony, bases de données MySQL, intégrations d'API. Quand un plugin ne suffit plus, j'écris le code qu'il faut.",
    },
  ],
  whyFreelance: [
    {
      title: 'Un seul interlocuteur',
      text: 'Pas de chef de projet entre nous : vous parlez directement à la personne qui écrit votre code.',
    },
    {
      title: 'Du jargon traduit',
      text: 'Je vous explique chaque choix technique en termes clairs. Vous gardez la main sur votre site.',
    },
    {
      title: 'Du métier, pas seulement du code',
      text: "Avant le web, j'ai travaillé sur la facturation santé et l'analyse de données. Je pars de vos enjeux business.",
    },
  ],
  audit: {
    title: 'Un audit de votre site, offert',
    intro:
      "Envoyez-moi l'adresse de votre site. Je l'analyse et vous renvoie un compte rendu clair, avec les points à corriger en priorité. Gratuit et sans engagement.",
    points: [
      'Vitesse de chargement sur mobile et ordinateur',
      'Référencement technique (balises, indexation, structure)',
      'Sécurité : versions, extensions, certificat, sauvegardes',
      'Expérience mobile et lisibilité',
    ],
  },
}

export const statsDefaults = {
  speed: {
    percent: 53,
    seconds: 3,
    label:
      'des visites sur mobile sont abandonnées quand la page met plus de 3 secondes à charger.',
    source: 'Google, « The Need for Mobile Speed », 2016',
    sourceUrl: 'https://blog.google/products/admanager/the-need-for-mobile-speed/',
  },
  speedSecondary: [
    {
      value: '+32 %',
      label: 'de risque de rebond quand le chargement passe de 1 à 3 secondes.',
      source: 'Google / SOASTA, 2017',
      sourceUrl: 'https://www.thinkwithgoogle.com/data/page-load-time-statistics/',
    },
    {
      value: '+8,4 %',
      label: 'de conversions pour un site e-commerce qui gagne 0,1 seconde.',
      source: 'Deloitte pour Google, « Milliseconds Make Millions », 2020',
      sourceUrl: 'https://web.dev/case-studies/milliseconds-make-millions',
    },
  ],
  ageing: {
    value: '2 ans et 1\u00a0mois',
    label:
      "C'est la durée de vie moyenne du site d'une grande marque avant sa refonte, d'après l'historique de 50 sites sur Internet Archive.",
    source: 'Orbit Media, « What is the average website lifespan? »',
    sourceUrl: 'https://www.orbitmedia.com/blog/website-lifespan-and-you/',
  },
  ageingSecondary: [
    {
      value: '50 ms',
      label: 'suffisent à un visiteur pour se faire un avis sur l’apparence d’un site.',
      source: 'Lindgaard et al., Behaviour & Information Technology, 2006',
      sourceUrl: 'https://doi.org/10.1080/01449290500330448',
    },
    {
      value: '22 %',
      label:
        'des refontes sont d’abord motivées par un design devenu daté. C’est la première raison citée.',
      source: 'Orbit Media, sondage clients',
      sourceUrl: 'https://www.orbitmedia.com/blog/website-lifespan-and-you/',
    },
  ],
}

export type Stat = { value: string; label: string; source: string; sourceUrl?: string | null }

export const projectsDefaults = [
  {
    title: "J'adore Niort",
    slug: 'jadore-niort',
    category: 'Magazine culturel',
    excerpt:
      "Magazine culturel gratuit couvrant Niort et La Rochelle : musique, mode, gastronomie. Site et téléchargement des numéros.",
    url: 'https://jadoreniort.fr/',
    cover: '/projects/jadore-niort.jpg',
    stack: ['WordPress', 'Elementor', 'SEO'],
    color: '#FF7A5C',
  },
  {
    title: 'Metal Obs’',
    slug: 'metal-obs',
    category: 'Webzine metal',
    excerpt:
      'Webzine metal : chroniques, interviews, comptes rendus de concerts, et le magazine papier en téléchargement.',
    url: 'https://www.metalobs.com/',
    cover: '/projects/metal-obs.jpg',
    stack: ['WordPress', 'Sur mesure'],
    color: '#15123A',
  },
  {
    title: 'Groupe Franc',
    slug: 'groupe-franc',
    category: 'Architecture',
    excerpt: "Site vitrine d'un cabinet d'architectes, galeries de réalisations plein écran.",
    url: 'https://groupefranc.com/',
    cover: '/projects/groupe-franc.jpg',
    stack: ['WordPress', 'Performance'],
    color: '#7B4FE0',
  },
  {
    title: 'Rémi Delecroix',
    slug: 'remi-delecroix',
    category: 'Photographe et vidéaste',
    excerpt:
      'Photographe et vidéaste de mariage à Lille : galeries photo et vidéo, témoignages, contact. Images optimisées pour charger vite.',
    url: 'https://remi-delecroix.com/',
    cover: '/projects/remi-delecroix.jpg',
    stack: ['WordPress', 'Optimisation images'],
    color: '#FFD45E',
  },
  {
    title: 'Melilli',
    slug: 'melilli',
    category: 'Orfèvre, bijoux en argent',
    excerpt:
      "Boutique en ligne de l'orfèvre Olivier Melilli : bijoux et objets en argent forgés main, d'inspiration végétale, et stages d'initiation.",
    url: 'https://silver.melilli.fr/',
    cover: '/projects/melilli.jpg',
    stack: ['WooCommerce', 'E-commerce'],
    color: '#7CE8CF',
  },
  {
    title: 'IANWILL',
    slug: 'ianwill',
    category: 'Groupe de metalcore',
    excerpt: 'Site du groupe de metalcore : musique, clips, dates de concert et boutique officielle.',
    url: 'https://ianwillofficial.com/',
    cover: '/projects/ianwill.jpg',
    stack: ['WordPress', 'Boutique'],
    color: '#2D2770',
  },
]

export const experiencesDefaults = [
  {
    role: 'Développeur web freelance',
    company: 'Indépendant',
    place: 'Lille',
    period: 'Depuis 2020',
    text: 'Sites vitrines et e-commerce, intégration de maquettes, optimisation SEO et performance, développements spécifiques Symfony, maintenance et formation des clients.',
  },
  {
    role: 'Production Expert',
    company: 'Decathlon',
    place: "Villeneuve-d'Ascq",
    period: 'Depuis 2023',
    text: "Garant de la fonctionnalité au sein d'une équipe de développeurs, lien entre utilisateurs et API, analyse de données, gestion des incidents de production.",
  },
  {
    role: 'Développeur back-end',
    company: 'Giphar Technologies',
    place: 'Loos',
    period: '2020 – 2023',
    text: 'Module de facturation tiers-payant, optimisation SQL, interfaçage matériel (lecteurs Vitale, terminaux de paiement), support niveau 3.',
  },
  {
    role: 'Développeur web',
    company: 'COMUE Lille Nord de France',
    place: "Villeneuve-d'Ascq",
    period: '2018 – 2019',
    text: 'CMS TYPO3, PHP, HTML et CSS.',
  },
  {
    role: 'Formation développeur intégrateur web',
    company: 'OpenClassrooms',
    place: 'Lille',
    period: '2018 – 2019',
    text: 'Diplôme de niveau III (bac +2) en réalisation d’applications web.',
  },
  {
    role: 'Chargé de reporting',
    company: 'Crédit Agricole Consumer Finance',
    place: 'Roubaix',
    period: '2016 – 2017',
    text: 'Tableaux de bord et suivi des KPI commerciaux, extraction de données SQL et Excel.',
  },
]

export const skillsDefaults = [
  {
    name: 'WordPress',
    description:
      'Le CMS le plus utilisé au monde : vous modifiez vous-même vos pages et vos articles, sans toucher au code.',
  },
  {
    name: 'WooCommerce',
    description:
      'L’extension e-commerce de WordPress : catalogue, panier, paiement en ligne et suivi des commandes.',
  },
  {
    name: 'Symfony',
    description:
      'Un framework PHP robuste pour développer des fonctionnalités sur mesure, quand un plugin ne suffit plus.',
  },
  {
    name: 'Next.js',
    description:
      'Un framework React pour des sites très rapides et bien référencés. Ce site est construit avec.',
  },
  {
    name: 'PHP',
    description:
      'Le langage côté serveur derrière WordPress et Symfony, qui fait tourner une grande partie du web.',
  },
  {
    name: 'JavaScript',
    description:
      'Le langage qui rend les pages vivantes : animations, formulaires, contenus qui se mettent à jour.',
  },
  {
    name: 'HTML / CSS / Sass',
    description:
      'La structure et le style des pages : mise en page, couleurs, typographie et adaptation au mobile.',
  },
  {
    name: 'MySQL',
    description:
      'La base de données qui stocke vos contenus, vos clients et vos commandes de façon fiable.',
  },
]
