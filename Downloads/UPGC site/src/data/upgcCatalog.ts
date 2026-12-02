import {
  CourseResource,
  LibraryBook,
  NewsEventItem,
  PortalTab,
} from '../types/upgc';

export const UPGC_ASSETS = {
  heroCampus: '/src/assets/images/hero_upgc_campus_1796172028845.jpg',
  calaoEmblem: '/src/assets/images/upgc_calao_emblem_1796172028904.jpg',
  sciencesLab: '/src/assets/images/ufr_sciences_lab_1796172029321.jpg',
  igaField: '/src/assets/images/ufr_iga_agropastoral_1796172030896.jpg',
  libraryRoom: '/src/assets/images/library_upgc_reading_1796172028816.jpg',
} as const;

export const OFFICIAL_STATS = [
  {
    id: 'faculty',
    target: 808,
    label: 'Enseignant-chercheurs et chercheurs',
    detail: 'Encadrement LMD & laboratoires',
  },
  {
    id: 'pat',
    target: 347,
    label: 'Personnel administratif et technique (PAT)',
    detail: 'Scolarité, gestion & appui campus',
  },
  {
    id: 'students',
    target: 11551,
    label: 'Étudiants inscrits',
    detail: 'Licence · Master · Doctorat · CFC',
  },
] as const;

export interface AcademicUnit {
  id: string;
  shortName: string;
  fullName: string;
  director: string;
  description: string;
  cycle: string;
  orientationCriteria: string;
  departments: string[];
  targetAudiences?: string[];
  image?: string;
}

export const ACADEMIC_UNITS: AcademicUnit[] = [
  {
    id: 'sciences-biologiques',
    shortName: 'Sciences Biologiques',
    fullName: 'UFR des Sciences Biologiques',
    director: 'Pôle Sciences Fondamentales & Vie',
    description:
      'Ce pôle réunit cinq départements axés sur les sciences fondamentales, dont la biochimie, les géosciences, la biologie végétale, la biologie animale ainsi que les mathématiques, physique et chimie.',
    cycle: 'Licence · Master · Doctorat (LMD)',
    orientationCriteria:
      'Baccalauréat séries C ou D (ou équivalent reconnu). Moyenne pondérée en Mathématiques, Physique-Chimie et SVT conforme aux critères nationaux d’orientation MESRS.',
    departments: [
      'Géosciences',
      'Biochimie-Génétique',
      'Biologie Végétale',
      'Biologie Animale',
      'Mathématiques, Physique, Chimie',
    ],
    image: UPGC_ASSETS.sciencesLab,
  },
  {
    id: 'sciences-sociales',
    shortName: 'Sciences Sociales',
    fullName: 'UFR des Sciences Sociales',
    director: 'Pôle Droit, Économie & Humanités',
    description:
      'Cette faculté compte six départements couvrant notamment le droit, l’économie, la géographie, l’histoire, la philosophie et la sociologie.',
    cycle: 'Licence · Master · Doctorat (LMD)',
    orientationCriteria:
      'Baccalauréat séries A1, A2, B, C, D ou G2 selon la mention visée (Économie, Droit, Géographie, Sociologie, Histoire, Philosophie).',
    departments: [
      'Géographie',
      'Histoire',
      'Économie',
      'Philosophie',
      'Sociologie',
      'Droit',
    ],
  },
  {
    id: 'lettres-arts',
    shortName: 'Lettres et des Arts',
    fullName: 'UFR des Lettres et des Arts',
    director: 'Pôle Langues, Communication & Culture',
    description:
      'Cette unité dispense des enseignements en sciences de l’information et de la communication, anglais et lettres modernes.',
    cycle: 'Licence · Master · Doctorat (LMD)',
    orientationCriteria:
      'Baccalauréat séries A1, A2, C ou D avec de solides aptitudes rédactionnelles en français, en anglais et en communication.',
    departments: [
      "Sciences de l'Information et de la Communication",
      'Lettres Modernes',
      'Anglais',
    ],
  },
  {
    id: 'medecine',
    shortName: 'Médecine',
    fullName: 'UFR de Médecine',
    director: 'Pôle Sciences Médicales & Santé Publique',
    description:
      'Ouverte récemment, cette faculté forme aux spécialités médicales et chirurgicales, à la santé de la mère et de l’enfant ainsi qu’à la santé publique.',
    cycle: 'Doctorat d’État en Médecine · Spécialités',
    orientationCriteria:
      'Baccalauréat séries C ou D de l’année en cours avec excellence en Biologie, Chimie, Physique et Mathématiques ; sélection sur étude de dossier MESRS.',
    departments: [
      'Médecine et spécialités médicales',
      'Chirurgie et spécialités chirurgicales',
      "Santé de la Mère et de l'Enfant",
      'Sciences fondamentales et biologiques',
      'Santé publique et spécialités connexes',
    ],
  },
  {
    id: 'iga',
    shortName: 'Institut Agropastoral (IGA)',
    fullName: 'Institut de Gestion Agropastorale (IGA)',
    director: 'Pôle Ingénierie & Développement Rural',
    description:
      'École spécialisée proposant trois filières dédiées à l’agriculture, l’économie et gestion agropastorale, et la zootechnie.',
    cycle: 'Licence Professionnelle · Master Professionnel',
    orientationCriteria:
      'Baccalauréat séries C, D ou technique agricole (BTA), concours ou sélection de dossier selon les quotas d’accueil.',
    departments: [
      'Agriculture',
      'Économie et Gestion Agropastorale',
      'Zootechnie',
    ],
    image: UPGC_ASSETS.igaField,
  },
  {
    id: 'cfc',
    shortName: 'Formation Continue (CFC)',
    fullName: 'Centre de Formation Continue (CFC)',
    director: 'Pôle Perfectionnement & Reconversion Professionnelle',
    description:
      'Le CFC est ouvert aux adultes qui ont quitté le système éducatif et qui souhaitent parfaire ou acquérir des connaissances universitaires, notamment dans la gestion, le numérique et le management.',
    cycle: 'Certificats · Licences & Masters Professionnels',
    orientationCriteria:
      'Admission sur étude de dossier professionnel et validation des acquis académiques ou d’expérience (Contact CFC : +225 07 78 88 81 51).',
    targetAudiences: [
      'Instituteurs titulaires du BAC',
      'Enseignants des lycées et collèges diplômés de l’ENS ou des universités',
      'Tout autre travailleur soucieux d’acquérir un profil universitaire solide',
    ],
    departments: [
      'Gestion des Organisations & Finance',
      'Ingénierie du Numérique & Systèmes',
      'Management & Entrepreneuriat',
    ],
  },
];

