import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { X } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleProvider';
import { MANIFESTO, SITE, UI } from '../../content/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DraftBadge } from '../ui/DraftBadge';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const Manifesto: React.FC = () => {
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [showMessage, setShowMessage] = useState(false);

  useGSAP(
    () => {
      if (reduced || !textRef.current) return;
      const split = SplitText.create(textRef.current, { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: textRef.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );
      return () => split.revert();
    },
    { scope: sectionRef, dependencies: [locale, reduced] }
  );

  const initials = SITE.presidentName
    .replace(/Professeure?|Pr\.?/g, '')
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 3);

  return (
    <section ref={sectionRef} data-theme="light" className="bg-[#F7F5F2] text-[#0A0A0A]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-28 sm:py-40">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(MANIFESTO.eyebrow)}</p>
        <p ref={textRef} key={locale} className="mt-8 font-grotesk font-light tracking-tight leading-[1.08] text-[clamp(2rem,4.6vw,5rem)]">
          {t(MANIFESTO.text)}
        </p>

        <div className="mt-16 flex items-center gap-4">
          <span className="w-14 h-14 rounded-full bg-[#00703C] text-white flex items-center justify-center font-condensed text-lg" aria-hidden="true">
            {initials}
          </span>
          <div>
            <p className="text-sm font-semibold">{SITE.presidentName}</p>
            <p className="text-xs text-[#78716C]">{t(SITE.presidentRole)}</p>
            <button
              type="button"
              onClick={() => setShowMessage(true)}
              className="mt-1 text-xs font-semibold text-[#B35300] underline underline-offset-4 hover:text-[#00703C]"
            >
              {t(MANIFESTO.presidentLink)}
            </button>
          </div>
        </div>
      </div>

      {showMessage && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setShowMessage(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setShowMessage(false)} aria-label={t(UI.close)} className="absolute right-4 top-4 w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
            <DraftBadge />
            <h3 className="font-grotesk font-light text-3xl mt-3">{t(MANIFESTO.presidentLink)}</h3>
            <p className="text-sm text-[#57534E] mt-4 leading-relaxed">{t(MANIFESTO.presidentMessage)}</p>
          </div>
        </div>
      )}
    </section>
  );
};
