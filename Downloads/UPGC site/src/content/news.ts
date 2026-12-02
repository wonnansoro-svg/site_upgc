/* Actualités et agenda. Textes repris des communiqués et actualités existants (src/data/upgcCatalog.ts).
   [À VALIDER] les dates précises (ISO) des actualités et événements. */
import { L } from '../i18n/LocaleProvider';
import { UPGC_ASSETS } from '../data/upgcCatalog';
import type { CampusEvent, NewsItem } from '../types';

export const NEWS_COPY = {
  title: L('Actualités\n& événements', 'News\n& events'),
  agenda: L('Agenda', 'Upcoming'),
  all: L('Toutes les actualités', 'All news'),
};

export const NEWS: NewsItem[] = [
  {
    slug: 'rentree-2026-2027',
    title: L('Rentrée académique 2026-2027 : inscriptions et réinscriptions en ligne', '2026-2027 academic year: online enrolment is open'),
    date: '2026-09-15',
    draft: true,
    category: L('Scolarité', 'Registrar'),
    image: UPGC_ASSETS.heroCampus,
    summary: L(
      'La Direction de la Scolarité Centrale informe les nouveaux bacheliers et étudiants en LMD que le dépôt des dossiers est ouvert sur le Portail Étudiant.',
      'The Central Registrar informs new baccalaureate holders and LMD students that applications are open on the Student Portal.'
    ),
    body: [
      L('Démarrage des préinscriptions et réinscriptions en ligne via le Portail Étudiant UPGC.', 'Pre-registration and re-enrolment start online via the UPGC Student Portal.'),
      L('Les nouveaux bacheliers orientés par le MESRS complètent leur dossier en ligne, puis le valident au service de la scolarité.', 'New students assigned by MESRS complete their file online, then validate it at the registrar’s office.'),
    ],
  },
  {
    slug: 'laboratoire-karite',
    title: L('Laboratoire Amadou Gon Coulibaly : micropropagation et contrôle qualité du karité', 'Amadou Gon Coulibaly Lab: shea micropropagation and quality control'),
    date: '2024-11-09',
    category: L('Recherche', 'Research'),
    image: UPGC_ASSETS.sciencesLab,
    summary: L(
      'Inauguré le 9 novembre 2024, le laboratoire améliore la qualité du beurre de karité et renforce la résilience des communautés face au changement climatique.',
      'Opened on 9 November 2024, the lab improves shea butter quality and strengthens community resilience to climate change.'
    ),
    body: [
      L('Inauguration par M. Fidèle Gboroton SARRASSORO, Ministre-Directeur de Cabinet du Président de la République.', 'Opened by Mr Fidèle Gboroton SARRASSORO, Minister and Chief of Staff to the President of the Republic.'),
      L('Les laboratoires mènent des recherches approfondies et développent des solutions durables pour la filière karité.', 'The labs conduct in-depth research and develop sustainable solutions for the shea sector.'),
    ],
  },
  {
    slug: 'novembre-bleu-2026',
    title: L('Novembre Bleu : les UFR mobilisées contre les cancers masculins', 'Movember: faculties mobilised against male cancers'),
    date: '2026-11-20',
    draft: true,
    category: L('Vie du campus', 'Campus life'),
    image: UPGC_ASSETS.libraryRoom,
    summary: L(
      'Les UFR Sciences Sociales, Lettres et Arts, et Médecine mènent des campagnes conjointes de sensibilisation au dépistage précoce.',
      'Social Sciences, Letters & Arts and Medicine run joint awareness campaigns on early screening.'
    ),
    body: [L('Conférences, tables rondes et ateliers d’information médicale sur le campus de Dohkaha.', 'Talks, round tables and medical information workshops on the Dohkaha campus.')],
  },
  {
    slug: 'appel-these',
    title: L('Appel à candidature : première année de thèse', 'Call for applications: first-year PhD'),
    date: '2026-10-01',
    draft: true,
    category: L('École doctorale', 'Doctoral school'),
    image: UPGC_ASSETS.igaField,
    summary: L(
      'Les titulaires d’un Master Recherche peuvent soumettre la fiche individuelle de candidature et le formulaire de projet de recherche.',
      'Research Master graduates can submit the individual application form and the research proposal form.'
    ),
    body: [L('Dossiers à déposer auprès de la Vice-présidence R.I.T.R.E.', 'Files to be submitted to the Vice-Presidency for Research (R.I.T.R.E.).')],
  },
];

export const EVENTS: CampusEvent[] = [
  { id: 'jpo-karite', title: L('Journées portes ouvertes Karité & Climat', 'Shea & Climate open days'), start: '2027-01-22T09:00:00', end: '2027-01-22T16:00:00', location: 'Laboratoire Amadou Gon Coulibaly, Korhogo', kind: L('Portes ouvertes', 'Open day'), draft: true },
  { id: 'soutenances', title: L('Soutenances de thèses — session de février', 'PhD defences — February session'), start: '2027-02-10T08:30:00', end: '2027-02-10T17:00:00', location: 'Amphithéâtre principal, Dohkaha', kind: L('Soutenance', 'Defence'), draft: true },
  { id: 'conference-eau', title: L('Conférence : l’eau dans les savanes du Nord', 'Talk: water in the northern savannahs'), start: '2027-03-04T10:00:00', end: '2027-03-04T12:30:00', location: 'OREN, Nambekaha', kind: L('Conférence', 'Talk'), draft: true },
  { id: 'rentree', title: L('Rentrée solennelle', 'Formal opening ceremony'), start: '2026-10-05T09:00:00', end: '2026-10-05T13:00:00', location: 'Campus UPGC, Korhogo', kind: L('Rentrée', 'Opening'), draft: true },
];
