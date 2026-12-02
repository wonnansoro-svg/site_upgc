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

/**
 * Décidé UNE SEULE FOIS au chargement de la page : si le mode changeait pendant la visite
 * (le réseau fluctue souvent), des sections perdraient leurs animations en cours de route.
 * Seuls les cas vraiment contraints passent en mode allégé :
 * - économiseur de données activé ;
 * - connexion 2G (« 3g » ne suffit pas : Chrome l'annonce dès 270 ms de latence,
 *   ce qui est courant et n'empêche pas d'afficher la 3D) ;
 * - appareil avec 1 Go de mémoire ou moins ;
 * - `?lite=1` dans l'URL (pour tester).
 */
function detectLiteOnce(): boolean {
  if (typeof navigator === 'undefined') return false;
  if (new URLSearchParams(window.location.search).has('lite')) return true;
  const nav = navigator as NavigatorWithHints;
  const conn = nav.connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && ['slow-2g', '2g'].includes(conn.effectiveType)) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 1) return true;
  return false;
}

const LITE_AT_LOAD = detectLiteOnce();

/** Mode allégé (pas de 3D ni de séquences lourdes) : appareil/réseau très limité, ou animations réduites. */
export function useLiteMode(): boolean {
  const reduced = useReducedMotion();
  return LITE_AT_LOAD || reduced;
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
