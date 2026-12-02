/* Offre de formation. Les intitulés suivent les départements officiels (src/data/upgcCatalog.ts).
   [À VALIDER] frais de scolarité, durées précises, modes et débouchés : exemples à confirmer. */
import { L } from '../i18n/LocaleProvider';
import type { Level, Localized, Program, ProgramTier, StudyMode } from '../types';

export const PROGRAMS_COPY = {
  title: L('Trouvez\nvotre voie.', 'Find\nyour path.'),
  intro: L(
    'Six composantes, plus de vingt départements, du Licence au Doctorat : filtrez et ouvrez la fiche de chaque formation.',
    'Six faculties, over twenty departments, from Bachelor to PhD: filter and open each programme.'
  ),
  all: L('Tout', 'All'),
  levelLabel: L('Niveau', 'Level'),
  facultyLabel: L('Composante', 'Faculty'),
  modeLabel: L('Mode', 'Mode'),
  empty: L('Aucune formation ne correspond à ces filtres.', 'No programme matches these filters.'),
  careers: L('Débouchés', 'Careers'),
  duration: L('Durée', 'Duration'),
  fees: L('Frais de scolarité', 'Tuition fees'),
  admission: L('Conditions d’admission', 'Admission requirements'),
};

export const LEVELS: { id: Level; label: Localized }[] = [
  { id: 'licence', label: L('Licence', 'Bachelor') },
  { id: 'master', label: L('Master', 'Master') },
  { id: 'doctorat', label: L('Doctorat', 'PhD') },
  { id: 'certificat', label: L('Certificat', 'Certificate') },
];

export const MODES: { id: StudyMode; label: Localized }[] = [
  { id: 'presentiel', label: L('Présentiel', 'On campus') },
  { id: 'distance', label: L('À distance', 'Online') },
  { id: 'hybride', label: L('Hybride', 'Hybrid') },
];

export const FACULTIES: { id: string; label: Localized }[] = [
  { id: 'sciences-biologiques', label: L('Sciences Biologiques', 'Biological Sciences') },
  { id: 'sciences-sociales', label: L('Sciences Sociales', 'Social Sciences') },
  { id: 'lettres-arts', label: L('Lettres et Arts', 'Letters & Arts') },
  { id: 'medecine', label: L('Médecine', 'Medicine') },
  { id: 'iga', label: L('Institut Agropastoral (IGA)', 'Agropastoral Institute (IGA)') },
  { id: 'cfc', label: L('Formation Continue (CFC)', 'Continuing Education (CFC)') },
];

const BAC_CD = L('Baccalauréat C ou D (ou équivalent), selon les critères d’orientation du MESRS.', 'Baccalaureate C or D (or equivalent), per MESRS orientation criteria.');
const BAC_ALL = L('Baccalauréat toutes séries (ou équivalent), selon les critères d’orientation du MESRS.', 'Baccalaureate, any track (or equivalent), per MESRS orientation criteria.');
const LICENCE_REQ = L('Licence dans le domaine, sur dossier.', 'Bachelor in the field, on application.');
const MASTER_REQ = L('Master Recherche, fiche de candidature et projet de thèse.', 'Research Master, application form and thesis proposal.');

const p = (
  slug: string,
  fr: string,
  en: string,
  level: Level,
  faculty: string,
  mode: StudyMode,
  durationYears: number,
  fees: number,
  careers: Localized[],
  summary: Localized,
  admission: Localized
): Program => ({ slug, title: L(fr, en), level, faculty, mode, durationYears, fees, currency: 'FCFA', careers, summary, admission, draft: true });