export const GOVERNANCE_DATA = {
  history: [
    {
      year: '1996',
      title: "Création de l'URES de Korhogo",
      detail:
        "Ouverture de l'Unité Régionale d'Enseignement Supérieur (URES) de Korhogo, premier pôle universitaire public du nord de la Côte d'Ivoire.",
    },
    {
      year: '10 oct. 2012',
      title: 'Décret portant création de l’UPGC',
      detail:
        "Transformation institutionnelle de l'URES en Université Peleforo Gon Coulibaly par décret présidentiel, adoptant pleinement le système LMD.",
    },
    {
      year: '09 nov. 2024',
      title: 'Inauguration du Laboratoire Amadou Gon Coulibaly (Karité)',
      detail:
        'Inauguration des laboratoires de micropropagation in vitro et de contrôle qualité du beurre et des sous-produits du karité par M. Fidèle Gboroton SARRASSORO, Ministre-Directeur de Cabinet du Président de la République.',
    },
  ],
  patriarch: {
    name: 'Le Patriarche Peleforo Gbon Coulibaly',
    summary:
      "Figure historique tutélaire de Korhogo et bâtisseur de concorde, le Patriarche Peleforo Gbon Coulibaly incarne l'enracinement culturel, l'hospitalité et le sens du service public qui fondent l'identité de l'université. Le Calao, oiseau emblématique du patrimoine sénoufo, symbolise la sagesse, la prévoyance et l'élévation intellectuelle.",
  },
  presidency: [
    {
      role: 'Présidence de l’Université',
      holder: 'Professeure Aoua Sougo Coulibaly',
      detail: 'Direction générale, représentation officielle et pilotage stratégique de l’UPGC.',
    },
    {
      role: 'Vice-présidence P.V.U.',
      holder: 'Vice-président chargé de la Pédagogie et de la Vie Universitaire',
      detail: 'Coordination des UFR, programmes LMD, scolarité et vie estudiantine.',
    },
    {
      role: 'Vice-présidence R.I.T.R.E.',
      holder:
        'Vice-président chargé de la Recherche, de l’Innovation Technologique et des Relations Extérieures',
      detail: 'Laboratoires, OREN, CRAK, coopération internationale et valorisation scientifique.',
    },
    {
      role: 'Secrétariat Général',
      holder: 'Secrétaire Générale & Secrétaire Général Adjoint',
      detail: 'Administration centrale, coordination des directions et actes réglementaires.',
    },
  ],
  directions: [
    'Direction des Ressources Humaines',
    'Direction des Affaires Financières et des Moyens Généraux',
    'Direction de la Scolarité Centrale',
    'Direction de la Planification, du Suivi et de l’Évaluation',
  ],
};

