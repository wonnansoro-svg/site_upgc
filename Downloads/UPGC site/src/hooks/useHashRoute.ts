import { useCallback, useEffect, useState } from 'react';
import type { SiteRoute } from '../types';

function parse(hash: string): SiteRoute {
  const path = hash.replace(/^#\/?/, '');
  const [first, second] = path.split('/');
  if (first === 'formations' && second) return { name: 'program', slug: decodeURIComponent(second) };
  if (first === 'actualites' && second) return { name: 'news', slug: decodeURIComponent(second) };
  if (first === 'candidater') return { name: 'apply' };
  return { name: 'home' };
}

export function routeToHash(route: SiteRoute): string {
  switch (route.name) {
    case 'program':
      return `#/formations/${route.slug}`;
    case 'news':
      return `#/actualites/${route.slug}`;
    case 'apply':
      return '#/candidater';
    default:
      return '#/';
  }
}

/** Petit routeur par hash (#/formations/slug, #/actualites/slug, #/candidater) : aucune config serveur requise. */
export function useHashRoute(): [SiteRoute, (route: SiteRoute) => void] {
  const [route, setRoute] = useState<SiteRoute>(() => parse(window.location.hash));

  useEffect(() => {
    const onHash = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: SiteRoute) => {
    const hash = routeToHash(next);
    if (window.location.hash !== hash) window.location.hash = hash;
    else setRoute(next);
  }, []);

  return [route, navigate];
}
