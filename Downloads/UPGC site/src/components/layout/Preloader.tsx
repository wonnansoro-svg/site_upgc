import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useLocale } from '../../i18n/LocaleProvider';
import { PRELOADER, SITE } from '../../content/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SEEN_KEY = 'upgc-preloader-seen';

export interface PreloaderProps {
  onDone: () => void;
}

/** Compteur 0 → 100 % puis ouverture du rideau. Affiché une fois par session. */
export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(() => sessionStorage.getItem(SEEN_KEY) !== '1');

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }
    const root = rootRef.current;
    const count = countRef.current;
    if (!root || !count) return;
    document.documentElement.style.overflow = 'hidden';

    const finish = () => {
      sessionStorage.setItem(SEEN_KEY, '1');
      document.documentElement.style.overflow = '';
      setVisible(false);
      onDone();
    };

    if (reduced) {
      const id = window.setTimeout(finish, 300);
      return () => window.clearTimeout(id);
    }

    const obj = { p: 0 };
    const tl = gsap.timeline();
    tl.to(obj, {
      p: 100,
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => {
        count.textContent = String(Math.round(obj.p));
      },
    })
      // attend aussi les polices pour éviter un saut de mise en page
      .add(() => {
        tl.pause();
        void document.fonts.ready.then(() => tl.resume());
      })
      .to(root.querySelectorAll('[data-fade]'), { opacity: 0, y: -20, duration: 0.4, stagger: 0.05 })
      .to(root.querySelector('[data-curtain-top]'), { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '<0.1')
      .to(root.querySelector('[data-curtain-bottom]'), { yPercent: 100, duration: 1, ease: 'power4.inOut' }, '<')
      .add(finish);

    return () => {
      tl.kill();
      document.documentElement.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] pointer-events-auto" role="status" aria-label="Chargement">
      <div data-curtain-top className="absolute inset-x-0 top-0 h-1/2 bg-[#0A0A0A]" />
      <div data-curtain-bottom className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0A0A0A]" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 text-white">
        <div data-fade className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-stone-400">
          <span className="flex items-center gap-3">
            <img src={SITE.logo} alt="" className="w-9 h-9 rounded-full bg-white p-0.5" />
            {SITE.name}
          </span>
          <span className="hidden sm:inline">{t(PRELOADER.caption)}</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p data-fade className="font-condensed leading-[0.8] text-[clamp(6rem,24vw,22rem)]">
            <span ref={countRef}>0</span>
            <span className="text-[#F77F00]">%</span>
          </p>
          <p data-fade className="font-grotesk font-light text-xl sm:text-3xl text-stone-300 pb-4 tabular-nums">
            {PRELOADER.years}
          </p>
        </div>
        <div data-fade className="flex h-1 rounded-full overflow-hidden" aria-hidden="true">
          <span className="flex-1 bg-[#F77F00]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#009E60]" />
        </div>
      </div>
    </div>
  );
};