export const KARITE_LAB_SPOTLIGHT = {
  title:
    'Laboratoire Amadou GON COULIBALY de micropropagation in vitro et de contrôle qualité du beurre et des sous-produits du karité',
  inaugurationDate: 'Samedi 09 novembre 2024',
  inaugurator:
    'Monsieur Fidèle Gboroton SARRASSORO, Ministre-Directeur de Cabinet du Président de la République',
  summary:
    'Logés au sein de l’Université Peleforo GON COULIBALY, ces laboratoires œuvrent à l’amélioration de la qualité du beurre de karité et de ses dérivés. Ils ont également pour mission de mener des recherches approfondies et de développer des solutions durables qui renforcent la résilience des communautés face aux défis du changement climatique.',
};

export const RESEARCH_CENTERS = [
  {
    id: 'karite-lab',
    code: 'Lab. Amadou Gon Coulibaly',
    title: 'Micropropagation in vitro & Contrôle Qualité du Karité',
    focus:
      'Inauguré le 09 novembre 2024 : amélioration du beurre de karité, normalisation physico-chimique et résilience climatique des filières rurales.',
  },
  {
    id: 'oren',
    code: 'OREN',
    title: 'Observatoire de Recherche en Environnement de Nambekaha',
    focus:
      'Suivi hydrologique, biodiversité des savanes, climatologie et gestion durable des bassins versants.',
  },
  {
    id: 'crak',
    code: 'CRAK',
    title: 'Centre Africain de Recherches et d’Applications sur le Karité',
    focus:
      'Génétique du karité, valorisation agroalimentaire et cosmétique, autonomisation des filières féminines.',
  },
  {
    id: 'labs',
    code: 'Laboratoires & Publications',
    title: 'Laboratoires Associés, Projets & Thèses',
    focus:
      'Biochimie appliquée, géosciences minières, santé publique, droit foncier et publications indexées CAMES.',
  },
];

export const COOPERATION_PARTNERS = [
  {
    name: 'Ministère de l’Enseignement Supérieur et de la Recherche Scientifique (MESRS)',
    scope: 'Tutelle académique, orientations & bourses nationales',
  },
  {
    name: 'CAMES & CRUFAOCI',
    scope: 'Accréditation LMD & mobilité interuniversitaire ouest-africaine',
  },
  {
    name: 'Agence Universitaire de la Francophonie (AUF)',
    scope: 'Campus numérique francophone & pédagogie hybride',
  },
  {
    name: 'American Space Korhogo (Ambassade des États-Unis)',
    scope: 'Culture numérique, leadership, anglais académique & entrepreneuriat',
  },
];

export interface OfficialCommunique {
  id: string;
  tag: string;
  category: 'scolarite' | 'these' | 'administration';
  title: string;
  summary: string;
  details: string[];
  actionLabel?: string;
  secondaryActionLabel?: string;
}

