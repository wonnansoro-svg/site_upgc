/* Partenaires internationaux.
   Partenaires institutionnels réels repris de COOPERATION_PARTNERS (MESRS, CAMES, AUF, American Space).
   [À VALIDER] les universités partenaires d'échange (draft) sont des exemples. */
import { L } from '../i18n/LocaleProvider';
import type { Partner } from '../types';

export const INTERNATIONAL_COPY = {
  eyebrow: L('International', 'International'),
  lead: L('Étudier partout', 'Study anywhere'),
  bigWord: L('Monde', 'World'),
  boardingFrom: 'UPGC · KORHOGO',
  programLabel: L('Programme', 'Programme'),
  durationLabel: L('Durée', 'Duration'),
  passLabel: L('Carte de mobilité', 'Mobility pass'),
  stats: [
    { value: 12, label: L('Universités partenaires', 'Partner universities'), draft: true },
    { value: 9, label: L('Pays', 'Countries'), draft: true },
    { value: 140, label: L('Étudiants en mobilité', 'Students abroad'), draft: true },
  ],
};

export const PARTNERS: Partner[] = [
  { id: 'cames', name: 'CAMES', city: 'Ouagadougou', country: L('Burkina Faso', 'Burkina Faso'), coords: { lat: 12.37, lng: -1.53 },
    program: L('Accréditation LMD & mobilité interuniversitaire', 'LMD accreditation & inter-university mobility'), duration: L('Permanent', 'Ongoing') },
  { id: 'auf', name: 'Agence Universitaire de la Francophonie', city: 'Montréal', country: L('Canada', 'Canada'), coords: { lat: 45.5, lng: -73.57 },
    program: L('Campus numérique francophone & pédagogie hybride', 'Francophone digital campus & hybrid teaching'), duration: L('Permanent', 'Ongoing') },
  { id: 'mesrs', name: 'MESRS', city: 'Abidjan', country: L("Côte d'Ivoire", "Côte d'Ivoire"), coords: { lat: 5.36, lng: -4.01 },
    program: L('Tutelle académique & bourses nationales', 'Academic oversight & national scholarships'), duration: L('Permanent', 'Ongoing') },
  { id: 'american-space', name: 'American Space · U.S. Embassy', city: 'Washington', country: L('États-Unis', 'United States'), coords: { lat: 38.9, lng: -77.04 },
    program: L('Anglais académique, leadership & entrepreneuriat', 'Academic English, leadership & entrepreneurship'), duration: L('Ateliers annuels', 'Yearly workshops') },
  { id: 'paris', name: 'Université partenaire', city: 'Paris', country: L('France', 'France'), coords: { lat: 48.85, lng: 2.35 },
    program: L('Échange Master — semestre', 'Master exchange — semester'), duration: L('1 semestre', '1 semester'), draft: true },
  { id: 'dakar', name: 'Université partenaire', city: 'Dakar', country: L('Sénégal', 'Senegal'), coords: { lat: 14.69, lng: -17.44 },
    program: L('Co-tutelle de thèse', 'Joint PhD supervision'), duration: L('3 ans', '3 years'), draft: true },
  { id: 'casablanca', name: 'Université partenaire', city: 'Casablanca', country: L('Maroc', 'Morocco'), coords: { lat: 33.57, lng: -7.59 },
    program: L('Stage de recherche en biotechnologies', 'Biotechnology research internship'), duration: L('6 mois', '6 months'), draft: true },
  { id: 'seoul', name: 'Université partenaire', city: 'Séoul', country: L('Corée du Sud', 'South Korea'), coords: { lat: 37.56, lng: 126.97 },
    program: L('Bourse d’études numériques', 'Digital studies scholarship'), duration: L('1 an', '1 year'), draft: true },
];
