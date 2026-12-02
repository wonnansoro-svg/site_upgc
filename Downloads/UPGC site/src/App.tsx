import { Suspense, lazy, useEffect, useState } from 'react';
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
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteApp } from './components/SiteApp';
import { LocaleProvider } from './i18n/LocaleProvider';
import { LenisProvider } from './hooks/useLenis';
import {
  ACADEMIC_UNITS,
  INITIAL_COURSE_RESOURCES,
  INITIAL_LIBRARY_BOOKS,
  INITIAL_NEWS_EVENTS,
} from './data/upgcCatalog';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  CourseResource,
  LibraryBook,
  NewsEventItem,
  PortalTab,
  UserProfile,
} from './types/upgc';

// Le portail étudiant n'est chargé qu'à son ouverture (allège le site public)
const Navbar = lazy(() => import('./components/Navbar').then((m) => ({ default: m.Navbar })));
const PortalAuthGate = lazy(() => import('./components/PortalAuthGate').then((m) => ({ default: m.PortalAuthGate })));
const PortalDashboard = lazy(() => import('./components/PortalDashboard').then((m) => ({ default: m.PortalDashboard })));

const ADMIN_EMAIL = 'wonnan@digifemmes.com';

function AppContent() {
  const [mode, setMode] = useState<'public' | 'portal'>('public');
  const [portalTab, setPortalTab] = useState<PortalTab>('overview');
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Public + live-synced catalog collections
  const [courseResources, setCourseResources] = useState<CourseResource[]>(
    INITIAL_COURSE_RESOURCES
  );
  const [libraryBooks, setLibraryBooks] = useState<LibraryBook[]>(INITIAL_LIBRARY_BOOKS);
  // Actualités Firestore : conservées pour le portail, la vitrine utilise src/content/news.ts
  const [, setNewsEvents] = useState<NewsEventItem[]>(INITIAL_NEWS_EVENTS);

  const isAdmin =
    Boolean(authUser?.emailVerified) && authUser?.email === ADMIN_EMAIL;

  // Listen to public catalogs (merged with rich baseline so vitrine is always complete)
  useEffect(() => {
    const qRes = query(collection(db, 'course_resources'), orderBy('createdAt', 'desc'));
    const unsubRes = onSnapshot(
      qRes,
      (snap) => {
        if (!snap.empty) {
          const live = snap.docs.map((d) => ({ id: d.id, ...d.data() } as CourseResource));
          const liveIds = new Set(live.map((x) => x.id));
          setCourseResources([
            ...live,
            ...INITIAL_COURSE_RESOURCES.filter((b) => !liveIds.has(b.id)),
          ]);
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
          setLibraryBooks([
            ...live,
            ...INITIAL_LIBRARY_BOOKS.filter((b) => !liveIds.has(b.id)),
          ]);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'library_catalog')
    );

    const qNews = query(collection(db, 'news_events'), orderBy('createdAt', 'desc'));
    const unsubNews = onSnapshot(
      qNews,
      (snap) => {
        if (!snap.empty) {
          const live = snap.docs.map((d) => ({ id: d.id, ...d.data() } as NewsEventItem));
          const liveIds = new Set(live.map((x) => x.id));
          setNewsEvents([
            ...live,
            ...INITIAL_NEWS_EVENTS.filter((b) => !liveIds.has(b.id)),
          ]);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'news_events')
    );

    return () => {
      unsubRes();
      unsubBooks();
      unsubNews();
    };
  }, []);

  // Auth listener + automatic user profile bootstrap + admin catalog seed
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

        // Seed public library catalog & news into Firestore when admin signs in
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
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPortal = (tab: PortalTab = 'overview') => {
    setPortalTab(tab);
    setMode('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Site public (vitrine immersive) : il a son propre header et son pied de page
  if (mode === 'public') {
    return <SiteApp onOpenPortal={handleOpenPortal} />;
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F4]" />}>
    <div className="min-h-screen flex flex-col">
      <Navbar
        mode={mode}
        userProfile={userProfile}
        onNavigateSection={handleNavigateSection}
        onOpenPortal={handleOpenPortal}
        onBackToShowcase={() => {
          setMode('public');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {!authReady ? (
        <div className="flex-1 flex items-center justify-center p-12 bg-[#FAF8F4]">
          <p className="text-sm text-[#57534E]">Vérification de votre session UPGC...</p>
        </div>
      ) : !authUser || !userProfile ? (
        <PortalAuthGate onBackToShowcase={() => setMode('public')} />
      ) : (
        <PortalDashboard
          profile={userProfile}
          isAdmin={isAdmin}
          activeTab={portalTab}
          onChangeTab={setPortalTab}
          courseResources={courseResources}
          libraryBooks={libraryBooks}
          onProfileUpdated={setUserProfile}
        />
      )}
    </div>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LocaleProvider>
        <LenisProvider>
          <AppContent />
        </LenisProvider>
      </LocaleProvider>
    </ErrorBoundary>
  );
}