export const OFFICIAL_COMMUNIQUES: OfficialCommunique[] = [
  {
    id: 'comm-rentree-2026',
    tag: "Note d'information",
    category: 'scolarite',
    title: 'RENTRÉE ACADÉMIQUE 2026 - 2027',
    summary:
      'Calendrier officiel de reprise des activités pédagogiques, d’accueil des nouveaux bacheliers et d’ouverture des amphithéâtres pour l’ensemble des UFR, de l’IGA et du CFC.',
    details: [
      'Démarrage des préinscriptions et réinscriptions en ligne via le Portail Étudiant UPGC.',
      'Accueil des étudiants de première année (Licence 1) et remise des emplois du temps GRR par chaque scolarité d’UFR.',
      'Renseignement Scolarité Centrale : +225 07 09 01 09 04.',
    ],
  },
  {
    id: 'comm-reinscription-2026',
    tag: 'Communiqué scolarité',
    category: 'scolarite',
    title: 'REINSCRIPTION RENTRÉE ACADÉMIQUE 2026 - 2027 — Liste des pièces à fournir',
    summary:
      'La Scolarité Centrale rappelle les pièces justificatives exigées pour la validation administrative des dossiers d’inscription et de réinscription.',
    details: [
      '1. Fiche de préinscription / réinscription générée sur le portail UPGC.',
      '2. Quittance de paiement des droits d’inscription (TresorPay ou guichet agréé).',
      '3. Copie de l’extrait d’acte de naissance et de la Carte Nationale d’Identité (ou attestation).',
      '4. Relevés de notes de l’année antérieure (pour réinscription) ou attestation de réussite au BAC.',
      '5. Deux (02) photos d’identité récentes sur fond clair et certificat de visite médicale universitaire.',
    ],
  },
  {
    id: 'comm-equivalence',
    tag: 'Communiqué',
    category: 'scolarite',
    title: 'ÉQUIVALENCE ET AUTORISATION D’INSCRIPTION',
    summary:
      'Procédure de dépôt des demandes d’équivalence de diplômes étrangers ou de transfert universitaire auprès de la Vice-présidence P.V.U. et de la Scolarité Centrale.',
    details: [
      'Les dossiers doivent comporter les relevés de notes certifiés, les programmes détaillés des UE validées et une lettre motivée adressée à Madame la Présidente de l’UPGC.',
      'Dépôt physique au Secrétariat de la Scolarité Centrale (Dohkaha, Korhogo) ou suivi dématérialisé depuis l’espace membre.',
    ],
  },
  {
    id: 'comm-these',
    tag: 'Communiqué · Recherche',
    category: 'these',
    title: "Appel à candidature pour les inscriptions en première année de thèse à l'UPGC",
    summary:
      'Ouverture des candidatures en École Doctorale pour les titulaires d’un Master Recherche ou diplôme équivalent dans les disciplines des UFR Sciences Biologiques, Sciences Sociales, Lettres et Arts et IGA.',
    details: [
      'Le dossier de candidature comprend la fiche individuelle de candidature dûment renseignée, le formulaire de projet de recherche signé par le directeur de thèse pressenti, le mémoire de Master et les relevés certifiés.',
      'Utilisez les boutons ci-dessous pour consulter et imprimer les formulaires officiels de candidature.',
    ],
    actionLabel: 'Télécharger la fiche individuelle de candidature',
    secondaryActionLabel: 'Télécharger le formulaire de projet de recherche',
  },
  {
    id: 'comm-demandes-2025',
    tag: 'Communiqué',
    category: 'administration',
    title: 'Demandes administratives et académiques 2025 - 2026',
    summary:
      'Traitement des attestations de réussite, relevés de notes certifiés, transferts inter-UFR et demandes de suspension d’année académique.',
    details: [
      'Les demandes sont centralisées par la Direction de la Scolarité Centrale avec un délai indicatif de traitement de 72 heures ouvrées.',
      'Les retraits s’effectuent sur présentation de la carte d’étudiant ou d’une pièce d’identité en cours de validité.',
    ],
  },
  {
    id: 'comm-mesrs',
    tag: 'Communiqué MESRS',
    category: 'administration',
    title: 'COMMUNIQUÉ MESRS & Signature de convention',
    summary:
      'Orientations nationales du Ministère de l’Enseignement Supérieur et de la Recherche Scientifique et nouvelles conventions de partenariat académique et de recherche.',
    details: [
      'Application des directives nationales LMD, bourses et mobilités interuniversitaires.',
      'Renforcement des conventions de stage entre l’UPGC, les structures agro-industrielles des Savanes et les centres de recherche nationaux.',
    ],
  },
];

export interface VideoStoryItem {
  id: string;
  badge: string;
  title: string;
  ufr: string;
  duration: string;
  summary: string;
  image: string;
}

