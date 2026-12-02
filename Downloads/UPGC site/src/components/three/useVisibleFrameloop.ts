import { useEffect, useRef, useState } from 'react';

/**
 * Met une scène 3D en pause quand elle sort de l'écran.
 * Sans cela, les 3 scènes (campus, bâtiment, globe) se redessinent en permanence,
 * se disputent la carte graphique avec le reste de la page et peuvent faire clignoter le site.
 */
export function useVisibleFrameloop<T extends Element>(): [React.RefObject<T | null>, 'always' | 'never'] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setVisible(entries.some((e) => e.isIntersecting)), {
      rootMargin: '100px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible ? 'always' : 'never'];
}
