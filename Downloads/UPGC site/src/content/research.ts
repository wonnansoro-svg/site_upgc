/* Recherche : centres réels (src/data/upgcCatalog.ts). [À VALIDER] chiffres et chercheurs principaux. */
import { L } from '../i18n/LocaleProvider';
import { UPGC_ASSETS } from '../data/upgcCatalog';
import type { ResearchProject } from '../types';

export const RESEARCH_COPY = {
  eyebrow: L('Recherche & innovation', 'Research & innovation'),
  title: L('La science qui répond\nà nos réalités.', 'Science that answers\nour realities.'),
  leadLabel: L('Responsable', 'Lead'),
  partners: L('Partenaires & financeurs', 'Partners & funders'),
};

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'karite-lab', code: 'LAB. A. GON COULIBALY', image: UPGC_ASSETS.sciencesLab,
    title: L('Micropropagation in vitro & contrôle qualité du karité', 'Shea in vitro micropropagation & quality control'),
    domain: L('Biotechnologies végétales', 'Plant biotechnology'),
    lead: L('Responsable scientifique à préciser', 'Scientific lead to be confirmed'),
    stat: { value: '2024', label: L('année d’inauguration', 'year opened') },
    summary: L('Amélioration du beurre de karité, normalisation physico-chimique et résilience climatique des filières rurales.', 'Improving shea butter, physico-chemical standards and climate resilience of rural value chains.'),
    draft: true,
  },
  {
    id: 'oren', code: 'OREN', image: UPGC_ASSETS.igaField,
    title: L('Observatoire de Recherche en Environnement de Nambekaha', 'Nambekaha Environmental Research Observatory'),
    domain: L('Environnement & climat', 'Environment & climate'),
    lead: L('Responsable scientifique à préciser', 'Scientific lead to be confirmed'),
    stat: { value: '15+', label: L('publications', 'publications') },
    summary: L('Suivi hydrologique, biodiversité des savanes, climatologie et gestion durable des bassins versants.', 'Hydrology, savannah biodiversity, climatology and sustainable watershed management.'),
    draft: true,
  },
  {
    id: 'crak', code: 'CRAK', image: UPGC_ASSETS.heroCampus,
    title: L('Centre Africain de Recherches et d’Applications sur le Karité', 'African Centre for Shea Research & Applications'),
    domain: L('Génétique & agroalimentaire', 'Genetics & food science'),
    lead: L('Responsable scientifique à préciser', 'Scientific lead to be confirmed'),
    stat: { value: '6', label: L('projets financés', 'funded projects') },
    summary: L('Génétique du karité, valorisation agroalimentaire et cosmétique, autonomisation des filières féminines.', 'Shea genetics, food and cosmetic uses, empowering women-led value chains.'),
    draft: true,
  },
  {
    id: 'labs', code: 'LABORATOIRES', image: UPGC_ASSETS.libraryRoom,
    title: L('Laboratoires associés, projets & thèses', 'Associated labs, projects & theses'),
    domain: L('Pluridisciplinaire', 'Multidisciplinary'),
    lead: L('Vice-présidence R.I.T.R.E.', 'Vice-Presidency for Research'),
    stat: { value: '40+', label: L('thèses en cours', 'ongoing PhDs') },
    summary: L('Biochimie appliquée, géosciences minières, santé publique, droit foncier et publications indexées CAMES.', 'Applied biochemistry, mining geosciences, public health, land law and CAMES-indexed publications.'),
    draft: true,
  },
];

/** Partenaires institutionnels réels (COOPERATION_PARTNERS). */
export const RESEARCH_PARTNERS = ['MESRS', 'CAMES', 'CRUFAOCI', 'AUF', 'American Space', 'Ambassade des États-Unis'];