export const VIDEOTHEQUE_ITEMS: VideoStoryItem[] = [
  {
    id: 'vid-nov-bleu-soc',
    badge: 'À la une · Novembre Bleu 2026',
    title: "L'UFR des Sciences Sociales se mobilise pour la lutte contre le cancer de la prostate.",
    ufr: 'UFR des Sciences Sociales',
    duration: '04:18',
    summary:
      'Conférence de sensibilisation, échanges avec les praticiens de santé et mobilisation de la communauté estudiantine autour du dépistage précoce.',
    image: UPGC_ASSETS.heroCampus,
  },
  {
    id: 'vid-nov-bleu-let',
    badge: 'Novembre Bleu 2026',
    title:
      "L'UFR des Lettres et des Arts de l'UPGC s'engage dans la lutte contre le cancer de la prostate, par la sensibilisation au dépistage précoce.",
    ufr: 'UFR des Lettres et des Arts',
    duration: '03:45',
    summary:
      'Campagne de communication étudiante, tables rondes et diffusion de messages de prévention sur le campus de Dohkaha.',
    image: UPGC_ASSETS.libraryRoom,
  },
  {
    id: 'vid-nov-bleu-med',
    badge: 'Novembre Bleu 2026',
    title:
      "L'UFR de Médecine de l'UPGC s'engage pour la sensibilisation et le dépistage précoce des cancers masculins.",
    ufr: 'UFR de Médecine',
    duration: '05:12',
    summary:
      'Ateliers d’information médicale animés par les enseignants-chercheurs et internes de l’UFR de Médecine au bénéfice du personnel PAT, des enseignants et des étudiants.',
    image: UPGC_ASSETS.sciencesLab,
  },
  {
    id: 'vid-cancer-sein',
    badge: 'Santé Campus',
    title: "L'UPGC mobilisée contre le cancer du sein.",
    ufr: 'Présidence & Espace Genre',
    duration: '04:50',
    summary:
      'Journée institutionnelle de sensibilisation, marche académique sur le campus de Korhogo et consultations d’orientation préventive.',
    image: UPGC_ASSETS.igaField,
  },
];

export const OFFICIAL_CONTACTS = {
  address: 'Dohkaha, route Abidjan · BP 1328 Korhogo, Côte d’Ivoire',
  email: 'info@upgc.edu.ci',
  secretariatEmail: 'secretariat.general@upgc.edu.ci',
  phonesGeneral: ['+225 01 71 51 58 59', '+225 07 48 61 71 14'],
  phoneScolarite: '+225 07 09 01 09 04',
  phoneCfc: '+225 07 78 88 81 51',
  phoneAbidjan: '+225 07 59 75 70 19',
};

export interface DigitalServiceCard {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  portalTab: PortalTab | null;
  requiresAuth: boolean;
}

export const DIGITAL_SERVICES: DigitalServiceCard[] = [
  {
    id: 'genie',
    name: 'Génie',
    subtitle: 'Gestion Pédagogique',
    description: 'Notes LMD, maquettes de cours, relevés et attestations de réussite.',
    portalTab: 'genie',
    requiresAuth: true,
  },
  {
    id: 'grr',
    name: 'GRR',
    subtitle: 'Emplois du temps',
    description: 'Réservation de salles, amphithéâtres et calendriers hebdomadaires.',
    portalTab: 'grr',
    requiresAuth: true,
  },
  {
    id: 'bibliotheque',
    name: 'Bibliothèque',
    subtitle: 'Catalogue & Réservation',
    description: 'Consultation numérique à distance et réservation d’ouvrages physiques.',
    portalTab: 'bibliotheque',
    requiresAuth: false,
  },
  {
    id: 'american-space',
    name: 'American Space',
    subtitle: 'Ressources & Langues',
    description: 'Ateliers d’anglais, clubs de débat, mentorat et accès documentaire.',
    portalTab: null,
    requiresAuth: false,
  },
  {
    id: 'actualite',
    name: 'Actualité',
    subtitle: 'Communiqués & Vie Campus',
    description: 'Communiqués officiels, rentrée 2026-2027, thèses et vidéothèque.',
    portalTab: null,
    requiresAuth: false,
  },
  {
    id: 'espace-genre',
    name: 'Espace Genre',
    subtitle: 'Équité & Inclusion',
    description: 'Cellule d’écoute, mentorat scientifique féminin et leadership étudiant.',
    portalTab: null,
    requiresAuth: false,
  },
  {
    id: 'alumni',
    name: 'Alumni',
    subtitle: 'Réseau des Diplômés',
    description: 'Insertion professionnelle, annuaire des promotions et parrainage.',
    portalTab: null,
    requiresAuth: false,
  },
  {
    id: 'mail',
    name: 'Mail institutionnel',
    subtitle: 'Messagerie & Cloud',
    description: 'Communication officielle @upgc.edu.ci, messagerie et espace projet.',
    portalTab: 'messagerie',
    requiresAuth: true,
  },
];

