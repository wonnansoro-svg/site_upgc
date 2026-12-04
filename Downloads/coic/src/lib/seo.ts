import { JobOffer, Locale, NewsArticle } from '../types/cms';
import { getRoutePath, PageKey } from './routes';

interface SeoConfig {
  title: string;
  description: string;
  locale: Locale;
  page: PageKey;
  article?: NewsArticle;
  jobs?: JobOffer[];
}

export function applyPageSeo({ title, description, locale, page, article, jobs }: SeoConfig): void {
  document.documentElement.lang = locale;
  document.title = title;

  const setMeta = (selector: string, content: string, attr: 'name' | 'property' = 'name') => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      const key = selector.match(/["']([^"']+)["']/)?.[1] ?? '';
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description, 'name');
  setMeta('meta[property="og:title"]', title, 'property');
  setMeta('meta[property="og:description"]', description, 'property');
  setMeta('meta[name="twitter:title"]', title, 'name');
  setMeta('meta[name="twitter:description"]', description, 'name');

  const origin = window.location.origin;
  const frUrl = `${origin}${getRoutePath(page, 'fr', article?.slug)}`;
  const enUrl = `${origin}${getRoutePath(page, 'en', article?.slug)}`;

  const setLink = (rel: string, hreflang: string | null, href: string) => {
    const query = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let el = document.querySelector<HTMLLinkElement>(query);
    if (!el) {
      el = document.createElement('link');
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      document.head.appendChild(el);
    }
    el.href = href;
  };

  setLink('alternate', 'fr', frUrl);
  setLink('alternate', 'en', enUrl);
  setLink('canonical', null, locale === 'fr' ? frUrl : enUrl);

  // Schema.org JSON-LD (Organization + optional NewsArticle / JobPosting)
  const existingLd = document.getElementById('coic-jsonld');
  if (existingLd) existingLd.remove();

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      name: 'COIC SA — Compagnie Ivoirienne de Coton',
      url: origin,
      description,
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: 'Zone Industrielle, BP 421',
          addressLocality: 'Korhogo',
          addressCountry: 'CI',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'Plateau, Avenue Franchet d’Esperey',
          addressLocality: 'Abidjan',
          addressCountry: 'CI',
        },
      ],
      contactPoint: [
        { '@type': 'ContactPoint', email: 'export@coic-sa.ci', contactType: 'sales' },
        { '@type': 'ContactPoint', email: 'achats@coic-sa.ci', contactType: 'procurement' },
        { '@type': 'ContactPoint', email: 'rh@coic-sa.ci', contactType: 'human resources' },
      ],
    },
  ];

  if (article) {
    graph.push({
      '@type': 'NewsArticle',
      headline: locale === 'fr' ? article.titleFr : article.titleEn,
      description: locale === 'fr' ? article.summaryFr : article.summaryEn,
      datePublished: article.date,
      author: {
        '@type': 'Organization',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'COIC SA',
      },
    });
  }

  if (jobs && jobs.length > 0) {
    jobs
      .filter((j) => j.status === 'open')
      .forEach((job) => {
        graph.push({
          '@type': 'JobPosting',
          title: locale === 'fr' ? job.titleFr : job.titleEn,
          description: locale === 'fr' ? job.descriptionFr : job.descriptionEn,
          datePosted: job.publishedAt,
          validThrough: job.deadline,
          employmentType: job.contractType === 'CDI' ? 'FULL_TIME' : 'CONTRACTOR',
          hiringOrganization: {
            '@type': 'Organization',
            name: 'COIC SA — Compagnie Ivoirienne de Coton',
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location,
              addressCountry: 'CI',
            },
          },
        });
      });
  }

  const script = document.createElement('script');
  script.id = 'coic-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
  document.head.appendChild(script);
}
