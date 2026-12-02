/* Textes généraux du site. Données réelles reprises de src/data/upgcCatalog.ts.
   Les éléments marqués [À VALIDER] / draft sont des exemples à confirmer par l'UPGC. */
import { L } from '../i18n/LocaleProvider';
import { GOVERNANCE_DATA, OFFICIAL_CONTACTS, UPGC_ASSETS } from '../data/upgcCatalog';
import type { HeroCaption, HeroShot, Localized, StatItem } from '../types';

export const SITE = {
  name: 'Université Peleforo Gon Coulibaly',
  acronym: 'UPGC',
  city: 'Korhogo',
  country: L("Côte d'Ivoire", "Côte d'Ivoire"),
  foundedYear: 1996, // ouverture de l'URES de Korhogo
  universityYear: 2012, // décret du 10 octobre 2012
  logo: UPGC_ASSETS.logo,
  phone: OFFICIAL_CONTACTS.phonesGeneral[0],
  email: OFFICIAL_CONTACTS.email,
  address: OFFICIAL_CONTACTS.address,
  coords: { lat: 9.430829, lng: -5.646014 }, // position Google Maps officielle de l'université
  presidentName: GOVERNANCE_DATA.presidency[0].holder,
  presidentRole: L("Présidente de l'Université", 'President of the University'),
};

export const NAV_SECTIONS: { id: string; label: Localized }[] = [
  { id: 'formations', label: L('Formations', 'Programmes') },
  { id: 'campus', label: L('Campus', 'Campus') },
  { id: 'recherche', label: L('Recherche', 'Research') },
  { id: 'international', label: L('International', 'International') },
  { id: 'vie-etudiante', label: L('Vie étudiante', 'Student life') },
];

export const UI = {
  explore: L('Explorer', 'Explore'),
  locatedIn: L('Située à', 'Located in'),
  contact: L('Contact', 'Contact'),
  apply: L('Candidater', 'Apply'),
  studentSpace: L('Espace étudiant', 'Student portal'),
  elearning: L('Plateforme e-learning', 'E-learning platform'),
  news: L('Actualités', 'News'),
  menu: L('Menu', 'Menu'),
  close: L('Fermer', 'Close'),
  draft: L('À valider', 'To be confirmed'),
  back: L("Retour à l'accueil", 'Back to home'),
  scroll: L('Faites défiler', 'Scroll'),
  discover: L('Découvrir', 'Discover'),
  virtualTour: L('Visite virtuelle 360°', '360° virtual tour'),
  seeProgram: L('Voir le programme', 'See the programme'),
  readMore: L('Lire la suite', 'Read more'),
  addToCalendar: L('Ajouter à mon agenda', 'Add to my calendar'),
  years: L('ans', 'years'),
  year: L('an', 'year'),
  from: L('à partir de', 'from'),
  perYear: L('/ an', '/ year'),
};

/* ---------- PRÉLOADER ---------- */
export const PRELOADER = {
  years: `${SITE.foundedYear} — ${new Date().getFullYear()}`,
  caption: L('Korhogo · Pays sénoufo', 'Korhogo · Senufo country'),
};

/* ---------- HERO ---------- */
/** Séquence d'images : déposez public/hero/frame_0001.webp … frame_XXXX.webp et indiquez leur nombre ici. */
export const HERO_SEQUENCE = {
  frameCount: 180,
  framePath: (i: number) => `/hero/frame_${String(i).padStart(4, '0')}.webp`,
};