export const INITIAL_COURSE_RESOURCES: Omit<CourseResource, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'res-bio-1',
    ufr: 'UFR des Sciences Biologiques',
    department: 'Biochimie-Génétique',
    title: 'Enzymologie métabolique et génétique moléculaire',
    instructorName: 'Pr Koné Tiémoko',
    level: 'Licence 3',
    summary:
      'Cinétique enzymatique, régulation allostérique, réplication et expression génique avec protocoles de travaux pratiques.',
    resourceType: 'syllabus',
    authorId: 'upgc-faculty-1',
  },
  {
    id: 'res-bio-2',
    ufr: 'UFR des Sciences Biologiques',
    department: 'Géosciences',
    title: 'Cartographie géologique du socle birrimien',
    instructorName: 'Dr Coulibaly Brahima',
    level: 'Master 1',
    summary:
      'Analyse structurale des formations du nord ivoirien, télédétection et pétrographie appliquée aux ressources hydriques.',
    resourceType: 'cours',
    authorId: 'upgc-faculty-2',
  },
  {
    id: 'res-soc-1',
    ufr: 'UFR des Sciences Sociales',
    department: 'Droit',
    title: 'Droit administratif général et décentralisation',
    instructorName: 'Dr Soro Kafougo',
    level: 'Licence 2',
    summary:
      'Organisation des collectivités territoriales, actes administratifs unilatéraux et contentieux de la légalité.',
    resourceType: 'cours',
    authorId: 'upgc-faculty-3',
  },
  {
    id: 'res-soc-2',
    ufr: 'UFR des Sciences Sociales',
    department: 'Économie',
    title: 'Économie du développement agropastoral',
    instructorName: 'Pr Yeo N’Golo',
    level: 'Master 1',
    summary:
      'Chaînes de valeur agricoles, financement rural et politiques publiques de transformation locale dans la région des Savanes.',
    resourceType: 'td',
    authorId: 'upgc-faculty-4',
  },
  {
    id: 'res-let-1',
    ufr: 'UFR des Lettres et des Arts',
    department: "Sciences de l'Information et de la Communication",
    title: 'Journalisme institutionnel et communication publique',
    instructorName: 'Dr Ouattara Mariam',
    level: 'Licence 3',
    summary:
      'Techniques rédactionnelles, stratégie éditoriale numérique et gestion de l’information scientifique.',
    resourceType: 'syllabus',
    authorId: 'upgc-faculty-5',
  },
  {
    id: 'res-med-1',
    ufr: 'UFR de Médecine',
    department: 'Santé publique et spécialités connexes',
    title: 'Épidémiologie clinique et biostatistiques appliquées',
    instructorName: 'Pr Bamba Lassina',
    level: 'Doctorat 1',
    summary:
      'Mesures de morbidité, conception d’enquêtes épidémiologiques et surveillance sanitaire communautaire.',
    resourceType: 'cours',
    authorId: 'upgc-faculty-6',
  },
  {
    id: 'res-iga-1',
    ufr: 'Institut de Gestion Agropastorale (IGA)',
    department: 'Agriculture',
    title: 'Agronomie durable des savanes et agroforesterie du karité',
    instructorName: 'Dr Silué Pénatien',
    level: 'Licence Pro 3',
    summary:
      'Gestion intégrée de la fertilité des sols, itinéraires techniques du sorgho et conduite des parcs à karité.',
    resourceType: 'tp',
    authorId: 'upgc-faculty-7',
  },
  {
    id: 'res-cfc-1',
    ufr: 'Centre de Formation Continue (CFC)',
    department: 'Ingénierie du Numérique & Systèmes',
    title: 'Architecture des systèmes d’information et gouvernance cloud',
    instructorName: 'M. Diallo Amadou',
    level: 'Certificat Pro',
    summary:
      'Déploiement d’applications web sécurisées, gestion de bases de données et cybersécurité opérationnelle.',
    resourceType: 'cours',
    authorId: 'upgc-faculty-8',
  },
];

