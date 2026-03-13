export const company = {
  name: 'Paysages Mercier',
  tagline: 'Créateur de jardins d\'exception',
  address: '12 chemin des Music, 69126 Brindas',
  phone: '04 78 57 12 34',
  email: 'contact@paysages-mercier.fr',
  founded: 2012,
  owner: 'Laurent Mercier',
  employees: 8,
  zone: 'Ouest Lyonnais, Monts du Lyonnais et agglomération',
}

export const stats = [
  { value: 14, suffix: ' ans', label: "d'expérience", countable: true },
  { value: 350, suffix: '+', label: 'jardins créés', countable: true },
  { value: 25000, suffix: ' m²', label: 'aménagés par an', countable: true },
  { display: '4.9/5', label: 'avis Google', countable: false },
]

export const services = [
  {
    id: 'creation-jardins',
    title: 'Création de jardins',
    shortDesc: 'Conception et réalisation de jardins sur-mesure, du jardin contemporain au parc paysager.',
    description: "Chaque jardin est une composition unique. Nous partons de votre terrain, de votre mode de vie et de vos envies pour dessiner un espace qui vous ressemble. Végétaux adaptés au sol et au climat lyonnais, jeux de volumes et de textures, éclairages intégrés — chaque détail est pensé pour que votre jardin soit beau en toute saison.",
    prestations: [
      'Étude paysagère et plan 3D',
      'Terrassement et modelage du terrain',
      'Plantation arbres, arbustes, vivaces',
      'Engazonnement et prairies fleuries',
      'Éclairage paysager',
      'Arrosage automatique intégré',
    ],
    icon: 'Flower2',
  },
  {
    id: 'terrasses',
    title: 'Terrasses & espaces de vie',
    shortDesc: 'Terrasses bois, pierre naturelle ou dalles sur plots pour prolonger votre intérieur.',
    description: "La terrasse est le trait d'union entre votre maison et votre jardin. Bois composite, pierre naturelle, grès cérame sur plots — nous maîtrisons tous les matériaux pour créer un espace de vie extérieur fonctionnel et élégant. Chaque terrasse est dessinée en cohérence avec l'architecture de la maison et le jardin environnant.",
    prestations: [
      'Terrasse bois et composite',
      'Dallage pierre naturelle',
      'Grès cérame sur plots',
      'Pergola et tonnelle',
      'Cuisine extérieure',
      'Éclairage d\'ambiance',
    ],
    icon: 'LayoutGrid',
  },
  {
    id: 'piscines-bassins',
    title: 'Piscines & bassins',
    shortDesc: 'Intégration paysagère de piscines et création de bassins naturalistes.',
    description: "Une piscine ne devrait jamais ressembler à un rectangle posé dans un jardin. Nous travaillons l'intégration paysagère : margelles en pierre, plage végétalisée, éclairage immergé, plantations qui encadrent sans salir. Pour les amateurs de nature, nous créons aussi des bassins naturalistes avec filtration biologique.",
    prestations: [
      'Plage et margelles piscine',
      'Intégration végétale',
      'Bassin naturaliste',
      'Fontaine et jeu d\'eau',
      'Éclairage aquatique',
      'Local technique paysager',
    ],
    icon: 'Waves',
  },
  {
    id: 'clotures-enrochement',
    title: 'Clôtures & enrochement',
    shortDesc: 'Murs de soutènement, enrochements paysagers et clôtures sur-mesure.',
    description: "Le relief est une richesse, pas une contrainte. Nous réalisons des enrochements paysagers qui structurent le terrain tout en s'intégrant naturellement au paysage. Gabions, murets en pierre sèche, palissades bois — chaque solution est choisie pour sa durabilité et son esthétique.",
    prestations: [
      'Enrochement paysager',
      'Mur de soutènement',
      'Gabion décoratif',
      'Clôture bois et composite',
      'Muret en pierre sèche',
      'Portail et claustra',
    ],
    icon: 'Fence',
  },
  {
    id: 'entretien',
    title: 'Entretien de jardins',
    shortDesc: 'Contrats d\'entretien annuels pour garder votre jardin impeccable en toute saison.',
    description: "Un beau jardin s'entretient. Nous proposons des contrats annuels adaptés à la taille et à la complexité de votre jardin. Taille, tonte, désherbage, traitements biologiques, hivernage des plantes fragiles — votre jardin reste beau sans que vous ayez à y penser.",
    prestations: [
      'Tonte et scarification',
      'Taille haies et arbustes',
      'Désherbage et paillage',
      'Traitements phytosanitaires bio',
      'Nettoyage automnal',
      'Hivernage des plantations',
    ],
    icon: 'Scissors',
  },
  {
    id: 'elagage',
    title: 'Élagage & abattage',
    shortDesc: 'Taille douce, élagage en hauteur et abattage sécurisé d\'arbres dangereux.',
    description: "L'arbre est le pilier du jardin — encore faut-il qu'il soit sain et bien formé. Notre équipe intervient en taille douce pour préserver la santé de vos arbres, ou en abattage sécurisé quand un sujet est devenu dangereux. Nacelle, grimpe, démontage sur corde : nous nous adaptons à chaque situation.",
    prestations: [
      'Taille douce et raisonnée',
      'Élagage en hauteur',
      'Abattage sécurisé',
      'Dessouchage mécanique',
      'Taille de formation',
      'Haubanage et soin des arbres',
    ],
    icon: 'TreePine',
  },
]

