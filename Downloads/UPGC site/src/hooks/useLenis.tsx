import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Outil de diagnostic, en développement uniquement
if (import.meta.env.DEV) {
  (window as unknown as { __ST: typeof ScrollTrigger }).__ST = ScrollTrigger;
}

interface LenisContextValue {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisContextValue | null>(null);

export interface LenisProviderProps {
  children: React.ReactNode;
}

/** Défilement fluide Lenis, synchronisé avec GSAP ScrollTrigger. Désactivé si animations réduites. */
export const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.1, smoothWheel: true, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  /* Recalcule les positions de déclenchement de GSAP dès que la hauteur de la page change
     (filtres, changement de langue, polices, images, sections qui mesurent leur hauteur…).
     Sans cela, les animations situées plus bas se déclenchent au mauvais endroit, voire jamais,
     et les sections épinglées ne s'épinglent plus. */
  useEffect(() => {
    let timer = 0;
    let lastHeight = document.documentElement.scrollHeight;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        lastHeight = document.documentElement.scrollHeight;
      }, 150);
    };
    const ro = new ResizeObserver(() => {
      // ignore les variations infimes, et évite une boucle avec les espaces créés par les épinglages
      if (Math.abs(document.documentElement.scrollHeight - lastHeight) > 2) refresh();
    });
    ro.observe(document.body);
    void document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      ro.disconnect();
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  const scrollTo = useCallback<LenisContextValue['scrollTo']>((target, opts) => {
    const offset = opts?.offset ?? 0;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset, immediate: opts?.immediate });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target + offset, behavior: opts?.immediate ? 'auto' : 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el instanceof HTMLElement) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + offset,
        behavior: opts?.immediate ? 'auto' : 'smooth',
      });
    }
  }, []);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  return <LenisContext.Provider value={{ scrollTo, stop, start }}>{children}</LenisContext.Provider>;
};

export function useLenis(): LenisContextValue {
  const ctx = useContext(LenisContext);
  if (!ctx) throw new Error('useLenis doit être utilisé dans <LenisProvider>.');
  return ctx;
}
