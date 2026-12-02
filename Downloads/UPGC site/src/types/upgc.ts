import type { Timestamp } from 'firebase/firestore';

export type UserRole = 'student' | 'faculty' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  matricule: string;
  role: UserRole;
  ufr: string;
  level?: string;
  mfaEnabled: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Enrollment {
  id: string;
  ownerId: string;
  matricule: string;
  fullName: string;
  ufr: string;
  department: string;
  level: string;
  academicYear: string;
  type: 'inscription' | 'reinscription';
  status: 'en_attente' | 'valide' | 'rejete';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface TuitionPayment {
  id: string;
  ownerId: string;
  reference: string;
  label: string;
  amountFcfa: number;
  method: 'TresorPay' | 'Orange Money' | 'MTN MoMo' | 'Wave' | 'Virement Bancaire';
  status: 'en_verification' | 'paye';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AcademicRecord {
  id: string;
  ownerId: string;
  ueCode: string;
  ueTitle: string;
  semester: string;
  ufr: string;
  credits: number;
  grade: number;
  status: 'admis' | 'ajourne' | 'en_cours';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CourseResource {
  id: string;
  ufr: string;
  department: string;
  title: string;
  instructorName: string;
  level: string;
  summary: string;
  resourceType: 'syllabus' | 'cours' | 'td' | 'tp';
  authorId: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  ufr: string;
  isbn: string;
  availableCopies: number;
  totalCopies: number;
  digitalExcerpt: string;
  publishedYear: number;
}

export interface LibraryReservation {
  id: string;
  ownerId: string;
  bookId: string;
  bookTitle: string;
  status: 'reserve' | 'emprunte' | 'retourne' | 'annule';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  body: string;
  createdAt?: Timestamp;
}

export interface CloudProject {
  id: string;
  ownerId: string;
  ownerName: string;
  title: string;
  ufr: string;
  description: string;
  status: 'actif' | 'archive';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CloudProjectFile {
  id: string;
  projectId: string;
  projectOwnerId: string;
  uploaderId: string;
  uploaderName: string;
  fileName: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'ZIP' | 'Dataset';
  sizeLabel: string;
  notes?: string;
  createdAt?: Timestamp;
}

export interface NotificationItem {
  id: string;
  targetUserId: string;
  title: string;
  message: string;
  category: 'scolarite' | 'academique' | 'bibliotheque' | 'securite';
  isRead: boolean;
  createdAt?: Timestamp;
}

export interface NewsEventItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  eventDate: string;
  location: string;
  kind: 'actualite' | 'evenement';
}

export type PortalTab =
  | 'overview'
  | 'scolarite'
  | 'genie'
  | 'grr'
  | 'bibliotheque'
  | 'messagerie'
  | 'cloud'
  | 'securite';

export type PublicSectionId =
  | 'accueil'
  | 'upgc'
  | 'administration'
  | 'formation'
  | 'recherche'
  | 'cooperation'
  | 'scolarite'
  | 'actualites'
  | 'services'
  | 'contacts';
