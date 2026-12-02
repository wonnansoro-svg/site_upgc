import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../../i18n/LocaleProvider';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
  /** Si fourni (0 → 1), le compteur suit cette progression au lieu de s'animer seul. */
  progress?: number;
}

/** Compteur animé 0 → valeur, formaté selon la langue. */
export const Counter: React.FC<CounterProps> = ({ value, suffix = '', className = '', progress }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const { locale } = useLocale();
  const reduced = useReducedMotion();
  const fmt = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US');

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || progress !== undefined) return;
      // Ce <span> n'a pas d'enfants React : GSAP peut réécrire son texte sans conflit.
      if (reduced) {
        el.textContent = fmt.format(value) + suffix;
        return;
      }
      el.textContent = fmt.format(0) + suffix;
      const obj = { n: 0 };
      gsap.to(obj, {
        n: value,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => {
          el.textContent = fmt.format(Math.round(obj.n)) + suffix;
        },
      });
    },
    { dependencies: [value, locale, reduced, progress === undefined, suffix] }
  );

  if (progress !== undefined) {
    const shown = Math.round(value * Math.min(1, Math.max(0, progress)));
    return (
      <span className={`tabular-nums ${className}`}>
        {fmt.format(shown)}
        {suffix}
      </span>
    );
  }
  return <span ref={ref} className={`tabular-nums ${className}`} aria-label={fmt.format(value) + suffix} />;
};
