import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowRight, Lock, Unlock } from 'lucide-react';
import { DIGITAL_SERVICES, DigitalServiceCard } from '../data/upgcCatalog';
import { PortalTab } from '../types/upgc';
import { useLocale } from '../i18n/LocaleProvider';
import { LineReveal } from './ui/LineReveal';


/* Palette UPGC : vert ivoirien, blanc cassé, orange du drapeau, bleu ciel du logo, jaune du logo */
const CARD_THEMES = [
  { bg: '#00703C', text: '#FFFFFF', muted: 'rgba(255,255,255,0.78)', index: 'rgba(255,255,255,0.22)', pillBg: '#FFFFFF', pillText: '#00703C', chip: 'rgba(255,255,255,0.14)' },
  { bg: '#F7F5F2', text: '#12100E', muted: '#57534E', index: 'rgba(0,112,60,0.16)', pillBg: '#00703C', pillText: '#FFFFFF', chip: 'rgba(0,112,60,0.10)' },
  { bg: '#F77F00', text: '#12100E', muted: 'rgba(18,16,14,0.78)', index: 'rgba(18,16,14,0.16)', pillBg: '#12100E', pillText: '#FFFFFF', chip: 'rgba(18,16,14,0.10)' },
  { bg: '#3AA8DC', text: '#0B1F16', muted: 'rgba(11,31,22,0.80)', index: 'rgba(255,255,255,0.32)', pillBg: '#0B1F16', pillText: '#FFFFFF', chip: 'rgba(11,31,22,0.10)' },
  { bg: '#FFD42A', text: '#12100E', muted: 'rgba(18,16,14,0.78)', index: 'rgba(0,112,60,0.18)', pillBg: '#00703C', pillText: '#FFFFFF', chip: 'rgba(18,16,14,0.08)' },
] as const;

