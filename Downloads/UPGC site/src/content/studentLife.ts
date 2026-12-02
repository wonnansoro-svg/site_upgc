/* Vie étudiante. Photos : en attendant de vraies photos du campus, les 4 visuels existants sont recadrés.
   [À VALIDER] témoignages : modèles à remplacer par de vrais étudiants et alumni (avec leur accord). */
import { L } from '../i18n/LocaleProvider';
import { UPGC_ASSETS } from '../data/upgcCatalog';
import type { DayMoment, Testimonial } from '../types';

export const STUDENT_LIFE_COPY = {
  title: L('Une journée à l’UPGC.', 'A day at UPGC.'),
  testimonials: L('Ils en parlent', 'In their words'),
};

export const DAY_MOMENTS: DayMoment[] = [
  { id: 'cours', time: '07 h 30', title: L('Premier cours', 'First lecture'), caption: L('L’amphi se remplit avant la chaleur.', 'The hall fills up before the heat.'), image: UPGC_ASSETS.heroCampus, focus: '50% 40%', sky: '#FDF1DC', accent: '#F77F00', onAccent: '#12100E' },
  { id: 'bu', time: '10 h 00', title: L('Bibliothèque', 'Library'), caption: L('Révisions, exposés et Wi-Fi.', 'Revision, presentations and Wi-Fi.'), image: UPGC_ASSETS.libraryRoom, focus: '30% 50%', sky: '#F7F5F2', accent: '#3AA8DC', onAccent: '#0B1F16' },
  { id: 'resto', time: '12 h 30', title: L('Restaurant universitaire', 'Dining hall'), caption: L('Le rendez-vous de toutes les UFR.', 'Where every faculty meets.'), image: UPGC_ASSETS.heroCampus, focus: '80% 70%', sky: '#FFF6D6', accent: '#FFD42A', onAccent: '#12100E' },
  { id: 'tp', time: '14 h 00', title: L('Travaux pratiques', 'Lab session'), caption: L('Pipettes, microscopes et karité.', 'Pipettes, microscopes and shea.'), image: UPGC_ASSETS.sciencesLab, focus: '50% 50%', sky: '#EAF6EF', accent: '#009E60', onAccent: '#FFFFFF' },
  { id: 'club', time: '15 h 30', title: L('Club & American Space', 'Clubs & American Space'), caption: L('Débats en anglais, leadership, mentorat.', 'English debates, leadership, mentoring.'), image: UPGC_ASSETS.libraryRoom, focus: '75% 40%', sky: '#E3F1FA', accent: '#3AA8DC', onAccent: '#0B1F16' },
  { id: 'terrain', time: '17 h 00', title: L('Sport', 'Sport'), caption: L('Le terrain s’anime quand le soleil baisse.', 'The pitch comes alive as the sun sets.'), image: UPGC_ASSETS.igaField, focus: '50% 60%', sky: '#FFE2B8', accent: '#F77F00', onAccent: '#12100E' },
  { id: 'iga', time: '18 h 30', title: L('Sortie terrain (IGA)', 'Field trip (IGA)'), caption: L('Les savanes comme salle de classe.', 'The savannah as a classroom.'), image: UPGC_ASSETS.igaField, focus: '20% 40%', sky: '#F2A65A', accent: '#00703C', onAccent: '#FFFFFF' },
  { id: 'residence', time: '20 h 00', title: L('Résidence', 'Residence'), caption: L('Réviser à plusieurs, refaire le monde.', 'Study together, set the world to rights.'), image: UPGC_ASSETS.heroCampus, focus: '20% 30%', sky: '#0B1F16', accent: '#FFD42A', onAccent: '#12100E', night: true },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: '[Prénom Nom]', program: L('Master Biotechnologies & Karité', 'Master in Biotechnology & Shea'), promotion: '2024', role: L('Ingénieure qualité', 'Quality engineer'), quote: L('Texte du témoignage à recueillir auprès d’une diplômée.', 'Testimonial text to be collected from a graduate.'), draft: true },
  { id: 't2', name: '[Prénom Nom]', program: L('Licence Droit', 'Bachelor in Law'), promotion: '2023', role: L('Juriste', 'Legal officer'), quote: L('Texte du témoignage à recueillir auprès d’un diplômé.', 'Testimonial text to be collected from a graduate.'), draft: true },
  { id: 't3', name: '[Prénom Nom]', program: L('Licence Anglais', 'Bachelor in English'), promotion: '2026', role: L('Étudiante en L3', 'Third-year student'), quote: L('Texte du témoignage à recueillir auprès d’une étudiante.', 'Testimonial text to be collected from a student.'), draft: true },
  { id: 't4', name: '[Prénom Nom]', program: L('Licence Agriculture (IGA)', 'Bachelor in Agriculture (IGA)'), promotion: '2022', role: L('Conseiller agricole', 'Agricultural adviser'), quote: L('Texte du témoignage à recueillir auprès d’un alumni.', 'Testimonial text to be collected from an alumnus.'), draft: true },
];
