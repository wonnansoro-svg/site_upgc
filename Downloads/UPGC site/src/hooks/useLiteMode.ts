import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: 'change', cb: () => void) => void;
  removeEventListener?: (type: 'change', cb: () => void) => void;
}

interface NavigatorWithHints extends Navigator {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
}

function detectSlowDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as NavigatorWithHints;
  const conn = nav.connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && ['slow-2g', '2g', '3g'].includes(conn.effectiveType)) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) return true;
  return false;
}

/**
 * Mode allégé : connexion lente, économiseur de données, appareil peu puissant
 * ou animations réduites → pas de 3D ni de séquences lourdes.
 * `?lite=1` dans l'URL force le mode (pratique pour tester).
 */
export function useLiteMode(): boolean {
  const reduced = useReducedMotion();
  const [slow, setSlow] = useState(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('lite')) {
      return true;
    }
    return detectSlowDevice();
  });

  useEffect(() => {
    const conn = (navigator as NavigatorWithHints).connection;
    const onChange = () => setSlow(detectSlowDevice());
    conn?.addEventListener?.('change', onChange);
    return () => conn?.removeEventListener?.('change', onChange);
  }, []);

  return slow || reduced;
}

/** Devient true (une seule fois) quand l'élément approche de l'écran : sert à charger la 3D à la demande. */
export function useNearViewport<T extends Element>(rootMargin = '400px'): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, rootMargin]);
  return [ref, near];
}
