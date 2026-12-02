import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZÀÂÉÈÊÎÔÛÇ0123456789-·/.';

export interface SplitFlapProps {
  text: string;
  /** Nombre de cases (le texte est complété par des espaces). */
  length?: number;
  className?: string;
  cellClassName?: string;
  /** Délai entre deux cases (ms) pour l'effet cascade. */
  stagger?: number;
}

/** Afficheur à palettes façon tableau d'aéroport : chaque case défile jusqu'à la bonne lettre. */
export const SplitFlap: React.FC<SplitFlapProps> = ({
  text,
  length,
  className = '',
  cellClassName = '',
  stagger = 35,
}) => {
  const reduced = useReducedMotion();
  const target = text.toUpperCase().padEnd(length ?? text.length, ' ').slice(0, length ?? text.length);
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);

  useEffect(() => {
    if (reduced) {
      shownRef.current = target;
      setShown(target);
      return;
    }
    const timers: number[] = [];
    const current = shownRef.current.padEnd(target.length, ' ').slice(0, target.length).split('');
    target.split('').forEach((goal, i) => {
      let from = CHARS.indexOf(current[i]);
      if (from < 0) from = 0;
      const to = CHARS.indexOf(goal);
      if (to < 0) {
        current[i] = goal;
        return;
      }
      const steps = (to - from + CHARS.length) % CHARS.length || (current[i] === goal ? 0 : CHARS.length);
      const max = Math.min(steps, 14); // limite la durée : saute directement aux dernières lettres
      for (let s = 1; s <= max; s++) {
        timers.push(
          window.setTimeout(() => {
            const idx = s === max ? to : (to - (max - s) + CHARS.length) % CHARS.length;
            current[i] = CHARS[idx];
            shownRef.current = current.join('');
            setShown(shownRef.current);
          }, i * stagger + s * 45)
        );
      }
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [target, reduced, stagger]);

  return (
    <span className={`inline-flex gap-[3px] ${className}`} aria-label={text}>
      {shown.split('').map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`relative inline-flex items-center justify-center rounded-[4px] bg-[#141414] text-white font-mono font-semibold overflow-hidden ${cellClassName}`}
        >
          <span className="absolute inset-x-0 top-1/2 h-px bg-black/70" />
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  );
};
