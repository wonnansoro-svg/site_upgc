import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../../i18n/LocaleProvider';
import { DAY_MOMENTS, STUDENT_LIFE_COPY, TESTIMONIALS } from '../../content/studentLife';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';
import type { DayMoment } from '../../types';
import { LineReveal } from '../ui/LineReveal';
import { DraftBadge } from '../ui/DraftBadge';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, '0');

interface MomentCardProps {
  moment: DayMoment;
  index: number;
  total: number;
  active: boolean;
  night: boolean;
  className?: string;
}

const MomentCard: React.FC<MomentCardProps> = ({ moment: m, index, total, active, night, className = '' }) => {
  const { t } = useLocale();
  return (
    <figure data-moment className={`group relative shrink-0 snap-start will-change-transform ${className}`}>
      <div
        className="relative aspect-[3/4] rounded-[22px] overflow-hidden bg-[#E9E9E9] transition-shadow duration-500"
        style={{ boxShadow: active ? `0 0 0 3px ${m.accent}, 0 24px 50px -24px rgba(0,0,0,0.55)` : '0 18px 40px -28px rgba(0,0,0,0.5)' }}
      >
        {/* Image plus large que la carte : elle glisse en parallaxe pendant le défilement */}
        <img
          data-parallax
          src={m.image}
          alt={t(m.title)}
          loading="lazy"
          className="absolute inset-y-0 -left-[15%] w-[130%] h-full max-w-none object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: m.focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
        <span
          className="absolute left-3 top-3 rounded-full px-3 py-1 font-condensed text-lg leading-none"
          style={{ backgroundColor: m.accent, color: m.onAccent }}
        >
          {m.time}
        </span>
        <span className="absolute right-3 top-3 font-mono text-[10px] text-white/90 bg-black/30 backdrop-blur rounded-full px-2 py-1">
          {pad(index + 1)}/{pad(total)}
        </span>
        <p className="absolute left-3 right-3 bottom-3 text-white font-semibold text-sm leading-tight">{t(m.title)}</p>
      </div>
      <span className="mt-3 block h-[3px] rounded-full origin-left transition-transform duration-500" style={{ backgroundColor: m.accent, transform: `scaleX(${active ? 1 : 0.25})` }} aria-hidden="true" />
      <figcaption className={`mt-2 text-xs leading-snug transition-colors duration-500 ${night ? 'text-white/70' : 'text-[#57534E]'}`}>
        {t(m.caption)}
      </figcaption>
    </figure>
  );
};

