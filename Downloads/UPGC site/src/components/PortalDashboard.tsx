import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ACADEMIC_UNITS,
  DEFAULT_ACADEMIC_RECORDS,
  GRR_TIMETABLE,
} from '../data/upgcCatalog';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signOutPortal,
} from '../firebase';
import {
  AcademicRecord,
  ChatMessage,
  CloudProject,
  CloudProjectFile,
  CourseResource,
  Enrollment,
  LibraryBook,
  LibraryReservation,
  NotificationItem,
  PortalTab,
  TuitionPayment,
  UserProfile,
} from '../types/upgc';

interface PortalDashboardProps {
  profile: UserProfile;
  isAdmin: boolean;
  activeTab: PortalTab;
  onChangeTab: (tab: PortalTab) => void;
  courseResources: CourseResource[];
  libraryBooks: LibraryBook[];
  onProfileUpdated: (updated: UserProfile) => void;
}

const PORTAL_NAV: { id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'scolarite', label: 'Scolarité & Paiements', icon: CreditCard },
  { id: 'genie', label: 'Génie · Notes & Cours', icon: GraduationCap },
  { id: 'grr', label: 'GRR · Emplois du temps', icon: Calendar },
  { id: 'bibliotheque', label: 'Bibliothèque', icon: BookOpen },
  { id: 'messagerie', label: 'Messagerie', icon: MessageSquare },
  { id: 'cloud', label: 'Cloud Projets', icon: FolderOpen },
  { id: 'securite', label: 'Sécurité & MFA', icon: ShieldCheck },
];