/** Écran large et animations autorisées → galerie épinglée ; sinon défilement horizontal natif. */
function usePinnedLayout(): boolean {
  const shouldReduce = useReducedMotion();
  const [isWide, setIsWide] = useState(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 768px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isWide && !shouldReduce;
}

const ServiceCard: React.FC<{
  service: DigitalServiceCard;
  idx: number;
  total: number;
  onClick: () => void;
  onFocus?: () => void;
  className?: string;
}> = ({ service, idx, total, onClick, onFocus, className = '' }) => {
  const { t } = useLocale();
  const theme = CARD_THEMES[idx % CARD_THEMES.length];
  const number = String(idx + 1).padStart(2, '0');

  return (
    <button
      type="button"
      onClick={onClick}
      onFocus={onFocus}
      style={{ backgroundColor: theme.bg, color: theme.text }}
      className={`group relative shrink-0 text-left rounded-[28px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out motion-safe:hover:-translate-y-2.5 ${idx % 2 === 0 ? 'motion-safe:hover:-rotate-[0.6deg]' : 'motion-safe:hover:rotate-[0.6deg]'} focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFD42A] ${className}`}
    >
      {/* Numéro géant en filigrane */}
      <span
        aria-hidden="true"
        style={{ color: theme.index }}
        className="pointer-events-none absolute -right-3 -top-6 font-condensed text-[10rem] leading-none select-none transition-transform duration-500 group-hover:-translate-y-2"
      >
        {number}
      </span>

      <div className="relative flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
        <span className="tabular-nums">
          {number} <span style={{ color: theme.muted }}>/ {String(total).padStart(2, '0')}</span>
        </span>
        <span
          style={{ backgroundColor: theme.chip }}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 tracking-[0.12em]"
        >
          {service.requiresAuth ? (
            <Lock className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Unlock className="w-3 h-3" aria-hidden="true" />
          )}
          {service.requiresAuth ? t({ fr: 'Accès membre', en: 'Members' }) : t({ fr: 'Accès libre', en: 'Open access' })}
        </span>
      </div>

      <div className="relative">
        <p
          style={{ color: theme.muted }}
          className="text-xs font-semibold uppercase tracking-[0.2em]"
        >
          {service.subtitle}
        </p>
        <h3 className="font-condensed uppercase text-[clamp(2rem,min(4.2vw,6.5vh),4rem)] leading-[0.92] mt-3 text-balance">
          {service.name}
        </h3>
        <p style={{ color: theme.muted }} className="text-sm leading-relaxed mt-3 max-w-[28ch] line-clamp-3">
          {service.description}
        </p>
      </div>

      <span
        style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
        className="relative self-start inline-flex items-center gap-2 rounded-full pl-5 pr-2 py-2 text-sm font-semibold"
      >
        {t({ fr: 'Ouvrir le service', en: 'Open the service' })}
        <span
          style={{ backgroundColor: theme.pillText, color: theme.pillBg }}
          className="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45"
        >
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
};

const RailHeading: React.FC<{ activeIdx?: number }> = ({ activeIdx }) => {
  const { t } = useLocale();
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#FFD42A] font-semibold">
          {t({ fr: 'Environnement Numérique de Travail', en: 'Digital campus' })}
        </p>
        {/* Révélé par GSAP sur la position du titre (l'ancien déclencheur attendait que le texte
            masqué soit visible à 60 % : il ne se déclenchait jamais et le titre restait caché) */}
        <LineReveal
          text={t({ fr: 'Votre campus,\nen ligne.', en: 'Your campus,\nonline.' })}
          className="font-condensed uppercase text-[clamp(2.5rem,min(9vw,11vh),8.5rem)] leading-[0.92] mt-3 text-white"
          lineClasses={{ 1: 'text-[#F77F00]' }}
        />
      </div>
      <div className="max-w-sm space-y-4">
        <p className="text-sm text-stone-300 leading-relaxed">
          {t({
            fr: "Notes LMD, emplois du temps, bibliothèque numérique, communiqués et messagerie institutionnelle : tous les services de l'UPGC, au même endroit.",
            en: 'LMD grades, timetables, digital library, announcements and institutional email: every UPGC service in one place.',
          })}
        </p>
        {activeIdx !== undefined && (
          <p className="font-condensed text-5xl text-white tabular-nums leading-none" aria-hidden="true">
            {String(activeIdx + 1).padStart(2, '0')}
            <span className="text-stone-500"> / {String(DIGITAL_SERVICES.length).padStart(2, '0')}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export const ServicesHorizontalRail: React.FC<{
  onServiceClick: (serviceId: string, portalTab: PortalTab | null) => void;
}> = ({ onServiceClick }) => {
  const pinned = usePinnedLayout();
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const total = DIGITAL_SERVICES.length;

  // Mesure la longueur de défilement horizontal nécessaire
  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const d = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setDistance(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, [pinned]);

  // Défilement horizontal piloté par GSAP (même moteur que le reste du site)
  const progressRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!pinned || distance === 0) return;
      gsap.to(trackRef.current, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(total - 1, Math.max(0, Math.floor(self.progress * total)));
            setActiveIdx((prev) => (prev === idx ? prev : idx));
          },
        },
      });
      gsap.fromTo(progressRef.current, { scaleX: 0 }, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      });
    },
    { dependencies: [pinned, distance, total], revertOnUpdate: true }
  );

  // Navigation clavier : amène la carte focalisée dans le champ
  const focusCard = (idx: number) => {
    const section = sectionRef.current;
    if (!section || distance === 0) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (idx / (total - 1)) * distance, behavior: 'smooth' });
  };

  if (!pinned) {
    return (
      <section id="services" data-theme="dark" className="bg-[#0B1F16] text-white py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RailHeading />
        </div>
        <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-8 pb-4 [scrollbar-width:none]">
          {DIGITAL_SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              idx={idx}
              total={total}
              onClick={() => onServiceClick(service.id, service.portalTab)}
              className="snap-start w-[82vw] max-w-[340px] min-h-[440px]"
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      data-theme="dark"
      className="relative bg-[#0B1F16] text-white"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
        {/* Halo d'ambiance aux couleurs du drapeau */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(60% 50% at 10% 0%, rgba(247,127,0,0.18), transparent 70%), radial-gradient(50% 60% at 100% 100%, rgba(0,158,96,0.22), transparent 70%)',
          }}
        />

        <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 shrink-0">
          <RailHeading activeIdx={activeIdx} />
        </div>

        <div ref={viewportRef} className="relative flex-1 flex items-stretch py-5 min-h-0">
          <div
            ref={trackRef}
            className="flex h-full items-center gap-5 pl-[max(1rem,calc((100vw-80rem)/2+2rem))] pr-[8vw] will-change-transform"
          >
            {DIGITAL_SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                idx={idx}
                total={total}
                onClick={() => onServiceClick(service.id, service.portalTab)}
                onFocus={() => focusCard(idx)}
                className="w-[320px] lg:w-[360px] h-full max-h-[470px] min-h-[300px]"
              />
            ))}
          </div>
        </div>

        {/* Barre de progression */}
        <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex items-center gap-4">
          <div className="flex-1 h-[3px] bg-white/10 rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full origin-left bg-gradient-to-r from-[#F77F00] via-[#FFFFFF] to-[#009E60]"
            />
          </div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-stone-400 whitespace-nowrap">
            {t({ fr: 'Faites défiler', en: 'Scroll' })} →
          </span>
        </div>
      </div>
    </section>
  );
};
