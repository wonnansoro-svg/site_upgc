/* Campus en 3D isométrique. La maquette est illustrative (pas un relevé du campus réel).
   [À VALIDER] capacités, horaires et chiffres des points d'intérêt. */
import { L } from '../i18n/LocaleProvider';
import type { CampusZone, Localized, Vec3 } from '../types';

export const CAMPUS_COPY = {
  eyebrow: L('Le campus de Dohkaha', 'The Dohkaha campus'),
  title: L('Une ville\ndans la ville.', 'A town\nwithin the town.'),
  illustrative: L('Maquette illustrative', 'Illustrative model'),
};

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'rectorat', number: '01', title: L('Présidence & administration', 'Presidency & administration'),
    description: L('Présidence, vice-présidences, Secrétariat général et directions centrales : le cœur administratif de l’UPGC.', 'Presidency, vice-presidencies, General Secretariat and central directorates: the administrative heart of UPGC.'),
    cameraTarget: [0, 0, 0], zoom: 46,
    hotspots: [{ id: 'scol', position: [1.4, 2.6, 0.6], label: L('Scolarité centrale', 'Central registrar'), stat: L('Guichet étudiants', 'Student desk') }],
  },
  {
    id: 'ufr', number: '02', title: L('UFR & facultés', 'Faculties'),
    description: L('Sciences biologiques, sciences sociales, lettres et arts, médecine : quatre UFR et plus de vingt départements.', 'Biological sciences, social sciences, letters & arts, medicine: four faculties and over twenty departments.'),
    cameraTarget: [-6, 0, -3], zoom: 40,
    hotspots: [{ id: 'ufr-stat', position: [-6, 2.4, -3], label: L('4 UFR', '4 faculties'), stat: L('20+ départements', '20+ departments') }],
  },
  {
    id: 'bibliotheque', number: '03', title: L('Bibliothèque universitaire', 'University library'),
    description: L('Ouvrages, bibliothèque numérique et American Space : lire, réviser, se former à l’anglais.', 'Books, digital library and American Space: read, revise, learn English.'),
    cameraTarget: [6, 0, -3], zoom: 48,
    hotspots: [{ id: 'bu-places', position: [6, 3, -3], label: L('Salle de lecture', 'Reading room'), stat: L('450 places', '450 seats'), draft: true }],
  },
  {
    id: 'labos', number: '04', title: L('Laboratoires & incubateur', 'Labs & incubator'),
    description: L('Laboratoire Amadou Gon Coulibaly (karité), géosciences et biochimie : la recherche au service du territoire.', 'Amadou Gon Coulibaly Lab (shea), geosciences and biochemistry: research serving the region.'),
    cameraTarget: [7, 0, 5], zoom: 50,
    hotspots: [{ id: 'karite', position: [7, 2.2, 5], label: L('Laboratoire Karité', 'Shea lab'), stat: L('Inauguré le 09/11/2024', 'Opened 09/11/2024') }],
  },
  {
    id: 'amphis', number: '05', title: L('Amphithéâtres', 'Lecture halls'),
    description: L('Grands amphithéâtres pour les cours magistraux, conférences, soutenances et cérémonies.', 'Large halls for lectures, talks, defences and ceremonies.'),
    cameraTarget: [-1, 0, 6], zoom: 46,
    hotspots: [{ id: 'amphi-cap', position: [-1, 2.4, 6], label: L('Grand amphi', 'Main hall'), stat: L('1 000 places', '1,000 seats'), draft: true }],
  },
  {
    id: 'residences', number: '06', title: L('Résidences & restaurant', 'Residences & dining'),
    description: L('Résidences universitaires et restaurant pour vivre le campus au quotidien.', 'University residences and a dining hall for everyday campus life.'),
    cameraTarget: [-8, 0, 5], zoom: 46,
    hotspots: [{ id: 'resto', position: [-8, 2, 5], label: L('Restaurant universitaire', 'Dining hall'), stat: L('11 h 30 – 14 h 00', '11:30 am – 2 pm'), draft: true }],
  },
  {
    id: 'sport', number: '07', title: L('Complexe sportif', 'Sports grounds'),
    description: L('Terrain de football, basket et athlétisme : le sport fait partie de la formation.', 'Football pitch, basketball and athletics: sport is part of the education.'),
    cameraTarget: [0, 0, 12], zoom: 40,
    hotspots: [{ id: 'stade', position: [0, 1, 12], label: L('Terrain multisport', 'Multi-sport field'), stat: L('Ouvert tous les jours', 'Open daily'), draft: true }],
  },
];

/** Panneaux posés sur les toits de la maquette (position = pied du panneau). */
export interface CampusSign {
  id: string;
  label: Localized;
  position: Vec3;
  color: string;
}

export const CAMPUS_SIGNS: CampusSign[] = [
  { id: 'presidence', label: L('Présidence', 'Presidency'), position: [0, 2.72, -1], color: '#00703C' },
  { id: 'ufr-bio', label: L('UFR Sciences Biologiques', 'Biological Sciences'), position: [-6, 1.92, -4], color: '#F77F00' },
  { id: 'ufr-soc', label: L('UFR Sciences Sociales', 'Social Sciences'), position: [-6, 1.92, -1], color: '#00703C' },
  { id: 'ufr-med', label: L('UFR Médecine', 'Medicine'), position: [-9.5, 2.72, -2.5], color: '#3AA8DC' },
  { id: 'bu', label: L('Bibliothèque', 'Library'), position: [6, 3.12, -3], color: '#3AA8DC' },
  { id: 'labo', label: L('Laboratoire Karité', 'Shea Lab'), position: [7, 1.72, 5], color: '#00703C' },
  { id: 'amphi', label: L('Grand amphithéâtre', 'Main lecture hall'), position: [-1, 1.92, 6], color: '#F77F00' },
  { id: 'residences', label: L('Résidences', 'Residences'), position: [-8, 2.32, 4], color: '#44403C' },
  { id: 'resto', label: L('Restaurant U', 'Dining hall'), position: [-4.6, 1.12, 5.4], color: '#F77F00' },
  { id: 'sport', label: L('Complexe sportif', 'Sports grounds'), position: [3.8, 0, 12], color: '#00703C' },
];
