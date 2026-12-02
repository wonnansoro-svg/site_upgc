import { Suspense, lazy, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteApp } from './components/SiteApp';
import { LocaleProvider } from './i18n/LocaleProvider';
import { LenisProvider } from './hooks/useLenis';
import type { PortalTab } from './types/upgc';

// Le portail étudiant (et donc Firebase) n'est téléchargé qu'à son ouverture.
const PortalApp = lazy(() => import('./components/PortalApp'));

function AppContent() {
  const [mode, setMode] = useState<'public' | 'portal'>('public');
  const [portalTab, setPortalTab] = useState<PortalTab>('overview');

  const openPortal = (tab: PortalTab = 'overview') => {
    setPortalTab(tab);
    setMode('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToShowcase = () => {
    setMode('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Site public (vitrine immersive) : il a son propre header et son pied de page
  if (mode === 'public') {
    return <SiteApp onOpenPortal={openPortal} />;
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F4]">
          <p className="text-sm text-[#57534E]">Chargement du portail UPGC...</p>
        </div>
      }
    >
      <PortalApp tab={portalTab} onChangeTab={setPortalTab} onBackToShowcase={backToShowcase} />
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