export const PROGRAMS: Program[] = [
  p('licence-biochimie-genetique', 'Licence Biochimie-Génétique', 'Bachelor in Biochemistry & Genetics', 'licence', 'sciences-biologiques', 'presentiel', 3, 30000,
    [L('Laboratoires d’analyses', 'Testing laboratories'), L('Agroalimentaire', 'Food industry'), L('Poursuite en Master', 'Master studies')],
    L('Bases de la biochimie, de la génétique moléculaire et des techniques de laboratoire, avec travaux pratiques.', 'Foundations of biochemistry, molecular genetics and lab techniques, with practical work.'), BAC_CD),
  p('licence-geosciences', 'Licence Géosciences', 'Bachelor in Geosciences', 'licence', 'sciences-biologiques', 'presentiel', 3, 30000,
    [L('Mines et carrières', 'Mining'), L('Hydrogéologie', 'Hydrogeology'), L('Environnement', 'Environment')],
    L('Géologie, ressources minières et en eau du Nord ivoirien, cartographie et terrain.', 'Geology, mineral and water resources of northern Côte d’Ivoire, mapping and fieldwork.'), BAC_CD),
  p('licence-biologie-vegetale', 'Licence Biologie Végétale', 'Bachelor in Plant Biology', 'licence', 'sciences-biologiques', 'presentiel', 3, 30000,
    [L('Agronomie', 'Agronomy'), L('Filière karité', 'Shea sector'), L('Conservation', 'Conservation')],
    L('Physiologie, écologie et amélioration des plantes des savanes, dont le karité.', 'Physiology, ecology and breeding of savannah plants, including shea.'), BAC_CD),
  p('master-biotechnologie-karite', 'Master Biotechnologies végétales & Karité', 'Master in Plant Biotechnology & Shea', 'master', 'sciences-biologiques', 'presentiel', 2, 60000,
    [L('Recherche', 'Research'), L('Contrôle qualité', 'Quality control'), L('Entrepreneuriat agro', 'Agri-business')],
    L('Micropropagation in vitro et contrôle qualité, adossé au Laboratoire Amadou Gon Coulibaly.', 'In vitro micropropagation and quality control, backed by the Amadou Gon Coulibaly Lab.'), LICENCE_REQ),
  p('licence-droit', 'Licence Droit', 'Bachelor in Law', 'licence', 'sciences-sociales', 'presentiel', 3, 30000,
    [L('Administration publique', 'Public administration'), L('Juriste d’entreprise', 'Corporate lawyer'), L('Concours', 'Civil service exams')],
    L('Droit public et privé, avec un éclairage sur le droit foncier rural.', 'Public and private law, with a focus on rural land law.'), BAC_ALL),
  p('licence-economie', 'Licence Économie', 'Bachelor in Economics', 'licence', 'sciences-sociales', 'presentiel', 3, 30000,
    [L('Banque et microfinance', 'Banking & microfinance'), L('Statistiques', 'Statistics'), L('Développement local', 'Local development')],
    L('Micro et macroéconomie, statistiques et économie du développement régional.', 'Micro and macroeconomics, statistics and regional development.'), BAC_ALL),
  p('licence-sociologie', 'Licence Sociologie', 'Bachelor in Sociology', 'licence', 'sciences-sociales', 'presentiel', 3, 30000,
    [L('ONG et projets', 'NGOs & projects'), L('Ressources humaines', 'Human resources'), L('Recherche sociale', 'Social research')],
    L('Méthodes d’enquête, sociologie rurale et urbaine, genre et développement.', 'Survey methods, rural and urban sociology, gender and development.'), BAC_ALL),
  p('master-geographie-amenagement', 'Master Géographie & Aménagement', 'Master in Geography & Planning', 'master', 'sciences-sociales', 'hybride', 2, 60000,
    [L('Collectivités territoriales', 'Local authorities'), L('SIG', 'GIS'), L('Urbanisme', 'Urban planning')],
    L('Aménagement du territoire, SIG et gestion des ressources naturelles.', 'Spatial planning, GIS and natural resource management.'), LICENCE_REQ),
  p('licence-anglais', 'Licence Anglais', 'Bachelor in English', 'licence', 'lettres-arts', 'presentiel', 3, 30000,
    [L('Enseignement', 'Teaching'), L('Traduction', 'Translation'), L('Tourisme', 'Tourism')],
    L('Langue, littératures et civilisations anglophones, en lien avec l’American Space.', 'English language, literatures and cultures, linked with the American Space.'), BAC_ALL),
  p('licence-communication', 'Licence Sciences de l’Information et de la Communication', 'Bachelor in Information & Communication', 'licence', 'lettres-arts', 'hybride', 3, 30000,
    [L('Journalisme', 'Journalism'), L('Communication des organisations', 'Corporate communication'), L('Médias numériques', 'Digital media')],
    L('Médias, communication institutionnelle et production numérique.', 'Media, institutional communication and digital production.'), BAC_ALL),
  p('licence-lettres-modernes', 'Licence Lettres Modernes', 'Bachelor in Modern Letters', 'licence', 'lettres-arts', 'presentiel', 3, 30000,
    [L('Enseignement', 'Teaching'), L('Édition', 'Publishing'), L('Culture', 'Culture')],
    L('Littératures française et africaines, linguistique et expression écrite.', 'French and African literature, linguistics and writing.'), BAC_ALL),
  p('doctorat-medecine', 'Doctorat en Médecine', 'Doctor of Medicine (MD)', 'doctorat', 'medecine', 'presentiel', 7, 100000,
    [L('Médecin généraliste', 'General practitioner'), L('Spécialisation', 'Specialisation'), L('Santé publique', 'Public health')],
    L('Formation médicale complète : sciences fondamentales, stages cliniques et thèse d’exercice.', 'Full medical training: basic sciences, clinical rotations and MD thesis.'), BAC_CD),
  p('licence-agriculture', 'Licence Agriculture (IGA)', 'Bachelor in Agriculture (IGA)', 'licence', 'iga', 'presentiel', 3, 50000,
    [L('Exploitations agricoles', 'Farm management'), L('Conseil agricole', 'Agricultural extension'), L('Coopératives', 'Cooperatives')],
    L('Production végétale, gestion d’exploitation et filières des savanes.', 'Crop production, farm management and savannah value chains.'), BAC_CD),
  p('licence-zootechnie', 'Licence Zootechnie (IGA)', 'Bachelor in Animal Science (IGA)', 'licence', 'iga', 'presentiel', 3, 50000,
    [L('Élevage', 'Livestock'), L('Santé animale', 'Animal health'), L('Agro-industrie', 'Agro-industry')],
    L('Production animale et pastoralisme, avec stages en station.', 'Animal production and pastoralism, with field station internships.'), BAC_CD),
  p('doctorat-sciences-vie', 'Doctorat Sciences de la Vie et de la Terre', 'PhD in Life & Earth Sciences', 'doctorat', 'sciences-biologiques', 'presentiel', 3, 100000,
    [L('Enseignant-chercheur', 'Academic'), L('Chercheur', 'Researcher'), L('Expertise', 'Consulting')],
    L('Thèse au sein des laboratoires de l’UPGC (karité, OREN, géosciences).', 'Thesis within UPGC labs (shea, OREN, geosciences).'), MASTER_REQ),
  p('certificat-numerique', 'Certificat Ingénierie du Numérique', 'Certificate in Digital Engineering', 'certificat', 'cfc', 'distance', 1, 150000,
    [L('Développeur', 'Developer'), L('Administrateur systèmes', 'Systems administrator')],
    L('Programmation, réseaux et outils numériques, pour adultes et professionnels.', 'Programming, networks and digital tools, for adults and professionals.'), L('Baccalauréat ou expérience professionnelle.', 'Baccalaureate or work experience.')),
  p('certificat-management', 'Certificat Management & Entrepreneuriat', 'Certificate in Management & Entrepreneurship', 'certificat', 'cfc', 'hybride', 1, 150000,
    [L('Création d’entreprise', 'Start-ups'), L('Gestion de projet', 'Project management')],
    L('Gestion, finance et entrepreneuriat, en cours du soir et à distance.', 'Management, finance and entrepreneurship, evening and online classes.'), L('Baccalauréat ou expérience professionnelle.', 'Baccalaureate or work experience.')),
];

/** Cartes tarifaires inclinées. [À VALIDER] montants. */
export const PROGRAM_TIERS: ProgramTier[] = [
  {
    id: 'licence', label: L('Licence', 'Bachelor'), feesFrom: 30000, color: '#00703C', textColor: '#FFFFFF', draft: true,
    highlights: [L('3 ans · système LMD', '3 years · LMD system'), L('20+ départements', '20+ departments'), L('Stages dès la L3', 'Internships from year 3')],
  },
  {
    id: 'master', label: L('Master', 'Master'), feesFrom: 60000, color: '#F77F00', textColor: '#12100E', draft: true,
    highlights: [L('2 ans · recherche ou pro', '2 years · research or pro'), L('Adossé aux laboratoires', 'Backed by our labs'), L('Mobilité CAMES', 'CAMES mobility')],
  },
  {
    id: 'cfc', label: L('Formation continue', 'Continuing education'), feesFrom: 150000, color: '#3AA8DC', textColor: '#0B1F16', draft: true,
    highlights: [L('Cours du soir & en ligne', 'Evening & online'), L('Certificats reconnus', 'Recognised certificates'), L('Pour salariés', 'For working adults')],
  },
];
