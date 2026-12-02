/* Fenêtres d'information des services numériques sans espace dédié du portail
   (textes repris de l'ancienne page d'accueil). */
import { L } from '../i18n/LocaleProvider';
import type { Localized } from '../types';

export interface ServiceInfo {
  title: Localized;
  subtitle: Localized;
  body: Localized[];
}

export const SERVICE_INFO: Record<string, ServiceInfo> = {
  'american-space': {
    title: L('American Space Korhogo — UPGC', 'American Space Korhogo — UPGC'),
    subtitle: L('Coopération culturelle, numérique et linguistique', 'Cultural, digital and language cooperation'),
    body: [
      L(
        'Situé au cœur de la Bibliothèque Universitaire de Korhogo, l’American Space UPGC offre gratuitement aux étudiants un accès aux bases documentaires anglophones, aux ateliers de préparation TOEFL/GRE et aux clubs de leadership.',
        'Located in the Korhogo University Library, the UPGC American Space gives students free access to English-language resources, TOEFL/GRE preparation workshops and leadership clubs.'
      ),
      L(
        'Horaires d’accueil : lundi au vendredi de 08h30 à 17h00 · Accès libre sur présentation de la carte étudiant UPGC.',
        'Opening hours: Monday to Friday, 8:30 am to 5 pm · Free access with a UPGC student card.'
      ),
    ],
  },
  'espace-genre': {
    title: L('Espace Genre & Équité — UPGC', 'Gender & Equity Space — UPGC'),
    subtitle: L('Promotion du leadership féminin et mentorat scientifique', 'Women’s leadership and science mentoring'),
    body: [
      L(
        'Rattaché à la Vice-présidence P.V.U., l’Espace Genre accompagne les étudiantes dans les filières scientifiques, techniques et agropastorales (STEM) et anime la cellule de veille et d’écoute du campus.',
        'Attached to the Vice-Presidency for Teaching and Student Life, the Gender Space supports women students in science, technical and agropastoral programmes (STEM) and runs the campus listening unit.'
      ),
      L(
        'Permanence d’écoute et bourses de mentorat : Campus de Dohkaha, Bâtiment Pédagogique Central.',
        'Listening desk and mentoring grants: Dohkaha campus, Central Teaching Building.'
      ),
    ],
  },
  alumni: {
    title: L('Réseau Alumni UPGC', 'UPGC Alumni Network'),
    subtitle: L('Anciens diplômés de l’URES (1996-2012) et de l’UPGC', 'Graduates of URES (1996-2012) and UPGC'),
    body: [
      L(
        'Le réseau Alumni fédère les diplômés en sciences biologiques, droit, économie, lettres et arts, médecine et ingénierie agropastorale insérés dans l’administration publique, la recherche et le secteur privé.',
        'The Alumni network brings together graduates in biological sciences, law, economics, letters and arts, medicine and agropastoral engineering working in public administration, research and the private sector.'
      ),
      L(
        'Déposez vos offres de stage et actualisez votre parcours depuis le Portail Étudiant & Diplômés.',
        'Post internship offers and update your profile from the Student & Alumni Portal.'
      ),
    ],
  },
};
