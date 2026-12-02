/* Portail étudiant : tout ce qui dépend de Firebase (authentification, profils,
   catalogues synchronisés). Chargé à la demande depuis App.tsx, pour que le site
   public ne télécharge pas Firebase. */
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { Navbar } from './Navbar';
import { PortalAuthGate } from './PortalAuthGate';
import { PortalDashboard } from './PortalDashboard';
import {
  ACADEMIC_UNITS,
  INITIAL_COURSE_RESOURCES,
  INITIAL_LIBRARY_BOOKS,
  INITIAL_NEWS_EVENTS,
} from '../data/upgcCatalog';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { CourseResource, LibraryBook, PortalTab, UserProfile } from '../types/upgc';

const ADMIN_EMAIL = 'wonnan@digifemmes.com';

export interface PortalAppProps {
  tab: PortalTab;
  onChangeTab: (tab: PortalTab) => void;
  onBackToShowcase: () => void;
}

export default function PortalApp({ tab, onChangeTab, onBackToShowcase }: PortalAppProps) {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Catalogues synchronisés en direct (complétés par les données de base)
  const [courseResources, setCourseResources] = useState<CourseResource[]>(INITIAL_COURSE_RESOURCES);
  const [libraryBooks, setLibraryBooks] = useState<LibraryBook[]>(INITIAL_LIBRARY_BOOKS);

  const isAdmin = Boolean(authUser?.emailVerified) && authUser?.email === ADMIN_EMAIL;

  useEffect(() => {
    const qRes = query(collection(db, 'course_resources'), orderBy('createdAt', 'desc'));
    const unsubRes = onSnapshot(
      qRes,
      (snap) => {
        if (!snap.empty) {
          const live = snap.docs.map((d) => ({ id: d.id, ...d.data() } as CourseResource));
          const liveIds = new Set(live.map((x) => x.id));
          setCourseResources([...live, ...INITIAL_COURSE_RESOURCES.filter((b) => !liveIds.has(b.id))]);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'course_resources')
    );

    const qBooks = query(collection(db, 'library_catalog'));
    const unsubBooks = onSnapshot(
      qBooks,
      (snap) => {
        if (!snap.empty) {
          const live = snap.docs.map((d) => ({ id: d.id, ...d.data() } as LibraryBook));
          const liveIds = new Set(live.map((x) => x.id));
          setLibraryBooks([...live, ...INITIAL_LIBRARY_BOOKS.filter((b) => !liveIds.has(b.id))]);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'library_catalog')
    );

    return () => {
      unsubRes();
      unsubBooks();
    };
  }, []);

  // Session + création automatique du profil + initialisation des catalogues par l'admin
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      if (!user) {
        setUserProfile(null);
        setAuthReady(true);
        return;
      }

      try {
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          setUserProfile(snap.data() as UserProfile);
        } else {
          const isUserAdmin = Boolean(user.emailVerified && user.email === ADMIN_EMAIL);
          const matricule = `UPGC-26-${user.uid.slice(0, 5).toUpperCase()}`;
          const newProfile: UserProfile = {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'Étudiant UPGC',
            matricule,
            role: isUserAdmin ? 'admin' : 'student',
            ufr: ACADEMIC_UNITS[0].fullName,
            level: 'Licence 3',
            mfaEnabled: false,
          };
          await setDoc(userRef, {
            ...newProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setUserProfile(newProfile);
        }

        if (user.emailVerified && user.email === ADMIN_EMAIL) {
          const libSnap = await getDocs(collection(db, 'library_catalog'));
          if (libSnap.empty) {
            await Promise.all(
              INITIAL_LIBRARY_BOOKS.map((b) =>
                setDoc(doc(db, 'library_catalog', b.id), {
                  title: b.title,
                  author: b.author,
                  ufr: b.ufr,
                  isbn: b.isbn,
                  availableCopies: b.availableCopies,
                  totalCopies: b.totalCopies,
                  digitalExcerpt: b.digitalExcerpt,
                  publishedYear: b.publishedYear,
                })
              )
            );
          }
          const newsSnap = await getDocs(collection(db, 'news_events'));
          if (newsSnap.empty) {
            await Promise.all(
              INITIAL_NEWS_EVENTS.map((n) =>
                setDoc(doc(db, 'news_events', n.id), {
                  title: n.title,
                  summary: n.summary,
                  category: n.category,
                  eventDate: n.eventDate,
                  location: n.location,
                  kind: n.kind,
                  createdAt: serverTimestamp(),
                })
              )
            );
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenPortal = (next: PortalTab = 'overview') => {
    onChangeTab(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        mode="portal"
        userProfile={userProfile}
        onNavigateSection={handleNavigateSection}
        onOpenPortal={handleOpenPortal}
        onBackToShowcase={onBackToShowcase}
      />

      {!authReady ? (
        <div className="flex-1 flex items-center justify-center p-12 bg-[#FAF8F4]">
          <p className="text-sm text-[#57534E]">Vérification de votre session UPGC...</p>
        </div>
      ) : !authUser || !userProfile ? (
        <PortalAuthGate onBackToShowcase={onBackToShowcase} />
      ) : (
        <PortalDashboard
          profile={userProfile}
          isAdmin={isAdmin}
          activeTab={tab}
          onChangeTab={onChangeTab}
          courseResources={courseResources}
          libraryBooks={libraryBooks}
          onProfileUpdated={setUserProfile}
        />
      )}
    </div>
  );
}
