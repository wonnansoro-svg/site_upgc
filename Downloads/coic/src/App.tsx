/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CmsStore, Locale } from './types/cms';
import { INITIAL_CMS_STORE } from '../server/seedData';
import { getRoutePath, parseRoute, switchLocalePath } from './lib/routes';
import { UI_COPY } from './lib/i18n';
import { applyPageSeo } from './lib/seo';
import { LayoutShell } from './components/LayoutShell';
import { HomePage } from './components/HomePage';
import { GroupPage } from './components/GroupPage';
import { ValueChainPage } from './components/ValueChainPage';
import { TextilePolePage } from './components/TextilePolePage';
import { RseImpactPage } from './components/RseImpactPage';
import { ProPortalPage } from './components/ProPortalPage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { CmsBackOfficePage } from './components/CmsBackOfficePage';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    const p = window.location.pathname;
    if (p === '/' || p === '') return '/fr/';
    return p;
  });

  const [store, setStore] = useState<CmsStore>(INITIAL_CMS_STORE);

  const fetchCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms');
      if (res.ok) {
        const data = (await res.json()) as CmsStore;
        setStore(data);
      }
    } catch {
      // Initial fallback already hydrated for instant 3G/4G first paint
    }
  }, []);

  useEffect(() => {
    fetchCms();
  }, [fetchCms]);

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({}, '', '/fr/');
    }
    const onPopState = () => {
      setPathname(window.location.pathname || '/fr/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const parsed = parseRoute(pathname);
  const { locale, page, slug } = parsed;

  const navigate = useCallback((nextPath: string) => {
    const [cleanPath, query] = nextPath.split('?');
    const fullUrl = query ? `${cleanPath}?${query}` : cleanPath;
    window.history.pushState({}, '', fullUrl);
    setPathname(cleanPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSwitchLocale = useCallback(
    (target: Locale) => {
      const targetPath = switchLocalePath(pathname, target);
      const search = window.location.search;
      navigate(`${targetPath}${search}`);
    },
    [pathname, navigate]
  );

  // Sync dynamic SEO meta, hreflang & Schema.org JSON-LD per route
  useEffect(() => {
    const activeArticle = slug ? store.news.find((n) => n.slug === slug) : undefined;
    const baseSeo = UI_COPY[locale].seo[page];
    const title = activeArticle
      ? `${locale === 'fr' ? activeArticle.titleFr : activeArticle.titleEn} | COIC SA`
      : baseSeo.title;
    const description = activeArticle
      ? locale === 'fr'
        ? activeArticle.summaryFr
        : activeArticle.summaryEn
      : baseSeo.description;

    applyPageSeo({
      title,
      description,
      locale,
      page,
      article: activeArticle,
      jobs: page === 'pro' ? store.jobs : undefined,
    });
  }, [locale, page, slug, store.news, store.jobs]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <HomePage
            locale={locale}
            metrics={store.metrics}
            news={store.news}
            onNavigate={navigate}
          />
        );
      case 'group':
        return <GroupPage locale={locale} metrics={store.metrics} />;
      case 'valueChain':
        return (
          <ValueChainPage
            locale={locale}
            metrics={store.metrics}
            onNavigate={navigate}
          />
        );
      case 'textile':
        return (
          <TextilePolePage
            locale={locale}
            metrics={store.metrics}
            onNavigate={navigate}
          />
        );
      case 'rse':
        return <RseImpactPage locale={locale} metrics={store.metrics} />;
      case 'pro':
        return (
          <ProPortalPage
            locale={locale}
            tenders={store.tenders}
            jobs={store.jobs}
            onSubmissionCreated={fetchCms}
          />
        );
      case 'news':
        return (
          <NewsPage
            locale={locale}
            news={store.news}
            documents={store.documents}
            activeSlug={slug}
            onNavigate={navigate}
          />
        );
      case 'contact':
        return <ContactPage locale={locale} onSubmissionCreated={fetchCms} />;
      case 'cms':
        return (
          <CmsBackOfficePage
            locale={locale}
            store={store}
            onRefresh={fetchCms}
          />
        );
      default:
        return (
          <HomePage
            locale={locale}
            metrics={store.metrics}
            news={store.news}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <LayoutShell
      locale={locale}
      currentPage={page}
      season={store.metrics.season}
      onNavigate={navigate}
      onSwitchLocale={handleSwitchLocale}
    >
      {renderPage()}
    </LayoutShell>
  );
}
