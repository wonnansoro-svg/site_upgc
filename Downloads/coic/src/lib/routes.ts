import { Locale } from '../types/cms';

export type PageKey =
  | 'home'
  | 'group'
  | 'valueChain'
  | 'textile'
  | 'rse'
  | 'pro'
  | 'news'
  | 'contact'
  | 'cms';

const ROUTE_SEGMENTS: Record<PageKey, { fr: string; en: string }> = {
  home: { fr: '', en: '' },
  group: { fr: 'groupe', en: 'group' },
  valueChain: { fr: 'chaine-de-valeur', en: 'value-chain' },
  textile: { fr: 'pole-textile', en: 'textile-pole' },
  rse: { fr: 'impact-rse', en: 'esg-impact' },
  pro: { fr: 'espace-pro', en: 'pro-portal' },
  news: { fr: 'actualites', en: 'news' },
  contact: { fr: 'contact', en: 'contact' },
  cms: { fr: 'cms', en: 'cms' },
};

export interface ParsedRoute {
  locale: Locale;
  page: PageKey;
  slug?: string;
}

export function getRoutePath(page: PageKey, locale: Locale, slug?: string): string {
  const seg = ROUTE_SEGMENTS[page][locale];
  if (!seg) return `/${locale}/`;
  if (slug && page === 'news') {
    return `/${locale}/${seg}/${slug}`;
  }
  return `/${locale}/${seg}`;
}

export function parseRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  let locale: Locale = 'fr';
  let idx = 0;

  if (parts[0] === 'fr' || parts[0] === 'en') {
    locale = parts[0];
    idx = 1;
  }

  const segment = parts[idx] ?? '';
  const slug = parts[idx + 1];

  if (!segment) {
    return { locale, page: 'home' };
  }

  for (const [key, pair] of Object.entries(ROUTE_SEGMENTS) as [PageKey, { fr: string; en: string }][]) {
    if (segment === pair.fr || segment === pair.en) {
      return { locale, page: key, slug };
    }
  }

  return { locale, page: 'home' };
}

export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  const parsed = parseRoute(currentPath);
  return getRoutePath(parsed.page, targetLocale, parsed.slug);
}