/** Récit caméra simulé avec les photos existantes, utilisé tant que la séquence n'est pas fournie. */
export const HERO_SHOTS: HeroShot[] = [
  { image: UPGC_ASSETS.heroCampus, start: 0, end: 0.22, from: { scale: 1.35, x: 0, y: 0.06 }, to: { scale: 1.08, x: 0, y: 0 } },
  { image: UPGC_ASSETS.heroCampus, start: 0.22, end: 0.38, from: { scale: 1.08, x: 0, y: 0 }, to: { scale: 1.7, x: 0.04, y: -0.08 } },
  { image: UPGC_ASSETS.libraryRoom, start: 0.38, end: 0.6, from: { scale: 1.25, x: -0.04, y: 0 }, to: { scale: 1.05, x: 0.03, y: 0 } },
  { image: UPGC_ASSETS.sciencesLab, start: 0.6, end: 0.8, from: { scale: 1.05, x: 0, y: 0 }, to: { scale: 1.6, x: -0.03, y: -0.04 } },
  { image: UPGC_ASSETS.igaField, start: 0.8, end: 1, from: { scale: 1.15, x: 0.02, y: 0 }, to: { scale: 1.02, x: 0, y: 0 }, tint: '#F77F00' },
];

export const HERO = {
  greeting: L('Bienvenue à Korhogo.', 'Welcome to Korhogo.'),
  splitLeft: 'UP',
  splitRight: 'GC',
  tagline: L('Former aujourd’hui les bâtisseurs de demain.', 'Shaping today the builders of tomorrow.'),
  founded: L(
    `${SITE.city} · URES ${SITE.foundedYear} · Université depuis ${SITE.universityYear}`,
    `${SITE.city} · URES ${SITE.foundedYear} · University since ${SITE.universityYear}`
  ),
  captions: [
    { start: 0.14, end: 0.3, style: 'impact', align: 'left', text: L('Ici, on ne vient pas\njuste apprendre.', 'Here, you don’t just\ncome to learn.') },
    { start: 0.3, end: 0.44, style: 'impact', align: 'right', text: L('On vient\ndevenir.', 'You come\nto become.') },
    { start: 0.46, end: 0.62, style: 'elegant', align: 'left', text: L('des amphis aux laboratoires,\nchaque idée trouve sa place.', 'from lecture halls to labs,\nevery idea finds its place.') },
    { start: 0.64, end: 0.8, style: 'elegant', align: 'right', text: L('le karité, la santé, la terre :\nune science qui répond à nos réalités.', 'shea, health, land:\nscience that answers our realities.') },
    { start: 0.84, end: 0.98, style: 'impact', align: 'center', text: L('Votre avenir\ncommence ici.', 'Your future\nstarts here.') },
  ] satisfies HeroCaption[],
  stats: [
    { value: 11551, label: L('étudiants', 'students') },
    { value: 808, label: L('enseignants-chercheurs', 'faculty & researchers') },
    { value: 6, label: L('UFR, institut & centre', 'faculties & institutes') },
  ] satisfies StatItem[],
  statsWindow: { start: 0.46, end: 0.8 },
};

/* ---------- MANIFESTE ---------- */
export const MANIFESTO = {
  eyebrow: L('Manifeste', 'Manifesto'),
  text: L(
    "Depuis 1996, au cœur du pays sénoufo, nous formons celles et ceux qui feront avancer le Nord et la Côte d'Ivoire. Une université publique, enracinée dans ses savanes et ouverte sur le monde, où la science répond à nos réalités : le karité, la santé, l'eau, la terre, le droit et les langues.",
    "Since 1996, in the heart of Senufo country, we have been educating those who will move the North and Côte d'Ivoire forward. A public university rooted in its savannahs and open to the world, where science answers our realities: shea, health, water, land, law and languages."
  ),
  presidentLink: L('Lire le mot de la Présidente', 'Read the President’s message'),
  presidentMessage: L(
    'Le message officiel de la Présidente sera publié ici. Transmettez le texte validé pour l’intégrer.',
    'The President’s official message will be published here. Send the approved text to include it.'
  ),
};