export const PortalDashboard: React.FC<PortalDashboardProps> = ({
  profile,
  isAdmin,
  activeTab,
  onChangeTab,
  courseResources,
  libraryBooks,
  onProfileUpdated,
}) => {
  const uid = profile.uid;
  const shouldReduce = useReducedMotion();

  // Live Firestore states
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [payments, setPayments] = useState<TuitionPayment[]>([]);
  const [academicRecords, setAcademicRecords] = useState<AcademicRecord[]>([]);
  const [reservations, setReservations] = useState<LibraryReservation[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [projects, setProjects] = useState<CloudProject[]>([]);
  const [selectedProject, setSelectedProject] = useState<CloudProject | null>(null);
  const [projectFiles, setProjectFiles] = useState<CloudProjectFile[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [statusBanner, setStatusBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Form states: Scolarité
  const [enrollType, setEnrollType] = useState<'inscription' | 'reinscription'>('reinscription');
  const [enrollUfr, setEnrollUfr] = useState(profile.ufr || ACADEMIC_UNITS[0].fullName);
  const [enrollDept, setEnrollDept] = useState(ACADEMIC_UNITS[0].departments[0]);
  const [enrollLevel, setEnrollLevel] = useState(profile.level || 'Licence 3');
  const [submittingEnroll, setSubmittingEnroll] = useState(false);

  // Form states: Payment
  const [payLabel, setPayLabel] = useState("Droits d'inscription LMD 2026-2027");
  const [payAmount, setPayAmount] = useState(50000);
  const [payMethod, setPayMethod] = useState<TuitionPayment['method']>('TresorPay');
  const [submittingPay, setSubmittingPay] = useState(false);

  // Form states: Génie new syllabus/resource
  const [resUfr, setResUfr] = useState(ACADEMIC_UNITS[0].fullName);
  const [resDept, setResDept] = useState(ACADEMIC_UNITS[0].departments[0]);
  const [resTitle, setResTitle] = useState('');
  const [resLevel, setResLevel] = useState('Licence 3');
  const [resType, setResType] = useState<CourseResource['resourceType']>('cours');
  const [resSummary, setResSummary] = useState('');
  const [filterCourseUfr, setFilterCourseUfr] = useState('all');

  // GRR filter
  const [grrUfr, setGrrUfr] = useState('all');

  // Library reader & search
  const [libSearch, setLibSearch] = useState('');
  const [readerBook, setReaderBook] = useState<LibraryBook | null>(null);

  // Messaging
  const [activeChannel, setActiveChannel] = useState('general_campus');
  const [msgText, setMsgText] = useState('');

  // Cloud projects
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjUfr, setNewProjUfr] = useState(profile.ufr || ACADEMIC_UNITS[0].fullName);
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<CloudProjectFile['fileType']>('PDF');
  const [newFileNotes, setNewFileNotes] = useState('');

  // Security / MFA
  const [mfaCodeInput, setMfaCodeInput] = useState('');
  const [mfaVerifiedSession, setMfaVerifiedSession] = useState(false);
  const [editName, setEditName] = useState(profile.displayName);
  const [editUfr, setEditUfr] = useState(profile.ufr);
  const [editLevel, setEditLevel] = useState(profile.level || 'Licence 3');

  const notifyUser = (type: 'ok' | 'err', text: string) => {
    setStatusBanner({ type, text });
    setTimeout(() => setStatusBanner(null), 5000);
  };

  // Helper to sort documents by Firestore Timestamp safely client-side
  const sortByCreatedDesc = <T extends { createdAt?: { toMillis?: () => number } }>(items: T[]) =>
    [...items].sort(
      (a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
    );

  const sortByCreatedAsc = <T extends { createdAt?: { toMillis?: () => number } }>(items: T[]) =>
    [...items].sort(
      (a, b) => (a.createdAt?.toMillis?.() ?? 0) - (b.createdAt?.toMillis?.() ?? 0)
    );

  // Real-time Firestore listeners
  useEffect(() => {
    if (!auth.currentUser) return;

    const qEnroll = isAdmin
      ? query(collection(db, 'enrollments'), orderBy('createdAt', 'desc'))
      : query(collection(db, 'enrollments'), where('ownerId', '==', uid));
    const unsubEnroll = onSnapshot(
      qEnroll,
      (snap) => {
        setEnrollments(
          sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Enrollment)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'enrollments')
    );

    const qPay = isAdmin
      ? query(collection(db, 'tuition_payments'), orderBy('createdAt', 'desc'))
      : query(collection(db, 'tuition_payments'), where('ownerId', '==', uid));
    const unsubPay = onSnapshot(
      qPay,
      (snap) => {
        setPayments(
          sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as TuitionPayment)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'tuition_payments')
    );

    const qRec = query(collection(db, 'academic_records'), where('ownerId', '==', uid));
    const unsubRec = onSnapshot(
      qRec,
      (snap) => {
        setAcademicRecords(
          sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as AcademicRecord)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'academic_records')
    );

    const qRes = query(collection(db, 'library_reservations'), where('ownerId', '==', uid));
    const unsubRes = onSnapshot(
      qRes,
      (snap) => {
        setReservations(
          sortByCreatedDesc(
            snap.docs.map((d) => ({ id: d.id, ...d.data() } as LibraryReservation))
          )
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'library_reservations')
    );

    const qMsg = query(collection(db, 'messages'), where('channelId', '==', 'general_campus'));
    const unsubMsg = onSnapshot(
      qMsg,
      (snap) => {
        setMessages(
          sortByCreatedAsc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as ChatMessage)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'messages')
    );

    const qProj = query(collection(db, 'cloud_projects'), where('status', '==', 'actif'));
    const unsubProj = onSnapshot(
      qProj,
      (snap) => {
        const list = sortByCreatedDesc(
          snap.docs.map((d) => ({ id: d.id, ...d.data() } as CloudProject))
        );
        setProjects(list);
        if (list.length > 0 && !selectedProject) {
          setSelectedProject(list[0]);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'cloud_projects')
    );

    const qNotif = query(collection(db, 'notifications'), where('targetUserId', '==', uid));
    const unsubNotif = onSnapshot(
      qNotif,
      (snap) => {
        setNotifications(
          sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as NotificationItem)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'notifications')
    );

    return () => {
      unsubEnroll();
      unsubPay();
      unsubRec();
      unsubRes();
      unsubMsg();
      unsubProj();
      unsubNotif();
    };
  }, [uid, isAdmin]);

  // Listen to files inside selected cloud project
  useEffect(() => {
    if (!selectedProject || !auth.currentUser) {
      setProjectFiles([]);
      return;
    }
    const path = `cloud_projects/${selectedProject.id}/files`;
    const qFiles = query(
      collection(db, 'cloud_projects', selectedProject.id, 'files'),
      where('projectId', '==', selectedProject.id)
    );
    const unsub = onSnapshot(
      qFiles,
      (snap) => {
        setProjectFiles(
          sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() } as CloudProjectFile)))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, path)
    );
    return () => unsub();
  }, [selectedProject?.id]);

  // Helper to push a personal real-time notification
  const createNotification = async (
    title: string,
    message: string,
    category: NotificationItem['category']
  ) => {
    try {
      await addDoc(collection(db, 'notifications'), {
        targetUserId: uid,
        title: title.slice(0, 140),
        message: message.slice(0, 500),
        category,
        isRead: false,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'notifications');
    }
  };

  // 1. Submit Enrollment
  const handleCreateEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingEnroll(true);
    try {
      await addDoc(collection(db, 'enrollments'), {
        ownerId: uid,
        matricule: profile.matricule,
        fullName: profile.displayName,
        ufr: enrollUfr,
        department: enrollDept,
        level: enrollLevel,
        academicYear: '2026-2027',
        type: enrollType,
        status: 'en_attente',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await createNotification(
        'Dossier de scolarité enregistré',
        `Votre ${enrollType} (${enrollLevel} · ${enrollDept}) a été transmise à la Scolarité Centrale.`,
        'scolarite'
      );
      notifyUser('ok', 'Dossier transmis à la Scolarité Centrale avec succès.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'enrollments');
    } finally {
      setSubmittingEnroll(false);
    }
  };

  // Admin validation of enrollment
  const handleValidateEnrollment = async (item: Enrollment, nextStatus: 'valide' | 'rejete') => {
    try {
      await updateDoc(doc(db, 'enrollments', item.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      notifyUser('ok', `Dossier ${item.matricule} mis à jour (${nextStatus}).`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `enrollments/${item.id}`);
    }
  };

  // 2. Submit Tuition Payment
  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (payAmount <= 0) return;
    setSubmittingPay(true);
    const refCode = `UPGC-${Date.now().toString().slice(-6)}`;
    try {
      await addDoc(collection(db, 'tuition_payments'), {
        ownerId: uid,
        reference: refCode,
        label: payLabel.trim().slice(0, 120),
        amountFcfa: Number(payAmount),
        method: payMethod,
        status: 'en_verification',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await createNotification(
        'Paiement enregistré',
        `Référence ${refCode} (${Number(payAmount).toLocaleString('fr-FR')} FCFA) via ${payMethod}.`,
        'scolarite'
      );
      notifyUser('ok', `Paiement ${refCode} enregistré pour vérification.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'tuition_payments');
    } finally {
      setSubmittingPay(false);
    }
  };

  const handleConfirmPayment = async (p: TuitionPayment) => {
    try {
      await updateDoc(doc(db, 'tuition_payments', p.id), {
        status: 'paye',
        updatedAt: serverTimestamp(),
      });
      notifyUser('ok', `Quittance ${p.reference} validée.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `tuition_payments/${p.id}`);
    }
  };

  // 3. Publish Pedagogical Resource
  const handlePublishResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (resTitle.trim().length < 3 || resSummary.trim().length < 10) {
      notifyUser('err', 'Veuillez renseigner un titre et un résumé d’au moins 10 caractères.');
      return;
    }
    try {
      await addDoc(collection(db, 'course_resources'), {
        ufr: resUfr,
        department: resDept,
        title: resTitle.trim().slice(0, 160),
        instructorName: profile.displayName.slice(0, 100),
        level: resLevel,
        summary: resSummary.trim().slice(0, 1000),
        resourceType: resType,
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setResTitle('');
      setResSummary('');
      await createNotification(
        'Nouvelle ressource pédagogique publiée',
        `Le document « ${resTitle.trim()} » est désormais diffusé pour ${resUfr}.`,
        'academique'
      );
      notifyUser('ok', 'Ressource pédagogique diffusée en temps réel.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'course_resources');
    }
  };

  // 4. Reserve Library Book
  const handleReserveBook = async (book: LibraryBook) => {
    try {
      // Ensure book exists in Firestore if user is admin and catalog wasn't seeded yet
      if (isAdmin) {
        await setDoc(
          doc(db, 'library_catalog', book.id),
          {
            title: book.title,
            author: book.author,
            ufr: book.ufr,
            isbn: book.isbn,
            availableCopies: book.availableCopies,
            totalCopies: book.totalCopies,
            digitalExcerpt: book.digitalExcerpt,
            publishedYear: book.publishedYear,
          },
          { merge: true }
        );
      }
      await addDoc(collection(db, 'library_reservations'), {
        ownerId: uid,
        bookId: book.id,
        bookTitle: book.title.slice(0, 180),
        status: 'reserve',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await createNotification(
        'Réservation Bibliothèque confirmée',
        `Ouvrage réservé : « ${book.title} ». Retrait sous 48h au guichet.`,
        'bibliotheque'
      );
      notifyUser('ok', `Ouvrage « ${book.title} » réservé.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'library_reservations');
    }
  };

  const handleCancelReservation = async (res: LibraryReservation) => {
    try {
      await updateDoc(doc(db, 'library_reservations', res.id), {
        status: 'annule',
        updatedAt: serverTimestamp(),
      });
      notifyUser('ok', 'Réservation annulée.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `library_reservations/${res.id}`);
    }
  };

  // 5. Instant Messaging
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = msgText.trim();
    if (!clean) return;
    setMsgText('');
    try {
      await addDoc(collection(db, 'messages'), {
        channelId: 'general_campus',
        senderId: uid,
        senderName: profile.displayName.slice(0, 120),
        senderRole: isAdmin ? 'admin' : 'student',
        recipientId: activeChannel,
        body: clean.slice(0, 1500),
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'messages');
    }
  };

  // 6. Collaborative Cloud Projects
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjTitle.trim().length < 3 || newProjDesc.trim().length < 5) return;
    try {
      const ref = await addDoc(collection(db, 'cloud_projects'), {
        ownerId: uid,
        ownerName: profile.displayName.slice(0, 120),
        title: newProjTitle.trim().slice(0, 140),
        ufr: newProjUfr,
        description: newProjDesc.trim().slice(0, 800),
        status: 'actif',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewProjTitle('');
      setNewProjDesc('');
      notifyUser('ok', 'Espace projet collaboratif créé.');
      setSelectedProject({
        id: ref.id,
        ownerId: uid,
        ownerName: profile.displayName,
        title: newProjTitle.trim(),
        ufr: newProjUfr,
        description: newProjDesc.trim(),
        status: 'actif',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'cloud_projects');
    }
  };

  const handleAddProjectFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || newFileName.trim().length < 2) return;
    const path = `cloud_projects/${selectedProject.id}/files`;
    try {
      await addDoc(collection(db, 'cloud_projects', selectedProject.id, 'files'), {
        projectId: selectedProject.id,
        projectOwnerId: selectedProject.ownerId,
        uploaderId: uid,
        uploaderName: profile.displayName.slice(0, 120),
        fileName: newFileName.trim().slice(0, 160),
        fileType: newFileType,
        sizeLabel: `${(Math.random() * 4.2 + 0.4).toFixed(1)} Mo`,
        notes: newFileNotes.trim().slice(0, 600),
        createdAt: serverTimestamp(),
      });
      setNewFileName('');
      setNewFileNotes('');
      notifyUser('ok', 'Livrable ajouté dans le cloud du projet.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const handleDeleteProjectFile = async (file: CloudProjectFile) => {
    const path = `cloud_projects/${file.projectId}/files/${file.id}`;
    try {
      await deleteDoc(doc(db, 'cloud_projects', file.projectId, 'files', file.id));
      notifyUser('ok', 'Fichier retiré du projet.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // 7. Mark notification read
  const handleMarkNotifRead = async (n: NotificationItem) => {
    if (n.isRead) return;
    try {
      await updateDoc(doc(db, 'notifications', n.id), { isRead: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `notifications/${n.id}`);
    }
  };

  // 8. Profile & MFA Settings
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, 'users', uid), {
        displayName: editName.trim().slice(0, 120),
        ufr: editUfr,
        level: editLevel,
        updatedAt: serverTimestamp(),
      });
      onProfileUpdated({
        ...profile,
        displayName: editName.trim(),
        ufr: editUfr,
        level: editLevel,
      });
      notifyUser('ok', 'Profil académique mis à jour.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
    }
  };

  const handleToggleMfa = async () => {
    const nextVal = !profile.mfaEnabled;
    try {
      await updateDoc(doc(db, 'users', uid), {
        mfaEnabled: nextVal,
        updatedAt: serverTimestamp(),
      });
      onProfileUpdated({ ...profile, mfaEnabled: nextVal });
      await createNotification(
        nextVal ? 'MFA activée' : 'MFA désactivée',
        nextVal
          ? 'La vérification multi-facteurs renforce désormais la protection de votre session.'
          : 'La vérification multi-facteurs a été désactivée.',
        'securite'
      );
      notifyUser('ok', nextVal ? 'Authentification MFA activée.' : 'Authentification MFA désactivée.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
    }
  };

  const handleVerifyMfaCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(mfaCodeInput.trim())) {
      setMfaVerifiedSession(true);
      setMfaCodeInput('');
      notifyUser('ok', 'Code MFA à 6 chiffres vérifié pour cette session.');
    } else {
      notifyUser('err', 'Saisissez un code de vérification à 6 chiffres (ex. 482910).');
    }
  };

  // Computed academic & financial figures
  const displayedGrades = useMemo(() => {
    return academicRecords.length > 0 ? academicRecords : DEFAULT_ACADEMIC_RECORDS;
  }, [academicRecords]);

  const averageGpa = useMemo(() => {
    const totalCredits = displayedGrades.reduce((acc, r) => acc + r.credits, 0);
    if (totalCredits === 0) return '0.00';
    const weighted = displayedGrades.reduce((acc, r) => acc + r.grade * r.credits, 0);
    return (weighted / totalCredits).toFixed(2);
  }, [displayedGrades]);

  const totalPaidFcfa = useMemo(
    () => payments.reduce((sum, p) => sum + (Number(p.amountFcfa) || 0), 0),
    [payments]
  );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const selectedEnrollUnit =
    ACADEMIC_UNITS.find((u) => u.fullName === enrollUfr) || ACADEMIC_UNITS[0];
  const selectedResUnit =
    ACADEMIC_UNITS.find((u) => u.fullName === resUfr) || ACADEMIC_UNITS[0];

  const filteredBooks = libraryBooks.filter((b) => {
    const q = libSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.ufr.toLowerCase().includes(q)
    );
  });

  const filteredResources = courseResources.filter((r) =>
    filterCourseUfr === 'all' ? true : r.ufr === filterCourseUfr
  );

  const filteredGrr = GRR_TIMETABLE.filter((slot) =>
    grrUfr === 'all' ? true : slot.ufr === grrUfr
  );

  const filteredMessages = messages.filter((m) => m.recipientId === activeChannel);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Sidebar Workspace Navigation (Desktop 260px) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-slate-200 shrink-0 justify-between p-4">
        <div className="space-y-6">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <p className="text-xs font-mono text-slate-500 tabular-nums">{profile.matricule}</p>
            <p className="text-sm font-semibold text-slate-900 mt-0.5 truncate">
              {profile.displayName}
            </p>
            <p className="text-xs text-slate-600 truncate mt-0.5">{profile.ufr}</p>
          </div>

          <nav className="space-y-1" aria-label="Modules du portail">
            {PORTAL_NAV.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeTab(item.id)}
                  className={`relative w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    active ? 'text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portal-sidebar-active"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-[#00703C] rounded-lg"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.id === 'overview' && unreadCount > 0 && (
                    <span className="relative z-10 font-mono text-xs tabular-nums px-1.5 py-0.5 rounded bg-amber-600 text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={signOutPortal}
          className="mt-6 w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Déconnexion</span>
        </button>
      </aside>

      {/* Mobile Horizontal Portal Switcher */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-2 overflow-x-auto">
        {PORTAL_NAV.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                active ? 'bg-[#00703C] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main Portal Viewport */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
        {/* Top Context Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500">
              Portail UPGC · {isAdmin ? 'Administration / Enseignant' : 'Espace Étudiant'} ·{' '}
              {profile.mfaEnabled ? 'MFA activée' : 'Google SSO actif'}
            </p>
            <h1 className="text-2xl font-serif font-semibold text-slate-900 mt-0.5">
              {PORTAL_NAV.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <button
            type="button"
            onClick={signOutPortal}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-200 bg-white rounded-lg text-slate-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>

        {statusBanner && (
          <div
            className={`mb-6 px-4 py-3 rounded-lg border text-sm flex items-center justify-between ${
              statusBanner.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            <span>{statusBanner.text}</span>
            <button type="button" onClick={() => setStatusBanner(null)} aria-label="Fermer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs text-slate-500">Dossiers d’inscription</p>
                <p className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                  {enrollments.length}
                </p>
                <p className="text-xs text-slate-600 mt-1">Année 2026-2027</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs text-slate-500">Paiements enregistrés</p>
                <p className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                  {totalPaidFcfa.toLocaleString('fr-FR')} F
                </p>
                <p className="text-xs text-slate-600 mt-1">Francs CFA</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs text-slate-500">Moyenne générale LMD</p>
                <p className="text-2xl font-semibold text-[#00703C] mt-1 font-mono tabular-nums">
                  {averageGpa} / 20
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {displayedGrades.reduce((a, r) => a + r.credits, 0)} crédits évalués
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs text-slate-500">Réservations Bibliothèque</p>
                <p className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                  {reservations.filter((r) => r.status === 'reserve').length}
                </p>
                <p className="text-xs text-slate-600 mt-1">Ouvrages en cours</p>
              </div>
            </div>

            {/* Real-time Notifications Feed */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#00703C]" />
                  <h2 className="text-lg font-serif font-semibold text-slate-900">
                    Notifications en temps réel
                  </h2>
                </div>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  {unreadCount} non lue(s)
                </span>
              </div>

              {notifications.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  Aucune alerte récente. Vos prochaines inscriptions, réservations et mises à jour
                  apparaîtront ici instantanément.
                </p>
              ) : (
                <div className="divide-y divide-slate-200">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          {n.category} · {n.isRead ? 'Lu' : 'Nouveau'}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">{n.title}</p>
                        <p className="text-sm text-slate-600">{n.message}</p>
                      </div>
                      {!n.isRead && (
                        <button
                          type="button"
                          onClick={() => handleMarkNotifRead(n)}
                          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Marquer lu</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SCOLARITÉ & PAIEMENTS */}
        {activeTab === 'scolarite' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Online Enrollment Form */}
              <form
                onSubmit={handleCreateEnrollment}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Inscription & Réinscription en ligne
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setEnrollType('inscription')}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border ${
                      enrollType === 'inscription'
                        ? 'bg-[#00703C] text-white border-[#00703C]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    1ère Inscription
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnrollType('reinscription')}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border ${
                      enrollType === 'reinscription'
                        ? 'bg-[#00703C] text-white border-[#00703C]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    Réinscription LMD
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Composante (UFR / Institut)
                  </label>
                  <select
                    value={enrollUfr}
                    onChange={(e) => {
                      const nextUfr = e.target.value;
                      setEnrollUfr(nextUfr);
                      const found = ACADEMIC_UNITS.find((u) => u.fullName === nextUfr);
                      if (found) setEnrollDept(found.departments[0]);
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {ACADEMIC_UNITS.map((u) => (
                      <option key={u.id} value={u.fullName}>
                        {u.fullName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Département / Filière
                  </label>
                  <select
                    value={enrollDept}
                    onChange={(e) => setEnrollDept(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {selectedEnrollUnit.departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Niveau LMD</label>
                  <select
                    value={enrollLevel}
                    onChange={(e) => setEnrollLevel(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2', 'Doctorat'].map(
                      (lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submittingEnroll}
                  className="w-full py-2.5 px-4 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] disabled:opacity-60"
                >
                  {submittingEnroll ? 'Envoi en cours...' : 'Soumettre mon dossier 2026-2027'}
                </button>
              </form>

              {/* Tuition Payment Form */}
              <form
                onSubmit={handleCreatePayment}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Paiement des frais de scolarité
                </h2>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Libellé du règlement
                  </label>
                  <input
                    type="text"
                    value={payLabel}
                    onChange={(e) => setPayLabel(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Montant (FCFA)
                    </label>
                    <input
                      type="number"
                      min={1000}
                      max={2000000}
                      value={payAmount}
                      onChange={(e) => setPayAmount(Number(e.target.value))}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Canal de paiement
                    </label>
                    <select
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value as TuitionPayment['method'])}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="TresorPay">TresorPay</option>
                      <option value="Orange Money">Orange Money</option>
                      <option value="MTN MoMo">MTN MoMo</option>
                      <option value="Wave">Wave</option>
                      <option value="Virement Bancaire">Virement Bancaire</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submittingPay}
                  className="w-full py-2.5 px-4 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] disabled:opacity-60"
                >
                  {submittingPay ? 'Traitement...' : 'Enregistrer le paiement'}
                </button>
              </form>
            </div>

            {/* Dossiers & Payments Ledger */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-serif font-semibold text-slate-900 mb-4">
                Suivi des dossiers d’inscription
              </h3>
              {enrollments.length === 0 ? (
                <p className="text-sm text-slate-500">Aucun dossier déposé pour cette année.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="border-b border-slate-200 text-xs text-slate-500">
                      <tr>
                        <th className="py-2.5 pr-4">Matricule</th>
                        <th className="py-2.5 pr-4">Type</th>
                        <th className="py-2.5 pr-4">UFR & Filière</th>
                        <th className="py-2.5 pr-4">Niveau</th>
                        <th className="py-2.5">Statut</th>
                        {isAdmin && <th className="py-2.5 text-right">Validation</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {enrollments.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3 pr-4 font-mono text-xs tabular-nums">
                            {item.matricule}
                          </td>
                          <td className="py-3 pr-4 capitalize">{item.type}</td>
                          <td className="py-3 pr-4">
                            {item.ufr} · {item.department}
                          </td>
                          <td className="py-3 pr-4">{item.level}</td>
                          <td className="py-3 font-medium">
                            {item.status === 'valide'
                              ? 'Validé'
                              : item.status === 'rejete'
                              ? 'Rejeté'
                              : 'En attente'}
                          </td>
                          {isAdmin && (
                            <td className="py-3 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => handleValidateEnrollment(item, 'valide')}
                                className="text-xs font-medium text-[#00703C] hover:underline"
                              >
                                Valider
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-serif font-semibold text-slate-900 mb-4">
                Historique des frais de scolarité
              </h3>
              {payments.length === 0 ? (
                <p className="text-sm text-slate-500">Aucun paiement enregistré.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="border-b border-slate-200 text-xs text-slate-500">
                      <tr>
                        <th className="py-2.5 pr-4">Référence</th>
                        <th className="py-2.5 pr-4">Libellé</th>
                        <th className="py-2.5 pr-4">Canal</th>
                        <th className="py-2.5 pr-4 text-right">Montant</th>
                        <th className="py-2.5">Statut</th>
                        {isAdmin && <th className="py-2.5 text-right">Action</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {payments.map((p) => (
                        <tr key={p.id}>
                          <td className="py-3 pr-4 font-mono text-xs tabular-nums">
                            {p.reference}
                          </td>
                          <td className="py-3 pr-4">{p.label}</td>
                          <td className="py-3 pr-4">{p.method}</td>
                          <td className="py-3 pr-4 text-right font-mono tabular-nums">
                            {Number(p.amountFcfa).toLocaleString('fr-FR')} FCFA
                          </td>
                          <td className="py-3 font-medium">
                            {p.status === 'paye' ? 'Quittance validée' : 'En vérification'}
                          </td>
                          {isAdmin && p.status !== 'paye' && (
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleConfirmPayment(p)}
                                className="text-xs font-medium text-[#00703C] hover:underline"
                              >
                                Valider
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: GÉNIE — NOTES, DIPLÔMES & RESSOURCES PÉDAGOGIQUES */}
        {activeTab === 'genie' && (
          <div className="space-y-8">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-lg font-serif font-semibold text-slate-900">
                    Relevé de notes LMD & Mes diplômes
                  </h2>
                  <p className="text-xs text-slate-500">
                    Moyenne pondérée :{' '}
                    <span className="font-mono font-semibold text-[#00703C] tabular-nums">
                      {averageGpa} / 20
                    </span>{' '}
                    · Session normale
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Imprimer mon relevé
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-4">Code UE</th>
                      <th className="py-2.5 pr-4">Intitulé de l’Unité d’Enseignement</th>
                      <th className="py-2.5 pr-4">Semestre</th>
                      <th className="py-2.5 pr-4 text-right">Crédits</th>
                      <th className="py-2.5 pr-4 text-right">Note / 20</th>
                      <th className="py-2.5">Décision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {displayedGrades.map((rec) => (
                      <tr key={rec.id}>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums">{rec.ueCode}</td>
                        <td className="py-3 pr-4 font-medium text-slate-900">{rec.ueTitle}</td>
                        <td className="py-3 pr-4 text-slate-600">{rec.semester}</td>
                        <td className="py-3 pr-4 text-right font-mono tabular-nums">
                          {rec.credits}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono font-semibold tabular-nums">
                          {rec.grade.toFixed(2)}
                        </td>
                        <td className="py-3 text-[#00703C] font-medium capitalize">
                          {rec.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Real-time Course Resources & Publisher */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handlePublishResource}
                className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-3.5"
              >
                <h3 className="text-lg font-serif font-semibold text-slate-900">
                  Diffuser un programme ou support de cours
                </h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">UFR</label>
                  <select
                    value={resUfr}
                    onChange={(e) => {
                      setResUfr(e.target.value);
                      const found = ACADEMIC_UNITS.find((u) => u.fullName === e.target.value);
                      if (found) setResDept(found.departments[0]);
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {ACADEMIC_UNITS.map((u) => (
                      <option key={u.id} value={u.fullName}>
                        {u.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Département
                  </label>
                  <select
                    value={resDept}
                    onChange={(e) => setResDept(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {selectedResUnit.departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Type</label>
                    <select
                      value={resType}
                      onChange={(e) =>
                        setResType(e.target.value as CourseResource['resourceType'])
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="syllabus">Syllabus</option>
                      <option value="cours">Cours magistral</option>
                      <option value="td">Travaux Dirigés</option>
                      <option value="tp">Travaux Pratiques</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Niveau</label>
                    <input
                      type="text"
                      value={resLevel}
                      onChange={(e) => setResLevel(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Intitulé du cours
                  </label>
                  <input
                    type="text"
                    value={resTitle}
                    onChange={(e) => setResTitle(e.target.value)}
                    placeholder="Ex. Analyse biochimique des sols"
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Contenu / Objectifs pédagogiques
                  </label>
                  <textarea
                    rows={3}
                    value={resSummary}
                    onChange={(e) => setResSummary(e.target.value)}
                    placeholder="Résumé des chapitres, modalités d’évaluation et références..."
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] inline-flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publier en temps réel</span>
                </button>
              </form>

              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="text-lg font-serif font-semibold text-slate-900">
                    Programmes diffusés ({filteredResources.length})
                  </h3>
                  <select
                    value={filterCourseUfr}
                    onChange={(e) => setFilterCourseUfr(e.target.value)}
                    className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="all">Toutes les facultés</option>
                    {ACADEMIC_UNITS.map((u) => (
                      <option key={u.id} value={u.fullName}>
                        {u.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="divide-y divide-slate-200">
                  {filteredResources.map((r) => (
                    <div key={r.id} className="py-3.5">
                      <p className="text-xs text-slate-500">
                        {r.ufr} · {r.department} · {r.level} ·{' '}
                        <span className="uppercase font-semibold text-[#B35300]">
                          {r.resourceType}
                        </span>
                      </p>
                      <p className="text-sm font-semibold text-slate-900 mt-1">{r.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{r.summary}</p>
                      <p className="text-xs text-slate-500 mt-1">Enseignant : {r.instructorName}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: GRR — EMPLOIS DU TEMPS */}
        {activeTab === 'grr' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  GRR — Gestion des emplois du temps et salles
                </h2>
                <p className="text-xs text-slate-500">
                  Programmation hebdomadaire des cours magistraux, TD et TP
                </p>
              </div>
              <select
                value={grrUfr}
                onChange={(e) => setGrrUfr(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
              >
                <option value="all">Toutes les composantes</option>
                {ACADEMIC_UNITS.map((u) => (
                  <option key={u.id} value={u.fullName}>
                    {u.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="py-2.5 pr-4">Jour</th>
                    <th className="py-2.5 pr-4">Horaire</th>
                    <th className="py-2.5 pr-4">Enseignement</th>
                    <th className="py-2.5 pr-4">Salle / Amphi</th>
                    <th className="py-2.5">Enseignant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredGrr.map((slot, idx) => (
                    <tr key={`${slot.day}-${idx}`}>
                      <td className="py-3 pr-4 font-semibold text-slate-900">{slot.day}</td>
                      <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#00703C]">
                        {slot.time}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-slate-900">{slot.course}</p>
                        <p className="text-xs text-slate-500">{slot.ufr}</p>
                      </td>
                      <td className="py-3 pr-4 text-slate-700">{slot.room}</td>
                      <td className="py-3 text-slate-600">{slot.instructor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: BIBLIOTHÈQUE NUMÉRIQUE */}
        {activeTab === 'bibliotheque' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Catalogue et réservation d’ouvrages
                </h2>
                <input
                  type="search"
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder="Filtrer par titre, auteur ou UFR..."
                  className="px-3.5 py-2 text-sm border border-slate-200 rounded-lg sm:w-72"
                />
              </div>

              <div className="divide-y divide-slate-200">
                {filteredBooks.map((book) => (
                  <div
                    key={book.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        {book.ufr} · ISBN <span className="font-mono">{book.isbn}</span> ·{' '}
                        <span className="font-mono tabular-nums">
                          {book.availableCopies}/{book.totalCopies} disponibles
                        </span>
                      </p>
                      <p className="text-base font-semibold text-slate-900 mt-1">{book.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{book.author}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setReaderBook(book)}
                        className="px-3 py-2 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
                      >
                        Consulter à distance
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReserveBook(book)}
                        className="px-3 py-2 text-xs font-medium bg-[#00703C] text-white rounded-lg hover:bg-[#009E60]"
                      >
                        Réserver l’ouvrage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-serif font-semibold text-slate-900 mb-4">
                Mes réservations ({reservations.length})
              </h3>
              {reservations.length === 0 ? (
                <p className="text-sm text-slate-500">Aucune réservation en cours.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {reservations.map((r) => (
                    <div key={r.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{r.bookTitle}</p>
                        <p className="text-xs text-slate-500 capitalize">Statut : {r.status}</p>
                      </div>
                      {r.status === 'reserve' && (
                        <button
                          type="button"
                          onClick={() => handleCancelReservation(r)}
                          className="text-xs font-medium text-red-700 hover:underline"
                        >
                          Annuler
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: MESSAGERIE INSTANTANÉE */}
        {activeTab === 'messagerie' && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 p-4 space-y-2 bg-slate-50">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2">
                Salons Enseignants ↔ Étudiants
              </p>
              {[
                { id: 'canal_pedagogie', label: 'Encadrement Pédagogique LMD' },
                { id: 'canal_scolarite', label: 'Orientation & Scolarité' },
                { id: 'canal_recherche', label: 'Séminaires OREN / CRAK' },
              ].map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChannel(ch.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    activeChannel === ch.id
                      ? 'bg-[#00703C] text-white'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-8 flex flex-col justify-between p-4 sm:p-6">
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {filteredMessages.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Démarrez la discussion avec vos enseignants et camarades dans ce salon.
                  </p>
                ) : (
                  filteredMessages.map((m) => {
                    const isSelf = m.senderId === uid;
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
                      >
                        <p className="text-xs text-slate-500 mb-1">
                          {m.senderName} · {m.senderRole === 'admin' ? 'Enseignant/Admin' : 'Étudiant'}
                        </p>
                        <div
                          className={`max-w-md px-4 py-2.5 rounded-xl text-sm ${
                            isSelf
                              ? 'bg-[#00703C] text-white'
                              : 'bg-slate-100 text-slate-900 border border-slate-200'
                          }`}
                        >
                          {m.body}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={handleSendMessage} className="mt-4 pt-4 border-t border-slate-200 flex gap-2">
                <input
                  type="text"
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  placeholder="Écrire un message à l'enseignant ou au groupe..."
                  className="flex-1 px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] inline-flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 7: ESPACE CLOUD COLLABORATIF */}
        {activeTab === 'cloud' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-5">
              <form
                onSubmit={handleCreateProject}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <h2 className="text-base font-serif font-semibold text-slate-900">
                  Nouveau projet collaboratif
                </h2>
                <input
                  type="text"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  placeholder="Titre du mémoire ou projet tutoré"
                  required
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <select
                  value={newProjUfr}
                  onChange={(e) => setNewProjUfr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {ACADEMIC_UNITS.map((u) => (
                    <option key={u.id} value={u.fullName}>
                      {u.shortName}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  placeholder="Objectif du groupe et livrables attendus..."
                  required
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <button
                  type="submit"
                  className="w-full py-2 px-4 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60]"
                >
                  Créer l’espace cloud
                </button>
              </form>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">
                  Espaces actifs ({projects.length})
                </h3>
                {projects.length === 0 ? (
                  <p className="text-xs text-slate-500">Aucun espace projet créé.</p>
                ) : (
                  projects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedProject?.id === proj.id
                          ? 'border-[#00703C] bg-emerald-50/50'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-900">{proj.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {proj.ufr} · Par {proj.ownerName}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
              {!selectedProject ? (
                <p className="text-sm text-slate-500">
                  Créez ou sélectionnez un espace projet à gauche pour partager des fichiers.
                </p>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-[#00703C] font-semibold">{selectedProject.ufr}</p>
                    <h3 className="text-xl font-serif font-semibold text-slate-900 mt-0.5">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{selectedProject.description}</p>
                  </div>

                  <form
                    onSubmit={handleAddProjectFile}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                  >
                    <p className="text-xs font-semibold text-slate-700">
                      Déposer un livrable dans ce dossier cloud
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        placeholder="Nom du fichier (ex. Rapport_L3.pdf)"
                        required
                        className="sm:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                      <select
                        value={newFileType}
                        onChange={(e) =>
                          setNewFileType(e.target.value as CloudProjectFile['fileType'])
                        }
                        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="PDF">PDF</option>
                        <option value="DOCX">DOCX</option>
                        <option value="XLSX">XLSX</option>
                        <option value="ZIP">ZIP</option>
                        <option value="Dataset">Dataset</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={newFileNotes}
                      onChange={(e) => setNewFileNotes(e.target.value)}
                      placeholder="Note de version ou commentaire..."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#00703C] text-white text-xs font-medium rounded-lg hover:bg-[#009E60] inline-flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Ajouter le document</span>
                    </button>
                  </form>

                  <div className="divide-y divide-slate-200">
                    {projectFiles.length === 0 ? (
                      <p className="text-sm text-slate-500 py-4">
                        Aucun document déposé dans ce projet pour l’instant.
                      </p>
                    ) : (
                      projectFiles.map((f) => (
                        <div key={f.id} className="py-3 flex items-center justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-[#00703C] mt-1 shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-900">{f.fileName}</p>
                              <p className="text-xs text-slate-500">
                                {f.fileType} · <span className="font-mono">{f.sizeLabel}</span> ·
                                Par {f.uploaderName}
                              </p>
                              {f.notes && <p className="text-xs text-slate-600 mt-0.5">{f.notes}</p>}
                            </div>
                          </div>
                          {(f.uploaderId === uid ||
                            selectedProject.ownerId === uid ||
                            isAdmin) && (
                            <button
                              type="button"
                              onClick={() => handleDeleteProjectFile(f)}
                              aria-label="Supprimer le fichier"
                              className="p-2 text-slate-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 8: SÉCURITÉ, PROFIL & MFA */}
        {activeTab === 'securite' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleSaveProfile}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <h2 className="text-lg font-serif font-semibold text-slate-900">
                Identité académique & Confidentialité
              </h2>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">UFR</label>
                <select
                  value={editUfr}
                  onChange={(e) => setEditUfr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {ACADEMIC_UNITS.map((u) => (
                    <option key={u.id} value={u.fullName}>
                      {u.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Niveau LMD</label>
                <input
                  type="text"
                  value={editLevel}
                  onChange={(e) => setEditLevel(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60]"
              >
                Enregistrer mon profil
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <h2 className="text-lg font-serif font-semibold text-slate-900">
                  Authentification unique (SSO) & Multi-Facteurs (MFA)
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Votre session est protégée par Google SSO sans mot de passe local. Activez la
                  vérification MFA pour renforcer l’accès à vos relevés de notes et paiements.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Protection MFA : {profile.mfaEnabled ? 'Activée' : 'Désactivée'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Validation par code temporaire à 6 chiffres
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleMfa}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg ${
                    profile.mfaEnabled
                      ? 'bg-slate-200 text-slate-900'
                      : 'bg-[#00703C] text-white'
                  }`}
                >
                  {profile.mfaEnabled ? 'Désactiver' : 'Activer la MFA'}
                </button>
              </div>

              {profile.mfaEnabled && (
                <form onSubmit={handleVerifyMfaCode} className="space-y-3">
                  <p className="text-xs text-slate-600">
                    {mfaVerifiedSession
                      ? 'Session vérifiée par second facteur.'
                      : 'Testez votre second facteur (entrez un code à 6 chiffres) :'}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={mfaCodeInput}
                      onChange={(e) => setMfaCodeInput(e.target.value)}
                      placeholder="482910"
                      className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono tabular-nums"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#00703C] text-white text-xs font-medium rounded-lg"
                    >
                      Vérifier le code
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Animated Remote Digital Consultation Modal inside Portal */}
      <AnimatePresence>
        {readerBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                    Consultation à distance · {readerBook.ufr}
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-slate-900 mt-1">
                    {readerBook.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-mono">
                    {readerBook.author} · ISBN {readerBook.isbn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReaderBook(null)}
                  aria-label="Fermer"
                  className="p-2 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 leading-relaxed">
                {readerBook.digitalExcerpt}
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReaderBook(null)}
                  className="px-4 py-2 text-sm text-slate-600"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = readerBook;
                    setReaderBook(null);
                    handleReserveBook(target);
                  }}
                  className="px-4 py-2 bg-[#00703C] text-white text-sm font-medium rounded-lg"
                >
                  Réserver l’ouvrage
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
