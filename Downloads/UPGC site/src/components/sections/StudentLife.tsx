import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../../i18n/LocaleProvider';
import { DAY_MOMENTS, STUDENT_LIFE_COPY, TESTIMONIALS } from '../../content/studentLife';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';
import { LineReveal } from '../ui/LineReveal';
import { DraftBadge } from '../ui/DraftBadge';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const StudentLife: React.FC = () => {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const pinned = !reduced && !mobile;
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = DAY_MOMENTS.length;

  // Galerie horizontale : le scroll vertical fait défiler les photos (pin + translateX)
  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!pinned || !section || !track) return;
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(total - 1, Math.floor(self.progress * total))),
        },
      });
    },
    { scope: sectionRef, dependencies: [pinned] }
  );

  return (
    <section id="vie-etudiante" data-theme="light" className="bg-[#F7F5F2] text-[#0A0A0A]">
      <div ref={sectionRef} className={pinned ? 'h-screen overflow-hidden flex flex-col justify-center' : 'py-24'}>
        <div className="max-w-[90rem] w-full mx-auto px-4 sm:px-6 flex items-end justify-between gap-6">
          <LineReveal text={t(STUDENT_LIFE_COPY.title)} className="font-grotesk font-light tracking-tight text-[clamp(2.5rem,6vw,6rem)] leading-none" />
          <p className="font-condensed text-5xl tabular-nums shrink-0" aria-hidden="true">
            {String(active + 1).padStart(2, '0')}
            <span className="text-[#A8A29E]">/{String(total).padStart(2, '0')}</span>
          </p>
        </div>

        <div
          ref={trackRef}
          className={`mt-10 flex gap-5 px-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-90rem)/2+1.5rem))] ${
            pinned ? 'w-max will-change-transform' : 'overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none]'
          }`}
        >
          {DAY_MOMENTS.map((m, i) => (
            <figure key={m.id} className={`relative shrink-0 snap-start ${i % 2 ? 'lg:mt-16' : ''}`}>
              <div className="relative w-[78vw] sm:w-[46vw] lg:w-[30vw] aspect-[4/5] rounded-[24px] overflow-hidden bg-[#E9E9E9]">
                <img src={m.image} alt={t(m.title)} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: m.focus }} />
                <span className="absolute left-4 top-4 rounded-full bg-white text-[#0A0A0A] px-3 py-1 font-condensed text-xl">{m.time}</span>
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold">{t(m.title)}</span>
                  <span className="block text-xs text-[#78716C]">{t(m.caption)}</span>
                </span>
                <span className="font-mono text-xs text-[#A8A29E]">{String(i + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Témoignages : défilement automatique, pause au survol */}
      <div className="py-24 border-t border-[#E9E9E9]">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 flex items-center gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(STUDENT_LIFE_COPY.testimonials)}</p>
          <DraftBadge show={TESTIMONIALS.some((x) => x.draft)} />
        </div>
        <div className="mt-8 overflow-hidden group">
          <div className={`flex w-max gap-5 px-4 ${reduced ? 'flex-wrap w-auto' : 'animate-[marquee_45s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]'}`}>
            {(reduced ? TESTIMONIALS : [...TESTIMONIALS, ...TESTIMONIALS]).map((x, i) => (
              <blockquote key={`${x.id}-${i}`} aria-hidden={i >= TESTIMONIALS.length} className="w-[320px] sm:w-[420px] shrink-0 bg-white rounded-3xl p-7 border border-[#E9E9E9]">
                <p className="font-grotesk font-light text-xl leading-snug">« {t(x.quote)} »</p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#F77F00]/15 text-[#B35300] flex items-center justify-center font-condensed" aria-hidden="true">
                    {x.name.replace(/[[\]]/g, '').slice(0, 1)}
                  </span>
                  <span className="text-xs">
                    <span className="block font-semibold text-sm">{x.name}</span>
                    {t(x.program)} · {x.promotion}
                    <span className="block text-[#00703C] font-semibold">{t(x.role)}</span>
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