export const INITIAL_LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: 'book-karite-savanes',
    title: 'Écologie et valorisation du karité en Afrique de l’Ouest',
    author: 'Collectif CRAK & Lab. Amadou Gon Coulibaly — UPGC',
    ufr: 'Institut de Gestion Agropastorale (IGA)',
    isbn: '978-2-958142-04-8',
    availableCopies: 6,
    totalCopies: 8,
    publishedYear: 2024,
    digitalExcerpt:
      'Synthèse scientifique issue des travaux du CRAK et du Laboratoire Amadou Gon Coulibaly. Chapitre 1 : Micropropagation in vitro, cartographie des peuplements de Vitellaria paradoxa et contrôle qualité du beurre de karité.',
  },
  {
    id: 'book-biochimie-lmd',
    title: 'Précis de Biochimie Structurale et Métabolique (LMD)',
    author: 'Pr Koné Tiémoko & Dr Touré Awa',
    ufr: 'UFR des Sciences Biologiques',
    isbn: '978-2-958142-11-6',
    availableCopies: 4,
    totalCopies: 10,
    publishedYear: 2025,
    digitalExcerpt:
      'Manuel universitaire couvrant les structures protéiques, la thermodynamique biochimique, le cycle de Krebs et les exercices corrigés destinés aux étudiants de Licence 1 à Licence 3.',
  },
  {
    id: 'book-droit-public',
    title: 'Institutions Publiques et Décentralisation en Côte d’Ivoire',
    author: 'Dr Soro Kafougo',
    ufr: 'UFR des Sciences Sociales',
    isbn: '978-2-958142-19-2',
    availableCopies: 5,
    totalCopies: 6,
    publishedYear: 2023,
    digitalExcerpt:
      'Analyse juridique de l’autonomie financière des régions et communes, jurisprudence administrative et réformes récentes de l’administration territoriale.',
  },
  {
    id: 'book-sante-publique',
    title: 'Guide Pratique de Santé Publique et Soins Primaires',
    author: 'Pr Bamba Lassina',
    ufr: 'UFR de Médecine',
    isbn: '978-2-958142-27-7',
    availableCopies: 3,
    totalCopies: 5,
    publishedYear: 2025,
    digitalExcerpt:
      'Protocoles de médecine communautaire, prévention maternelle et infantile, dépistage précoce et méthodologie d’évaluation des programmes de santé rurale.',
  },
  {
    id: 'book-comm-senoufo',
    title: 'Patrimoine Culturel, Oralité et Communication en Pays Sénoufo',
    author: 'Dr Ouattara Mariam',
    ufr: 'UFR des Lettres et des Arts',
    isbn: '978-2-958142-33-8',
    availableCopies: 7,
    totalCopies: 7,
    publishedYear: 2024,
    digitalExcerpt:
      'Étude sémiotique des récits oraux, symbolique du Calao et transition vers les médias numériques dans le nord ivoirien.',
  },
];

export const INITIAL_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'news-rentree-2026',
    title: 'Rentrée académique 2026 - 2027 : Ouverture des inscriptions et réinscriptions en ligne',
    summary:
      'La Direction de la Scolarité Centrale informe les nouveaux bacheliers et étudiants en LMD que le dépôt des dossiers et le suivi des paiements sont ouverts sur le Portail Étudiant sécurisé.',
    category: 'Scolarité Centrale',
    eventDate: 'Rentrée 2026 - 2027',
    location: 'Portail Numérique UPGC · Dohkaha',
    kind: 'actualite',
  },
  {
    id: 'event-karite-lab',
    title: 'Laboratoire Amadou Gon Coulibaly : Journées portes ouvertes Karité & Climat',
    summary:
      'Découverte des unités de micropropagation in vitro et de contrôle qualité du beurre de karité inaugurées le 09 novembre 2024 par M. Fidèle Gboroton SARRASSORO.',
    category: 'Recherche · Karité',
    eventDate: '22 Janvier 2027',
    location: 'Campus UPGC, Dohkaha · Korhogo',
    kind: 'evenement',
  },
  {
    id: 'news-novembre-bleu',
    title: 'Novembre Bleu 2026 : Mobilisation générale des UFR contre les cancers masculins',
    summary:
      'Les UFR Sciences Sociales, Lettres et des Arts, et Médecine mènent des campagnes conjointes de sensibilisation au dépistage précoce du cancer de la prostate sur le campus.',
    category: 'Vie du Campus',
    eventDate: 'Novembre 2026',
    location: 'Amphithéâtres UPGC, Korhogo',
    kind: 'actualite',
  },
  {
    id: 'event-these-appel',
    title: 'Appel à candidature : Inscriptions en première année de thèse à l’UPGC',
    summary:
      'Les titulaires d’un Master Recherche peuvent retirer et soumettre la fiche individuelle de candidature ainsi que le formulaire de projet de recherche auprès de l’École Doctorale.',
    category: 'École Doctorale',
    eventDate: 'Session 2026 - 2027',
    location: 'Vice-présidence R.I.T.R.E.',
    kind: 'evenement',
  },
];

