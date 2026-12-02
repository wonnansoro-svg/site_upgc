import React, { Suspense, lazy, useRef, useState } from 'react';
import { SceneBoundary, SceneFallback, SceneLoader, loadCampusScene } from '../three/preload';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../../i18n/LocaleProvider';
import { CAMPUS_COPY, CAMPUS_SIGNS, CAMPUS_ZONES } from '../../content/campus';
import { UI } from '../../content/site';
import { useLiteMode, useNearViewport } from '../../hooks/useLiteMode';
import { useIsMobile } from '../../hooks/useReducedMotion';
import { useLenis } from '../../hooks/useLenis';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';
import { LineReveal } from '../ui/LineReveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CampusScene = lazy(loadCampusScene);

export interface CampusIsoProps {
  onDiscover: (zoneId: string) => void;
}

/** Version mobile / mode allégé : cartes à faire défiler au doigt. */
const CampusCards: React.FC<CampusIsoProps> = ({ onDiscover }) => {
  const { t } = useLocale();
  return (
    <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 [scrollbar-width:none]">
      {CAMPUS_ZONES.map((z) => (
        <article key={z.id} className="snap-start shrink-0 w-[82vw] max-w-sm bg-white rounded-3xl p-6 border border-[#E9E9E9]">
          <p className="font-condensed text-5xl text-[#F77F00]">{z.number}</p>
          <h3 className="font-grotesk text-2xl font-normal mt-2">{t(z.title)}</h3>
          <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{t(z.description)}</p>
          {z.hotspots.map((h) => (
            <p key={h.id} className="mt-3 text-xs font-semibold text-[#00703C]">
              + {t(h.label)}
              {h.stat ? ` · ${t(h.stat)}` : ''} <DraftBadge show={h.draft} />
            </p>
          ))}
          <PillButton variant="green" size="sm" arrow className="mt-5" onClick={() => onDiscover(z.id)}>
            {t(UI.discover)}
          </PillButton>
        </article>
      ))}
    </div>
  );
};

export const CampusIso: React.FC<CampusIsoProps> = ({ onDiscover }) => {
  const { t } = useLocale();
  const lite = useLiteMode();
  const mobile = useIsMobile();
  const { scrollTo } = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const [nearRef, near] = useNearViewport<HTMLDivElement>('150% 0px');
  const [active, setActive] = useState(0);
  const zone = CAMPUS_ZONES[active];
  const simple = lite || mobile;

  useGSAP(
    () => {
      if (simple || !sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const idx = Math.min(CAMPUS_ZONES.length - 1, Math.floor(self.progress * CAMPUS_ZONES.length));
          setActive(idx);
        },
      });
    },
    { scope: sectionRef, dependencies: [simple] }
  );

  const goToZone = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const span = section.offsetHeight - window.innerHeight;
    scrollTo(top + ((idx + 0.5) / CAMPUS_ZONES.length) * span);
  };

  const header = (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(CAMPUS_COPY.eyebrow)}</p>
        <LineReveal text={t(CAMPUS_COPY.title)} className="font-condensed uppercase text-[clamp(3rem,7vw,6.5rem)] leading-[0.88] mt-3" />
      </div>
      <span className="text-[11px] uppercase tracking-[0.2em] text-[#78716C]">{t(CAMPUS_COPY.illustrative)}</span>
    </div>
  );

  if (simple) {
    return (
      <section id="campus" data-theme="light" className="bg-[#F1EEE6] text-[#0A0A0A] py-24 px-4 sm:px-6">
        <div className="max-w-[90rem] mx-auto">
          {header}
          <CampusCards onDiscover={onDiscover} />
        </div>
      </section>
    );
  }

  return (
    <section id="campus" ref={sectionRef} data-theme="light" className="relative bg-[#F1EEE6] text-[#0A0A0A]" style={{ height: `${CAMPUS_ZONES.length * 70 + 30}vh` }}>
      <div ref={nearRef} className="sticky top-0 h-screen overflow-hidden flex">
        {/* Colonne de texte à gauche : le titre et la carte ne se superposent plus à la maquette */}
        <aside className="relative z-10 shrink-0 w-[clamp(340px,34vw,480px)] h-full flex flex-col justify-center gap-5 pt-24 pb-24 pl-6 lg:pl-[max(1.5rem,calc((100vw-90rem)/2+1.5rem))] pr-6 bg-[#F1EEE6]">
          {/* fondu vers la maquette */}
          <span className="pointer-events-none absolute top-0 bottom-0 -right-16 w-16 bg-gradient-to-r from-[#F1EEE6] to-transparent" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(CAMPUS_COPY.eyebrow)}</p>
            <LineReveal text={t(CAMPUS_COPY.title)} className="font-condensed uppercase text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[0.9] mt-2" />
          </div>
          <div key={zone.id} className="bg-white rounded-3xl p-6 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.3)] animate-[fadeUp_.5s_ease-out]">
            <p className="font-condensed text-4xl text-[#F77F00] leading-none">{zone.number}</p>
            <h3 className="font-grotesk text-xl font-normal mt-2">{t(zone.title)}</h3>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{t(zone.description)}</p>
            {zone.hotspots.some((h) => h.draft) && <DraftBadge className="mt-3" />}
            <div className="mt-4 flex flex-wrap gap-2">
              <PillButton variant="green" size="sm" arrow onClick={() => onDiscover(zone.id)}>
                {t(UI.discover)}
              </PillButton>
              <PillButton variant="ghost" size="sm" disabled title={t(UI.draft)}>
                {t(UI.virtualTour)}
              </PillButton>
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">{t(CAMPUS_COPY.illustrative)}</span>
        </aside>

        {/* Maquette 3D à droite */}
        <div className="relative flex-1 h-full min-w-0">
          <div className="absolute inset-0">
            {near && (
              <SceneBoundary fallback={<SceneFallback image="/images/hero_upgc_campus_1796172028845.webp" message={t({ fr: "Maquette 3D indisponible sur cet appareil", en: "3D model unavailable on this device" })} />}>
              <Suspense fallback={<SceneLoader label={t({ fr: 'Chargement de la maquette 3D…', en: 'Loading 3D model…' })} />}>
                <CampusScene
                  target={zone.cameraTarget}
                  zoom={zone.zoom}
                  hotspots={zone.hotspots.map((h) => ({ id: h.id, position: h.position, label: t(h.label), stat: h.stat ? t(h.stat) : undefined }))}
                  signs={CAMPUS_SIGNS.map((s) => ({ id: s.id, text: t(s.label), position: s.position, color: s.color }))}
                />
              </Suspense>
              </SceneBoundary>
            )}
          </div>

        {/* Onglets numérotés */}
        <div className="absolute bottom-6 inset-x-0 flex justify-center px-4">
          <div className="flex gap-1 bg-white/80 backdrop-blur-md rounded-full p-1.5 shadow-lg overflow-x-auto max-w-full" role="tablist" aria-label={t(CAMPUS_COPY.eyebrow)}>
            {CAMPUS_ZONES.map((z, i) => (
              <button
                key={z.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => goToZone(i)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  i === active ? 'bg-[#0A0A0A] text-white' : 'text-[#44403C] hover:bg-black/5'
                }`}
              >
                <span className="font-mono">{z.number}</span>
                <span className="hidden 2xl:inline"> · {t(z.title)}</span>
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
