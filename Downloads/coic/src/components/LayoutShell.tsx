import { ReactNode, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale } from '../types/cms';
import { PageKey, getRoutePath } from '../lib/routes';
import { UI_COPY } from '../lib/i18n';

interface LayoutShellProps {
  locale: Locale;
  currentPage: PageKey;
  season: string;
  onNavigate: (path: string) => void;
  onSwitchLocale: (target: Locale) => void;
  children: ReactNode;
}

export function LayoutShell({
  locale,
  currentPage,
  season,
  onNavigate,
  onSwitchLocale,
  children,
}: LayoutShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[locale];

  const navItems: { key: PageKey; label: string }[] = [
    { key: 'group', label: t.nav.group },
    { key: 'valueChain', label: t.nav.valueChain },
    { key: 'textile', label: t.nav.textile },
    { key: 'rse', label: t.nav.rse },
    { key: 'pro', label: t.nav.pro },
  ];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D2D44]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href={getRoutePath('home', locale)}
            onClick={(e) => handleLinkClick(e, getRoutePath('home', locale))}
            className="font-display text-xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0"
          >
            COIC SA
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const active = currentPage === item.key;
              const href = getRoutePath(item.key, locale);
              return (
                <a
                  key={item.key}
                  href={href}
                  onClick={(e) => handleLinkClick(e, href)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'text-[#1B4332] border-[#BC6C25]'
                      : 'text-[#1D2D44]/80 border-transparent hover:text-[#1B4332] hover:border-[#1B4332]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (plus mobile menu button on smaller screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('contact', locale))}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={locale === 'fr' ? 'Ouvrir le menu' : 'Toggle menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#1D2D44] border border-[#E2E7E4] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E7E4] bg-white px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const href = getRoutePath(item.key, locale);
                return (
                  <a
                    key={item.key}
                    href={href}
                    onClick={(e) => handleLinkClick(e, href)}
                    className={`py-2.5 px-2 text-sm font-semibold border-b border-[#E2E7E4]/60 ${
                      currentPage === item.key ? 'text-[#BC6C25]' : 'text-[#1D2D44]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={getRoutePath('news', locale)}
                onClick={(e) => handleLinkClick(e, getRoutePath('news', locale))}
                className="py-2.5 px-2 text-sm font-semibold border-b border-[#E2E7E4]/60 text-[#1D2D44]"
              >
                {t.ribbon.news}
              </a>
              <a
                href={getRoutePath('contact', locale)}
                onClick={(e) => handleLinkClick(e, getRoutePath('contact', locale))}
                className="py-2.5 px-2 text-sm font-semibold border-b border-[#E2E7E4]/60 text-[#1B4332]"
              >
                {t.nav.primaryCta}
              </a>
              <a
                href={getRoutePath('cms', locale)}
                onClick={(e) => handleLinkClick(e, getRoutePath('cms', locale))}
                className="py-2.5 px-2 text-sm font-semibold text-[#1D2D44]/75"
              >
                {t.ribbon.cms}
              </a>
            </nav>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSwitchLocale('fr');
                }}
                className={`px-3 py-2 text-xs font-semibold border cursor-pointer ${
                  locale === 'fr'
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-white text-[#1D2D44] border-[#E2E7E4]'
                }`}
              >
                Français (FR)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSwitchLocale('en');
                }}
                className={`px-3 py-2 text-xs font-semibold border cursor-pointer ${
                  locale === 'en'
                    ? 'bg-[#1B4332] text-white border-[#1B4332]'
                    : 'bg-white text-[#1D2D44] border-[#E2E7E4]'
                }`}
              >
                English (EN)
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Non-sticky Institutional Utility Ribbon (Pattern A) */}
      <div className="bg-[#F5F7F6] border-b border-[#E2E7E4] text-xs text-[#1D2D44]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span>{t.ribbon.hq}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.ribbon.seasonLabel} {season}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={getRoutePath('news', locale)}
              onClick={(e) => handleLinkClick(e, getRoutePath('news', locale))}
              className={`hover:text-[#1B4332] transition-colors whitespace-nowrap ${
                currentPage === 'news' ? 'font-semibold text-[#1B4332]' : ''
              }`}
            >
              {t.ribbon.news}
            </a>
            <a
              href={getRoutePath('cms', locale)}
              onClick={(e) => handleLinkClick(e, getRoutePath('cms', locale))}
              className={`hover:text-[#1B4332] transition-colors whitespace-nowrap ${
                currentPage === 'cms' ? 'font-semibold text-[#BC6C25]' : ''
              }`}
            >
              {t.ribbon.cms}
            </a>
            <div className="flex items-center gap-1.5 border-l border-[#E2E7E4] pl-4">
              <button
                type="button"
                onClick={() => onSwitchLocale('fr')}
                className={`px-1.5 py-0.5 text-xs font-semibold cursor-pointer transition-colors ${
                  locale === 'fr' ? 'text-[#1B4332] underline underline-offset-4' : 'text-[#1D2D44]/60 hover:text-[#1D2D44]'
                }`}
              >
                FR
              </button>
              <span aria-hidden="true" className="text-[#1D2D44]/30">/</span>
              <button
                type="button"
                onClick={() => onSwitchLocale('en')}
                className={`px-1.5 py-0.5 text-xs font-semibold cursor-pointer transition-colors ${
                  locale === 'en' ? 'text-[#1B4332] underline underline-offset-4' : 'text-[#1D2D44]/60 hover:text-[#1D2D44]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#1B4332] text-white border-t border-[#122E22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-display text-lg font-bold tracking-tight">COIC SA</p>
            <p className="mt-3 text-sm text-white/80 leading-relaxed">{t.footer.tagline}</p>
            <p className="mt-4 text-xs text-white/65">{t.footer.partnersNote}</p>
          </div>

          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              {t.footer.navTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => {
                const href = getRoutePath(item.key, locale);
                return (
                  <li key={item.key}>
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, href)}
                      className="text-white/85 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={getRoutePath('news', locale)}
                  onClick={(e) => handleLinkClick(e, getRoutePath('news', locale))}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  {t.ribbon.news}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              {t.footer.officesTitle}
            </p>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-semibold text-white">{t.footer.korhogoLabel}</p>
                <p className="text-white/75 mt-0.5">{t.footer.korhogoAddress}</p>
              </div>
              <div>
                <p className="font-semibold text-white">{t.footer.abidjanLabel}</p>
                <p className="text-white/75 mt-0.5">{t.footer.abidjanAddress}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              {t.footer.portalsTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href={getRoutePath('pro', locale)}
                  onClick={(e) => handleLinkClick(e, getRoutePath('pro', locale))}
                  className="hover:text-white transition-colors"
                >
                  {locale === 'fr' ? 'Appels d’Offres & Export B2B' : 'Tenders & B2B Export'}
                </a>
              </li>
              <li>
                <a
                  href={getRoutePath('contact', locale)}
                  onClick={(e) => handleLinkClick(e, getRoutePath('contact', locale))}
                  className="hover:text-white transition-colors"
                >
                  export@coic-sa.ci · achats@coic-sa.ci
                </a>
              </li>
              <li>
                <a
                  href={getRoutePath('cms', locale)}
                  onClick={(e) => handleLinkClick(e, getRoutePath('cms', locale))}
                  className="hover:text-white transition-colors"
                >
                  {t.ribbon.cms}
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/65 hover:text-white transition-colors font-mono text-xs"
                >
                  sitemap.xml · robots.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
            <span>{t.footer.copyright}</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onSwitchLocale('fr')}
                className={`cursor-pointer ${locale === 'fr' ? 'text-white font-semibold' : 'hover:text-white'}`}
              >
                Français (/fr/)
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onSwitchLocale('en')}
                className={`cursor-pointer ${locale === 'en' ? 'text-white font-semibold' : 'hover:text-white'}`}
              >
                English (/en/)
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
