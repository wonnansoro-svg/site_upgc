/* Admissions. [À VALIDER] calendrier des candidatures et délai de réponse. */
import { L } from '../i18n/LocaleProvider';
import type { AdmissionWindow } from '../types';

export const ADMISSIONS_COPY = {
  word: L('Candidater', 'Apply'),
  subtitle: L('Dix minutes pour postuler. Une réponse sous 21 jours.', 'Ten minutes to apply. An answer within 21 days.'),
  subtitleDraft: true,
  cta: L('Commencer ma candidature', 'Start my application'),
  columns: {
    program: L('Formation', 'Programme'),
    opens: L('Ouverture', 'Opens'),
    closes: L('Date limite', 'Deadline'),
    status: L('Statut', 'Status'),
  },
  status: {
    open: L('Ouvert', 'Open'),
    soon: L('Bientôt', 'Soon'),
    closed: L('Clos', 'Closed'),
  },
};

export const ADMISSION_WINDOWS: AdmissionWindow[] = [
  { program: L('Licence 1 — nouveaux bacheliers', 'Bachelor year 1 — new students'), opensAt: '2026-08-01', closesAt: '2026-10-15', status: 'open', draft: true },
  { program: L('Master 1', 'Master year 1'), opensAt: '2026-09-01', closesAt: '2026-10-30', status: 'open', draft: true },
  { program: L('Doctorat — 1re année', 'PhD — year 1'), opensAt: '2026-10-01', closesAt: '2026-12-15', status: 'open', draft: true },
  { program: L('Médecine — 1re année', 'Medicine — year 1'), opensAt: '2026-08-01', closesAt: '2026-09-30', status: 'closed', draft: true },
  { program: L('Formation continue (CFC)', 'Continuing education (CFC)'), opensAt: '2027-01-05', closesAt: '2027-02-28', status: 'soon', draft: true },
];

export const APPLY_COPY = {
  title: L('Votre candidature', 'Your application'),
  demoNotice: L(
    'Démonstration : le formulaire n’est pas encore relié aux services de l’université. Aucune candidature n’est transmise.',
    'Demo: this form is not yet connected to the university’s systems. No application is sent.'
  ),
  steps: [
    L('Niveau', 'Level'),
    L('Formation', 'Programme'),
    L('Identité', 'Identity'),
    L('Pièces', 'Documents'),
    L('Récapitulatif', 'Summary'),
  ],
  next: L('Continuer', 'Continue'),
  prev: L('Retour', 'Back'),
  submit: L('Envoyer ma candidature', 'Submit my application'),
  saved: L('Brouillon enregistré sur cet appareil', 'Draft saved on this device'),
  reset: L('Recommencer', 'Start over'),
  levelQuestion: L('Quel niveau visez-vous ?', 'Which level are you applying for?'),
  programQuestion: L('Quelle formation ?', 'Which programme?'),
  fields: {
    firstName: L('Prénom', 'First name'),
    lastName: L('Nom', 'Last name'),
    email: L('E-mail', 'Email'),
    phone: L('Téléphone', 'Phone'),
    birthDate: L('Date de naissance', 'Date of birth'),
    bacYear: L('Année du baccalauréat', 'Baccalaureate year'),
  },
  documents: [
    { id: 'bac', label: L('Diplôme ou attestation du baccalauréat', 'Baccalaureate certificate') },
    { id: 'releves', label: L('Relevés de notes', 'Transcripts') },
    { id: 'cni', label: L('Pièce d’identité (CNI)', 'ID card') },
  ],
  fileHint: L('PDF ou JPG, 5 Mo maximum', 'PDF or JPG, 5 MB max'),
  fileReattach: L('Les fichiers ne sont pas conservés dans le brouillon : rejoignez-les avant l’envoi.', 'Files are not kept in the draft: attach them again before submitting.'),
  confirmTitle: L('Candidature enregistrée', 'Application recorded'),
  confirmText: L('Votre numéro de dossier :', 'Your application number:'),
  errors: {
    required: L('Champ obligatoire', 'Required field'),
    email: L('Adresse e-mail invalide', 'Invalid email address'),
    phone: L('Numéro invalide', 'Invalid number'),
    fileType: L('Format accepté : PDF ou JPG', 'Accepted format: PDF or JPG'),
    fileSize: L('Fichier trop lourd (5 Mo max)', 'File too large (5 MB max)'),
    fileMissing: L('Pièce obligatoire', 'Required document'),
  },
};