export const projects = [
  {
    id: 1,
    title: 'Jardin contemporain en restanques',
    location: 'Écully',
    surface: '350 m²',
    category: 'creation',
    description: 'Aménagement complet d\'un jardin en pente avec restanques en pierre, terrasse bois et éclairage paysager intégré.',
    image: '/images/projet-ecully.webp',
  },
  {
    id: 2,
    title: 'Piscine intégrée & jardin méditerranéen',
    location: 'Craponne',
    surface: '500 m²',
    category: 'piscine',
    description: 'Intégration paysagère d\'une piscine avec plage en pierre naturelle, plantations méditerranéennes et éclairage immergé.',
    image: '/images/projet-craponne.webp',
  },
  {
    id: 3,
    title: 'Terrasse suspendue sur jardin',
    location: 'Francheville',
    surface: '80 m²',
    category: 'terrasse',
    description: 'Terrasse en bois composite avec pergola bioclimatique, surplombant un jardin en pente restructuré.',
    image: '/images/projet-francheville.webp',
  },
  {
    id: 4,
    title: 'Jardin zen & bassin naturaliste',
    location: 'Tassin-la-Demi-Lune',
    surface: '200 m²',
    category: 'creation',
    description: 'Jardin d\'inspiration japonaise avec bassin à filtration biologique, pas japonais en ardoise et érables du Japon.',
    image: '/images/projet-tassin.webp',
  },
  {
    id: 5,
    title: 'Enrochement paysager & clôture',
    location: 'Vaugneray',
    surface: '120 ml',
    category: 'enrochement',
    description: 'Enrochement de soutènement sur 120 mètres linéaires avec intégration végétale et clôture bois en crête.',
    image: '/images/projet-vaugneray.webp',
  },
  {
    id: 6,
    title: 'Rénovation jardin & espace détente',
    location: 'Brindas',
    surface: '400 m²',
    category: 'creation',
    description: 'Rénovation complète d\'un jardin vieillissant : nouvelles plantations, coin détente avec brasero et éclairage d\'ambiance.',
    image: '/images/projet-brindas.webp',
  },
]

export const testimonials = [
  {
    name: 'Famille Reynaud',
    location: 'Écully',
    text: 'Laurent et son équipe ont transformé notre terrain en pente en un vrai jardin de rêve. Les restanques en pierre sont magnifiques et tout a été livré dans les délais.',
    rating: 5,
  },
  {
    name: 'Marc B.',
    location: 'Craponne',
    text: "L'intégration de la piscine dans le jardin est bluffante — on ne dirait pas du tout un ajout. Les plantations autour créent une vraie ambiance. Travail soigné du début à la fin.",
    rating: 5,
  },
  {
    name: 'Isabelle P.',
    location: 'Tassin-la-Demi-Lune',
    text: "Notre jardin zen est exactement ce qu'on avait imaginé. Le bassin avec les nénuphars est un bonheur au quotidien. Équipe discrète, propre et très professionnelle.",
    rating: 5,
  },
]

export const certifications = [
  { name: 'Qualipaysage', description: 'Qualification professionnelle du paysage' },
  { name: 'Certiphyto', description: 'Certification produits phytosanitaires' },
  { name: 'Éco-Jardin', description: 'Label de gestion écologique des espaces verts' },
]

export const projectCategories = [
  { id: 'all', label: 'Tous' },
  { id: 'creation', label: 'Création' },
  { id: 'terrasse', label: 'Terrasse' },
  { id: 'piscine', label: 'Piscine' },
  { id: 'enrochement', label: 'Enrochement' },
]

export const processSteps = [
  {
    title: 'Visite & écoute',
    description: 'Nous venons chez vous pour découvrir votre terrain, comprendre vos envies et prendre les mesures.',
    icon: 'Eye',
  },
  {
    title: 'Conception',
    description: 'Notre paysagiste dessine votre futur jardin : plan, choix des végétaux, matériaux, éclairages.',
    icon: 'PenTool',
  },
  {
    title: 'Devis détaillé',
    description: 'Un chiffrage clair, poste par poste, avec un planning prévisionnel. Sans surprise.',
    icon: 'FileText',
  },
  {
    title: 'Réalisation',
    description: 'Notre équipe intervient avec son propre matériel. Un chef de chantier vous tient informé.',
    icon: 'Shovel',
  },
  {
    title: 'Suivi & garantie',
    description: 'Nous repassons à 3 mois et 1 an pour vérifier les plantations et ajuster si nécessaire.',
    icon: 'ShieldCheck',
  },
]

export const values = [
  {
    title: 'Respect du vivant',
    description: 'Nous travaillons avec la nature, pas contre elle. Végétaux adaptés, traitements biologiques, gestion de l\'eau raisonnée.',
    icon: 'Leaf',
  },
  {
    title: 'Sur-mesure',
    description: 'Aucun jardin ne se ressemble. Chaque projet est dessiné en fonction du terrain, du climat et de votre mode de vie.',
    icon: 'Compass',
  },
  {
    title: 'Pérennité',
    description: 'Un jardin doit être plus beau dans 10 ans qu\'à sa livraison. Nous pensons chaque plantation sur le long terme.',
    icon: 'Timer',
  },
]

export const zones = [
  'Brindas', 'Craponne', 'Francheville', 'Tassin-la-Demi-Lune',
  'Écully', 'Vaugneray', 'Chaponost', 'Messimy',
  'Sainte-Foy-l\'Argentière', 'Saint-Genis-les-Ollières', 'Grézieu-la-Varenne', 'Pollionnay',
]

export const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Réalisations', href: '/realisations' },
  { name: 'À propos', href: '/a-propos' },
  { name: 'Contact', href: '/contact' },
]
