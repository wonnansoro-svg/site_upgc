import React, { Suspense, lazy, useEffect, useState } from 'react';
import { SceneBoundary, loadGlobe } from '../three/preload';
import { useLocale } from '../../i18n/LocaleProvider';
import { INTERNATIONAL_COPY, PARTNERS } from '../../content/partners';
import { SITE, UI } from '../../content/site';
import { useLiteMode, useNearViewport } from '../../hooks/useLiteMode';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';
import { SplitFlap } from '../ui/SplitFlap';
import { Counter } from '../ui/Counter';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';
import { StudentCard } from '../ui/StudentCard';

const Globe = lazy(loadGlobe);

export interface GlobePartnersProps {
  onSeeProgram: () => void;
}

export const GlobePartners: React.FC<GlobePartnersProps> = ({ onSeeProgram }) => {
  const { t } = useLocale();
  const lite = useLiteMode();
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const [nearRef, near] = useNearViewport<HTMLElement>('150% 0px');
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  // Dès que le visiteur explore lui-même (globe tourné, université cliquée), on arrête le défilement automatique
  const [userControl, setUserControl] = useState(false);
  const partner = PARTNERS[idx];
  const cityLength = Math.max(...PARTNERS.map((p) => p.city.length));

  useEffect(() => {
    if (paused || userControl || reduced) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % PARTNERS.length), 3800);
    return () => window.clearInterval(id);
  }, [paused, userControl, reduced]);

  const selectPartner = (id: string) => {
    const i = PARTNERS.findIndex((p) => p.id === id);
    if (i >= 0) setIdx(i);
    setUserControl(true);
  };

  return (
    <section
      id="international"
      ref={nearRef}
      data-theme="dark"
      className="relative bg-[#0A0A0A] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative max-w-[90rem] mx-auto px-4 sm:px-6 pt-32 pb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FFD42A]">{t(INTERNATIONAL_COPY.eyebrow)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="font-grotesk font-light text-4xl sm:text-6xl tracking-tight">{t(INTERNATIONAL_COPY.lead)}</span>
          <span className="text-[#F77F00] text-3xl" aria-hidden="true">—✦—</span>
          <SplitFlap text={partner.city} length={cityLength} cellClassName="w-7 h-10 sm:w-10 sm:h-14 text-xl sm:text-3xl" />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Chiffres clés */}
          <div className="lg:col-span-3 order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-6">
            {INTERNATIONAL_COPY.stats.map((s) => (
              <div key={s.label.fr}>
                <Counter value={s.value} className="font-condensed text-5xl sm:text-7xl leading-none" />
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  {t(s.label)} <DraftBadge show={s.draft} tone="dark" />
                </p>
              </div>
            ))}
          </div>

          {/* Globe */}
          <div className="lg:col-span-5 order-1 lg:order-2 aspect-square max-h-[600px] w-full mx-auto">
            {near && !lite ? (
              <SceneBoundary fallback={<div className="w-full h-full rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_30%,#1b1b1b,#050505_70%)]" aria-hidden="true" />}>
              <Suspense fallback={<div className="w-full h-full rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,#123247,#050505_70%)] animate-pulse" aria-hidden="true" />}>
                <Globe
                  origin={{ ...SITE.coords, label: `${SITE.acronym} · ${SITE.city}` }}
                  points={PARTNERS.map((p) => ({ id: p.id, lat: p.coords.lat, lng: p.coords.lng, label: p.city, sublabel: p.name }))}
                  activeId={partner.id}
                  onSelect={selectPartner}
                  onInteract={() => setUserControl(true)}
                  density={mobile ? 7000 : 16000}
                  dragHint={t({ fr: 'Faites tourner le globe', en: 'Drag to spin the globe' })}
                />
              </Suspense>
              </SceneBoundary>
            ) : (
              <div className="w-full h-full rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_30%,#1b1b1b,#050505_70%)]" aria-hidden="true" />
            )}
          </div>

          {/* Carte d'embarquement / carte de mobilité */}
          <div className="lg:col-span-4 order-3">
            <StudentCard
              className="bg-white text-[#0A0A0A] [--notch:#0A0A0A]"
              barcodeSeed={partner.id}
              barcodeColor="#0A0A0A"
              footer={
                <PillButton variant="accent" size="sm" arrow onClick={onSeeProgram}>
                  {t(UI.seeProgram)}
                </PillButton>
              }
            >
              <div className="p-6">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78716C]">
                  <span>{t(INTERNATIONAL_COPY.passLabel)}</span>
                  <span className="font-mono">{String(idx + 1).padStart(2, '0')} / {String(PARTNERS.length).padStart(2, '0')}</span>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-condensed text-4xl leading-none">{SITE.acronym}</p>
                    <p className="text-[11px] text-[#78716C] mt-1">{SITE.city}</p>
                  </div>
                  <span className="flex-1 border-t-2 border-dashed border-[#F77F00] relative" aria-hidden="true">
                    <span className="absolute left-1/2 -translate-x-1/2 -top-3 text-[#F77F00]">✈</span>
                  </span>
                  <div className="text-right">
                    <p className="font-condensed text-4xl leading-none uppercase">{partner.city.slice(0, 3)}</p>
                    <p className="text-[11px] text-[#78716C] mt-1">{t(partner.country)}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm font-semibold">
                  {partner.name} <DraftBadge show={partner.draft} />
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#78716C] uppercase tracking-[0.15em] text-[10px]">{t(INTERNATIONAL_COPY.programLabel)}</dt>
                    <dd className="font-medium mt-0.5">{t(partner.program)}</dd>
                  </div>
                  <div>
                    <dt className="text-[#78716C] uppercase tracking-[0.15em] text-[10px]">{t(INTERNATIONAL_COPY.durationLabel)}</dt>
                    <dd className="font-medium mt-0.5">{t(partner.duration)}</dd>
                  </div>
                </dl>
              </div>
            </StudentCard>
            <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={t(INTERNATIONAL_COPY.eyebrow)}>
              {PARTNERS.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  onClick={() => selectPartner(p.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${i === idx ? 'bg-[#F77F00] text-[#12100E]' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                >
                  {p.city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mot géant en contour, à moitié coupé */}
      <p
        aria-hidden="true"
        className="font-condensed uppercase text-center leading-[0.8] text-[28vw] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)] -mb-[0.42em] select-none"
      >
        {t(INTERNATIONAL_COPY.bigWord)}
      </p>
    </section>
  );
};
