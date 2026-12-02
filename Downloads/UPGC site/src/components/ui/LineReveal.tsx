import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface LineRevealProps {
  /** Le texte ; chaque \n crée une ligne révélée séparément. */
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  lineClassName?: string;
  /** Couleur appliquée à certaines lignes (index → classe). */
  lineClasses?: Record<number, string>;
  delay?: number;
}

/** Titre révélé ligne par ligne au scroll : masque + translation Y + léger flou. */
export const LineReveal: React.FC<LineRevealProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  lineClasses = {},
  delay = 0,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      gsap.from(ref.current.querySelectorAll('[data-line]'), {
        yPercent: 110,
        filter: 'blur(8px)',
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    },
    { scope: ref, dependencies: [text, reduced] }
  );

  return (
    <Tag ref={ref} className={className}>
      {text.split('\n').map((line, i) => (
        <span key={`${i}-${line}`} className="block overflow-hidden pb-[0.06em]">
          <span data-line className={`block will-change-transform ${lineClassName} ${lineClasses[i] ?? ''}`}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
};
