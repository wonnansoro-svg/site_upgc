import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useMediaQuery, useReducedMotion } from '../../hooks/useReducedMotion';

const INTERACTIVE = 'a, button, [role="button"], [role="radio"], input, select, textarea, label, [data-cursor]';

/** Curseur discret : un point qui suit la souris et grossit au survol des éléments interactifs.
    Le curseur système reste visible (accessibilité). Désactivé sur écran tactile. */
export const Cursor: React.FC = () => {
  const fine = useMediaQuery('(pointer: fine)');
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || !fine || reduced) return;
    const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3.out' });
    let hovering = false;

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const over = e.target instanceof Element && e.target.closest(INTERACTIVE) !== null;
      if (over !== hovering) {
        hovering = over;
        gsap.to(dot, { scale: over ? 4.5 : 1, opacity: over ? 0.35 : 1, duration: 0.3, ease: 'power3.out' });
      }
    };
    const onLeave = () => gsap.to(dot, { opacity: 0, duration: 0.2 });
    const onEnter = () => gsap.to(dot, { opacity: hovering ? 0.35 : 1, duration: 0.2 });

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;
  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-[#F77F00]/80 ring-2 ring-white/60"
    />
  );
};
