import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleProvider';
import { useHashRoute } from '../hooks/useHashRoute';
import { useLenis } from '../hooks/useLenis';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE, UI } from '../content/site';
import { PROGRAMS } from '../content/programs';
import { NEWS, EVENTS } from '../content/news';
import { SERVICE_INFO } from '../content/services';
import type { PortalTab } from '../types/upgc';
import { Preloader } from './layout/Preloader';
import { Cursor } from './layout/Cursor';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { CampusIso } from './sections/CampusIso';
import { Building } from './sections/Building';
import { GlobePartners } from './sections/GlobePartners';
import { Programs } from './sections/Programs';
import { Research } from './sections/Research';
import { StudentLife } from './sections/StudentLife';
import { News } from './sections/News';
import { Admissions } from './sections/Admissions';
import { Contact } from './sections/Contact';
import { ServicesHorizontalRail } from './ServicesHorizontalRail';
import { preloadScenes } from './three/preload';

// Pages secondaires : téléchargées seulement quand on les ouvre (formulaire, zod, react-hook-form…)
const ApplyPage = lazy(() => import('./pages/ApplyPage').then((m) => ({ default: m.ApplyPage })));
const ProgramDetail = lazy(() => import('./pages/DetailPages').then((m) => ({ default: m.ProgramDetail })));
const NewsDetail = lazy(() => import('./pages/DetailPages').then((m) => ({ default: m.NewsDetail })));
const PageFallback = () => <div className="min-h-screen" aria-busy="true" />;

export interface SiteAppProps {
  onOpenPortal: (tab?: PortalTab) => void;
}

const HEADER_OFFSET = -80;

/** Site public : routes #/, #/formations/:slug, #/actualites/:slug, #/candidater. */
export const SiteApp: React.FC<SiteAppProps> = ({ onOpenPortal }) => {
  const { t, locale } = useLocale();
  const { scrollTo } = useLenis();
  const [route, navigate] = useHashRoute();
  const [ready, setReady] = useState(false);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [serviceInfo, setServiceInfo] = useState<string | null>(null);

  // Haut de page à chaque changement de route, puis recalcul des déclencheurs de scroll
  useEffect(() => {
    if (!pendingSection) scrollTo(0, { immediate: true });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  // Défilement vers une section après retour à l'accueil
  useEffect(() => {
    if (route.name !== 'home' || !pendingSection) return;
    const id = window.setTimeout(() => {
      const el = document.getElementById(pendingSection);
      if (el) scrollTo(el, { offset: HEADER_OFFSET });
      setPendingSection(null);
    }, 150);
    return () => window.clearTimeout(id);
  }, [route, pendingSection, scrollTo]);

  const goSection = useCallback(
    (id: string) => {
      if (route.name !== 'home') {
        setPendingSection(id);
        navigate({ name: 'home' });
        return;
      }
      const el = document.getElementById(id);
      if (el) scrollTo(el, { offset: HEADER_OFFSET });
    },
    [route.name, navigate, scrollTo]
  );

  const goHome = () => navigate({ name: 'home' });
  const goApply = () => navigate({ name: 'apply' });

  const handleService = (serviceId: string, portalTab: PortalTab | null) => {
    if (portalTab) return onOpenPortal(portalTab);
    if (serviceId === 'actualite') return goSection('actualites');
    if (SERVICE_INFO[serviceId]) setServiceInfo(serviceId);
  };

  // SEO : métadonnées et schema.org selon la page
  const program = route.name === 'program' ? PROGRAMS.find((p) => p.slug === route.slug) : undefined;
  const news = route.name === 'news' ? NEWS.find((n) => n.slug === route.slug) : undefined;
  const baseTitle = `${SITE.name} (${SITE.acronym}) — ${SITE.city}`;
  usePageMeta(
    program
      ? {
          title: `${t(program.title)} — ${SITE.acronym}`,
          description: t(program.summary),
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'EducationalOccupationalProgram',
            name: t(program.title),
            description: t(program.summary),
            timeToComplete: `P${program.durationYears}Y`,
            provider: { '@type': 'CollegeOrUniversity', name: SITE.name },
            offers: { '@type': 'Offer', price: program.fees, priceCurrency: 'XOF' },
          },
        }
      : news
        ? { title: `${t(news.title)} — ${SITE.acronym}`, description: t(news.summary) }
        : route.name === 'apply'
          ? { title: `${t(UI.apply)} — ${SITE.acronym}`, description: t({ fr: 'Candidature en ligne à l’UPGC.', en: 'Apply online to UPGC.' }) }
          : {
              title: baseTitle,
              description: t({
                fr: "Site officiel de l'Université Peleforo Gon Coulibaly de Korhogo : formations LMD, campus, recherche, international et candidatures.",
                en: 'Official website of Peleforo Gon Coulibaly University, Korhogo: LMD programmes, campus, research, international and admissions.',
              }),
              jsonLd: EVENTS.map((e) => ({
                '@context': 'https://schema.org',
                '@type': 'Event',
                name: t(e.title),
                startDate: e.start,
                endDate: e.end,
                location: { '@type': 'Place', name: e.location },
                organizer: { '@type': 'CollegeOrUniversity', name: SITE.name },
              })),
            }
  );

  const info = serviceInfo ? SERVICE_INFO[serviceInfo] : null;

  return (
    <div className="bg-[#F7F5F2]" lang={locale}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:rounded-full">
        {t({ fr: 'Aller au contenu', en: 'Skip to content' })}
      </a>
      <Preloader
        onDone={() => {
          setReady(true);
          preloadScenes(); // télécharge la 3D en arrière-plan pendant que le visiteur regarde le hero
        }}
      />
      <Cursor />
      <Header onNavigate={goSection} onOpenPortal={() => onOpenPortal('overview')} onApply={goApply} onHome={goHome} />

      <div id="contenu">
        {route.name === 'home' && (
          <main>
            <Hero ready={ready} />
            <Manifesto />
            <CampusIso onDiscover={() => goSection('formations')} />
            <Building />
            <GlobePartners onSeeProgram={() => goSection('formations')} />
            <Programs onOpenProgram={(slug) => navigate({ name: 'program', slug })} onApply={goApply} />
            <Research />
            <StudentLife />
            <ServicesHorizontalRail onServiceClick={handleService} />
            <News onOpenNews={(slug) => navigate({ name: 'news', slug })} />
            <Admissions onApply={goApply} />
            <Contact />
          </main>
        )}
        <Suspense fallback={<PageFallback />}>
          {route.name === 'program' && <ProgramDetail slug={route.slug} onBack={() => goSection('formations')} onApply={goApply} />}
          {route.name === 'news' && <NewsDetail slug={route.slug} onBack={() => goSection('actualites')} />}
          {route.name === 'apply' && <ApplyPage onBack={goHome} />}
        </Suspense>
      </div>

      <Footer onNavigate={goSection} onApply={goApply} />

      {info && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={t(info.title)} onClick={() => setServiceInfo(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setServiceInfo(null)} aria-label={t(UI.close)} className="absolute right-4 top-4 w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00703C]">{t(info.subtitle)}</p>
            <h3 className="font-grotesk font-light text-3xl mt-2">{t(info.title)}</h3>
            {info.body.map((b) => (
              <p key={b.fr} className="text-sm text-[#57534E] mt-4 leading-relaxed">{t(b)}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