export const GRR_TIMETABLE = [
  {
    day: 'Lundi',
    time: '08:00 - 10:00',
    course: 'Biochimie Structurale (BIO-301)',
    room: 'Amphi A · Sciences Biologiques',
    instructor: 'Pr Koné Tiémoko',
    ufr: 'UFR des Sciences Biologiques',
  },
  {
    day: 'Lundi',
    time: '10:30 - 12:30',
    course: 'Droit Administratif Général (DRT-202)',
    room: 'Salle S2 · Sciences Sociales',
    instructor: 'Dr Soro Kafougo',
    ufr: 'UFR des Sciences Sociales',
  },
  {
    day: 'Mardi',
    time: '08:30 - 11:30',
    course: 'Travaux Pratiques Micropropagation & Karité',
    room: 'Lab. Amadou Gon Coulibaly / IGA',
    instructor: 'Dr Silué Pénatien',
    ufr: 'Institut de Gestion Agropastorale (IGA)',
  },
  {
    day: 'Mercredi',
    time: '14:00 - 16:00',
    course: 'Anglais Scientifique & Leadership',
    room: 'American Space Korhogo',
    instructor: 'Coordination Coopération',
    ufr: 'UFR des Lettres et des Arts',
  },
  {
    day: 'Jeudi',
    time: '09:00 - 12:00',
    course: 'Épidémiologie Clinique & Biostatistiques',
    room: 'Amphi Médecine M1',
    instructor: 'Pr Bamba Lassina',
    ufr: 'UFR de Médecine',
  },
  {
    day: 'Vendredi',
    time: '15:00 - 18:00',
    course: 'Architecture Systèmes & Cloud Collaboratif',
    room: 'Salle Numérique CFC-04',
    instructor: 'M. Diallo Amadou',
    ufr: 'Centre de Formation Continue (CFC)',
  },
];

export const DEFAULT_ACADEMIC_RECORDS = [
  {
    id: 'demo-ue-1',
    ueCode: 'UPGC-101',
    ueTitle: 'Méthodologie Universitaire & Outils Numériques',
    semester: 'Semestre 1',
    ufr: 'Tronc Commun LMD',
    credits: 4,
    grade: 15.5,
    status: 'admis' as const,
  },
  {
    id: 'demo-ue-2',
    ueCode: 'BIO-204',
    ueTitle: 'Biochimie Cellulaire & Génétique Fondamentale',
    semester: 'Semestre 2',
    ufr: 'UFR des Sciences Biologiques',
    credits: 6,
    grade: 14.25,
    status: 'admis' as const,
  },
  {
    id: 'demo-ue-3',
    ueCode: 'IGA-302',
    ueTitle: 'Systèmes Agropastoraux & Développement Durable',
    semester: 'Semestre 3',
    ufr: 'Institut de Gestion Agropastorale (IGA)',
    credits: 6,
    grade: 16.0,
    status: 'admis' as const,
  },
  {
    id: 'demo-ue-4',
    ueCode: 'SOC-305',
    ueTitle: 'Droit Public, Éthique & Gouvernance Territoriale',
    semester: 'Semestre 4',
    ufr: 'UFR des Sciences Sociales',
    credits: 5,
    grade: 13.75,
    status: 'admis' as const,
  },
];