export const StudentLife: React.FC = () => {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const pinned = !reduced && !mobile;
  const spaceRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [scrollLen, setScrollLen] = useState(0);
  const total = DAY_MOMENTS.length;
  const current = DAY_MOMENTS[active];
  const night = pinned && Boolean(current.night);

  // Longueur de défilement de la galerie : au moins 1,6 écran pour laisser le temps au « ciel » de changer
  useEffect(() => {
    const track = trackRef.current;
    if (!pinned || !track) return;
    const measure = () => setScrollLen(Math.round(Math.max(track.scrollWidth - window.innerWidth, window.innerHeight * 1.6)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pinned]);

  /* Épinglage en CSS natif (position: sticky), comme les autres sections : l'ancien épinglage
     GSAP sortait l'élément du flux au début et à la fin, ce qui faisait « sauter » la page. */
  useGSAP(
    () => {
      const space = spaceRef.current;
      const pinEl = pinRef.current;
      const track = trackRef.current;
      if (!pinned || !space || !pinEl || !track || scrollLen === 0) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const range = { trigger: space, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true };

      // 1. Défilement horizontal
      const hTween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          ...range,
          scrub: 0.6,
          onUpdate: (self) => setActive(Math.min(total - 1, Math.round(self.progress * (total - 1)))),
        },
      });

      // 2. Le ciel change de l'aube à la nuit, le soleil avance sur la frise
      const sky = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { ...range, scrub: true },
      });
      sky.set(pinEl, { backgroundColor: DAY_MOMENTS[0].sky });
      DAY_MOMENTS.slice(1).forEach((m) =>
        // La tombée de la nuit est rapide (évite une teinte intermédiaire terne)
        sky.to(pinEl, { backgroundColor: m.sky, duration: 1, ease: m.night ? 'expo.in' : 'none' })
      );
      sky.fromTo('[data-day-fill]', { scaleX: 0 }, { scaleX: 1, duration: total - 1 }, 0);
      sky.fromTo('[data-sun]', { xPercent: 0 }, { xPercent: 100, duration: total - 1 }, 0);
      sky.to({}, { duration: 0.6 }); // la nuit reste affichée un instant avant la suite

      // 3. Chaque carte monte et se redresse en entrant ; sa photo glisse en parallaxe
      gsap.utils.toArray<HTMLElement>('[data-moment]').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 90, rotate: i % 2 ? 6 : -6, scale: 0.86, opacity: 0.35 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { containerAnimation: hTween, trigger: card, start: 'left 105%', end: 'left 65%', scrub: true },
          }
        );
        const img = card.querySelector('[data-parallax]');
        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: { containerAnimation: hTween, trigger: card, start: 'left right', end: 'right left', scrub: true },
            }
          );
        }
      });
    },
    { scope: pinRef, dependencies: [pinned, total, scrollLen] }
  );

  const titleColor = night ? 'text-white' : 'text-[#0A0A0A]';

  return (
    <section id="vie-etudiante" data-theme={night ? 'dark' : 'light'} className="bg-[#F7F5F2] text-[#0A0A0A]">
      {/* Espace de défilement : la galerie reste collée en haut de l'écran pendant qu'on le parcourt */}
      <div ref={spaceRef} className="relative" style={pinned ? { height: `calc(100vh + ${scrollLen}px)` } : undefined}>
      <div
        ref={pinRef}
        className={pinned ? 'sticky top-0 h-screen overflow-hidden flex flex-col justify-center pt-20' : 'py-24'}
        style={pinned ? { backgroundColor: DAY_MOMENTS[0].sky } : undefined}
      >
        {/* Heure géante en filigrane */}
        {pinned && (
          <p
            key={current.id}
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[2vw] bottom-[6vh] font-condensed leading-none text-[clamp(8rem,22vw,24rem)] text-transparent animate-[fadeUp_.6s_ease-out]"
            style={{ WebkitTextStroke: `2px ${night ? 'rgba(255,255,255,0.25)' : 'rgba(10,10,10,0.12)'}` }}
          >
            {current.time}
          </p>
        )}

        <div className="relative max-w-[90rem] w-full mx-auto px-4 sm:px-6 flex items-end justify-between gap-6">
          <div>
            <LineReveal
              text={t(STUDENT_LIFE_COPY.title)}
              className={`font-grotesk font-light tracking-tight text-[clamp(2.25rem,5vw,4.75rem)] leading-none transition-colors duration-500 ${titleColor}`}
            />
            {pinned && (
              <p key={`cap-${current.id}`} className={`mt-3 text-sm animate-[fadeUp_.5s_ease-out] ${night ? 'text-white/80' : 'text-[#44403C]'}`}>
                <span className="font-semibold" style={{ color: night ? current.accent : undefined }}>
                  {current.time} · {t(current.title)}
                </span>{' '}
                — {t(current.caption)}
              </p>
            )}
          </div>
          <p className={`${pinned ? '' : 'hidden'} font-condensed text-4xl sm:text-5xl tabular-nums shrink-0 transition-colors duration-500 ${titleColor}`} aria-hidden="true">
            {pad(active + 1)}
            <span className={night ? 'text-white/40' : 'text-[#A8A29E]'}>/{pad(total)}</span>
          </p>
        </div>

        <div
          ref={trackRef}
          className={`relative mt-8 flex items-start gap-4 sm:gap-5 px-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-90rem)/2+1.5rem))] ${
            pinned ? 'w-max will-change-transform lg:pr-[24vw] pr-[24vw]' : 'overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-4 [scrollbar-width:none]'
          }`}
        >
          {DAY_MOMENTS.map((m, i) => (
            <MomentCard
              key={m.id}
              moment={m}
              index={i}
              total={total}
              active={pinned ? i === active : false}
              night={night}
              className={`w-[58vw] max-w-[240px] sm:w-[220px] lg:w-[clamp(200px,15vw,250px)] lg:max-w-none ${pinned && i % 2 ? 'lg:mt-14' : ''}`}
            />
          ))}
        </div>

        {/* Frise de la journée avec le soleil qui avance */}
        {pinned && (
          <div className="relative max-w-[90rem] w-full mx-auto px-4 sm:px-6 mt-8">
            <div className={`relative h-px ${night ? 'bg-white/20' : 'bg-black/15'}`}>
              <div data-day-fill className="absolute inset-0 origin-left bg-gradient-to-r from-[#F77F00] via-[#FFD42A] to-[#009E60]" />
              {/* le soleil : son conteneur (pleine largeur) glisse de 0 à 100 % par transformation, sans recalcul de mise en page */}
              <span data-sun className="absolute inset-0 pointer-events-none will-change-transform" aria-hidden="true">
                <span
                  className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full shadow-[0_0_24px_6px_rgba(255,212,42,0.55)] transition-colors duration-500"
                  style={{ backgroundColor: night ? "#F7F5F2" : "#FFD42A" }}
                />
              </span>
            </div>
            <div className="relative mt-3 h-4">
              {DAY_MOMENTS.map((m, i) => (
                <span
                  key={m.id}
                  className={`absolute -translate-x-1/2 font-mono text-[10px] transition-colors duration-300 ${
                    i === active ? (night ? 'text-white font-semibold' : 'text-[#0A0A0A] font-semibold') : night ? 'text-white/40' : 'text-[#A8A29E]'
                  }`}
                  style={{ left: `${(i / (total - 1)) * 100}%` }}
                >
                  {m.time.replace(' h ', 'h')}
                </span>
              ))}
            </div>
          </div>
        )}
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