/* ---------- BÂTIMENT EMBLÉMATIQUE ---------- */
export const BUILDING = {
  eyebrow: L('Bibliothèque universitaire — maquette illustrative', 'University library — illustrative model'),
  wordTop: L('Apprendre', 'Learning'),
  wordBottom: L('autrement', 'differently'),
  title: L('5 niveaux,\nsalle par salle.', '5 levels,\nroom by room.'),
  draft: true,
  floors: [
    { id: 'f1', number: '01', label: L('Salles de cours connectées', 'Connected classrooms'), detail: L('Vidéoprojection et Wi-Fi campus', 'Projection and campus Wi-Fi') },
    { id: 'f2', number: '02', label: L('Salle informatique', 'Computer lab'), detail: L('Postes en accès libre', 'Open-access workstations') },
    { id: 'f3', number: '03', label: L('Espace de coworking étudiant', 'Student coworking space'), detail: L('Travail en groupe, projets', 'Group work, projects') },
    { id: 'f4', number: '04', label: L('Studio d’enregistrement e-learning', 'E-learning recording studio'), detail: L('Cours filmés et podcasts', 'Filmed lectures and podcasts') },
    { id: 'f5', number: '05', label: L('Terrasse', 'Rooftop terrace'), detail: L('Lecture en plein air', 'Open-air reading') },
  ],
};

/* ---------- CONTACT ---------- */
export const CONTACT = {
  title: L('Venez\nnous voir.', 'Come and\nsee us.'),
  /** Carte Google Maps officielle (fiche « Université PELEFORO GON COULIBALY »). */
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15743.569932713786!2d-5.646014052420855!3d9.430829431167792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfb5c98585727359%3A0x50e6c2aaf330ddab!2sUniversit%C3%A9%20PELEFORO%20GON%20COULIBALY!5e0!3m2!1sfr!2sci!4v1796253167628!5m2!1sfr!2sci',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=9.430829,-5.646014',
  address: OFFICIAL_CONTACTS.address,
  phones: [
    { label: L('Standard', 'Switchboard'), value: OFFICIAL_CONTACTS.phonesGeneral[0] },
    { label: L('Scolarité', 'Registrar'), value: OFFICIAL_CONTACTS.phoneScolarite },
    { label: L('Formation continue (CFC)', 'Continuing education (CFC)'), value: OFFICIAL_CONTACTS.phoneCfc },
    { label: L('Antenne Abidjan', 'Abidjan office'), value: OFFICIAL_CONTACTS.phoneAbidjan },
  ],
  emails: [OFFICIAL_CONTACTS.email, OFFICIAL_CONTACTS.secretariatEmail],
  /** [À VALIDER] numéro WhatsApp officiel et horaires du service scolarité. */
  whatsapp: { value: OFFICIAL_CONTACTS.phoneScolarite, draft: true },
  hours: { value: L('Lundi – vendredi · 7 h 30 – 12 h 00 / 14 h 30 – 16 h 30', 'Monday – Friday · 7:30 am – 12 pm / 2:30 – 4:30 pm'), draft: true },
  appointment: L('Prendre rendez-vous avec un conseiller', 'Book a meeting with an adviser'),
};

/* ---------- FOOTER ---------- */
export const FOOTER = {
  phrase: L('La rentrée\ncommence ici.', 'The new year\nstarts here.'),
  columns: [
    { title: L('Formations', 'Programmes'), links: [L('Licence', 'Bachelor'), L('Master', 'Master'), L('Doctorat', 'PhD'), L('Formation continue', 'Continuing education')], target: 'formations' },
    { title: L('Campus', 'Campus'), links: [L('Carte du campus', 'Campus map'), L('Bibliothèque', 'Library'), L('Résidences', 'Residences')], target: 'campus' },
    { title: L('Recherche', 'Research'), links: [L('Laboratoire Karité', 'Shea lab'), L('OREN', 'OREN'), L('CRAK', 'CRAK')], target: 'recherche' },
    { title: L('International', 'International'), links: [L('Partenaires', 'Partners'), L('Mobilité', 'Mobility')], target: 'international' },
    { title: L('Vie étudiante', 'Student life'), links: [L('Une journée à l’UPGC', 'A day at UPGC'), L('Témoignages', 'Testimonials')], target: 'vie-etudiante' },
  ],
  legal: [L('Documents officiels', 'Official documents'), L('Mentions légales', 'Legal notice')],
  /** [À VALIDER] adresses des réseaux sociaux officiels. */
  socials: [
    { name: 'Facebook', url: '#', draft: true },
    { name: 'LinkedIn', url: '#', draft: true },
    { name: 'YouTube', url: '#', draft: true },
  ],
};
