import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleProvider';
import { HERO, HERO_SEQUENCE, HERO_SHOTS, SITE, UI } from '../../content/site';
import { useScrollSequence } from '../../hooks/useScrollSequence';
import { useLiteMode } from '../../hooks/useLiteMode';
import { Counter } from '../ui/Counter';
import { UPGC_ASSETS } from '../../data/upgcCatalog';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface HeroProps {
  ready: boolean; // préloader terminé
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const { t } = useLocale();
  const lite = useLiteMode();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [statsProgress, setStatsProgress] = useState(0);
  const lastStats = useRef(0);

  const sequence = useScrollSequence(canvasRef, {
    frameCount: HERO_SEQUENCE.frameCount,
    framePath: HERO_SEQUENCE.framePath,
    fallbackShots: HERO_SHOTS,
    lite,
  });

  // Entrée de l'écran d'ouverture
  useGSAP(
    () => {
      if (!ready || lite) return;
      gsap.from('[data-split]', { yPercent: 100, duration: 1.4, ease: 'power4.out', stagger: 0.08 });
      gsap.from('[data-intro]', { opacity: 0, y: 20, duration: 1, delay: 0.5, stagger: 0.08, ease: 'power3.out' });
    },
    { scope: sectionRef, dependencies: [ready, lite] }
  );

  // Plan-séquence piloté par le scroll
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || lite) return;

      const { start: sStart, end: sEnd } = HERO.statsWindow;
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          sequence.render(self.progress);
          // on ne redessine les compteurs que si leur valeur change réellement (évite un rendu React à chaque image)
          const local = Math.min(1, Math.max(0, (self.progress - sStart) / (sEnd - sStart)));
          const rounded = Math.round(local * 100) / 100;
          if (rounded !== lastStats.current) {
            lastStats.current = rounded;
            setStatsProgress(rounded);
          }
        },
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
      tl.set({}, {}, 1); // durée totale = 1 → les positions = progression du scroll

      // L'ouverture s'écarte de part et d'autre du bâtiment puis disparaît
      tl.to('[data-split-left]', { xPercent: -60, opacity: 0, duration: 0.14 }, 0.02);
      tl.to('[data-split-right]', { xPercent: 60, opacity: 0, duration: 0.14 }, 0.02);
      tl.to('[data-opening-meta]', { opacity: 0, y: -30, duration: 0.08 }, 0.02);

      // Titres superposés, chacun lié à un moment du plan
      HERO.captions.forEach((cap, i) => {
        const lines = gsap.utils.toArray<HTMLElement>(`[data-caption="${i}"] [data-line]`);
        const inDur = 0.035;
        tl.fromTo(lines, { yPercent: 115, filter: 'blur(10px)', opacity: 0 }, { yPercent: 0, filter: 'blur(0px)', opacity: 1, duration: inDur, stagger: 0.012, ease: 'power3.out' }, cap.start);
        tl.to(lines, { yPercent: -115, filter: 'blur(8px)', opacity: 0, duration: inDur, stagger: 0.01, ease: 'power3.in' }, cap.end - inDur);
      });

      // Bandeau de chiffres
      tl.fromTo('[data-stats]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.03 }, sStart);
      tl.to('[data-stats]', { opacity: 0, y: -20, duration: 0.03 }, sEnd);
      tl.to('[data-scroll-hint]', { opacity: 0, duration: 0.04 }, 0.01);
    },
    { scope: sectionRef, dependencies: [lite, sequence.render] }
  );

  const opening = (
    <>
      {/* Nom coupé en deux de part et d'autre du bâtiment */}
      <div className="absolute inset-0 flex items-center justify-between px-[3vw] pointer-events-none" aria-hidden="true">
        <span data-split-left className="block overflow-hidden">
          <span data-split className="block font-condensed text-white leading-[0.8] text-[clamp(7rem,27vw,30rem)]">
            {HERO.splitLeft}
          </span>
        </span>
        <span data-split-right className="block overflow-hidden">
          <span data-split className="block font-condensed text-white leading-[0.8] text-[clamp(7rem,27vw,30rem)]">
            {HERO.splitRight}
          </span>
        </span>
      </div>
      <div data-opening-meta className="pointer-events-none absolute inset-x-0 top-28 lg:top-36 text-center px-6">
        <p data-intro className="font-grotesk font-light text-white/80 text-lg sm:text-2xl">{t(HERO.greeting)}</p>
        <h1 data-intro className="mt-2 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-white">
          {SITE.name}
        </h1>
      </div>
      <div data-opening-meta className="pointer-events-none absolute left-0 right-0 bottom-0 px-4 sm:px-8 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
        <div data-intro>
          <p className="font-grotesk font-light text-2xl sm:text-4xl max-w-xl leading-tight">{t(HERO.tagline)}</p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-white/70">{t(HERO.founded)}</p>
        </div>
      </div>
    </>
  );

  // Mode allégé / animations réduites : image fixe, pas de séquence
  if (lite) {
    return (
      <section id="accueil" ref={sectionRef} data-theme="dark" className="relative h-[100svh] min-h-[560px] bg-black overflow-hidden">
        <img src={UPGC_ASSETS.heroCampus} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70" />
        {opening}
      </section>
    );
  }

  return (
    <section id="accueil" ref={sectionRef} data-theme="dark" className="relative h-[550vh] bg-black">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/65 pointer-events-none" />

        {opening}

        {/* Titres superposés */}
        {HERO.captions.map((cap, i) => {
          const pos =
            cap.align === 'left' ? 'items-start text-left' : cap.align === 'right' ? 'items-end text-right' : 'items-center text-center';
          const style =
            cap.style === 'impact'
              ? 'font-condensed uppercase text-[clamp(3.5rem,10vw,10rem)] leading-[0.86]'
              : 'font-grotesk font-light lowercase text-[clamp(2.25rem,5.5vw,5.5rem)] leading-[1.02] tracking-tight';
          return (
            <div key={i} data-caption={i} className={`absolute inset-0 flex flex-col justify-center px-[5vw] pointer-events-none ${pos}`}>
              <p className={`text-white ${style}`}>
                {t(cap.text).split('\n').map((line) => (
                  <span key={line} className="block overflow-hidden">
                    <span data-line className="block opacity-0">
                      {line}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          );
        })}

        {/* Chiffres clés */}
        <div data-stats className="absolute inset-x-0 bottom-0 px-4 sm:px-8 pb-10 opacity-0 pointer-events-none">
          <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 text-white">
            {HERO.stats.map((s) => (
              <div key={s.label.fr} className="border-t border-white/30 pt-3">
                <Counter value={s.value} progress={statsProgress} className="font-condensed text-4xl sm:text-6xl" />
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/70 mt-1">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-scroll-hint className="absolute right-4 sm:right-8 bottom-8 hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/80">
          {t(UI.scroll)}
          <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </div>

        {sequence.loaded < 1 && (
          <div className="absolute left-0 bottom-0 h-0.5 bg-[#F77F00] transition-[width] duration-300" style={{ width: `${sequence.loaded * 100}%` }} aria-hidden="true" />
        )}
      </div>
    </section>
  );
};
