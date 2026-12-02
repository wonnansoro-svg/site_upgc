import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleProvider';
import { NAV_SECTIONS, SITE, UI } from '../../content/site';
import { PillButton } from '../ui/PillButton';

export interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenPortal: () => void;
  onApply: () => void;
  onHome: () => void;
}

type Theme = 'light' | 'dark';

/** Le header passe en clair/transparent selon la section (attribut data-theme) qui est dessous. */
function useThemeUnderHeader(offset = 40): Theme {
  const [theme, setTheme] = useState<Theme>('dark');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sections = document.querySelectorAll<HTMLElement>('[data-theme]');
      let next: Theme = 'light';
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= offset && r.bottom > offset) {
          next = s.dataset.theme === 'dark' ? 'dark' : 'light';
        }
      }
      setTheme(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // Une section peut changer de thème sans défilement (ex. la nuit de « Une journée à l'UPGC »)
    const mo = new MutationObserver(onScroll);
    mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['data-theme'] });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [offset]);
  return theme;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenPortal, onApply, onHome }) => {
  const { t, locale, setLocale } = useLocale();
  const theme = useThemeUnderHeader();
  const [open, setOpen] = useState(false);
  const dark = theme === 'dark' && !open;
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Transparent tout en haut du hero ; ensuite, fond sombre flouté pour rester lisible
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  const label = `text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-white/50' : 'text-[#78716C]'}`;
  const text = dark ? 'text-white' : 'text-[#0A0A0A]';
  const secondary = [
    { label: t(UI.studentSpace), onClick: () => { setOpen(false); onOpenPortal(); } },
    { label: t(UI.elearning), onClick: () => { setOpen(false); onOpenPortal(); } },
    { label: t(UI.news), onClick: () => go('actualites') },
  ];

  const LocaleSwitch = (
    <div className="flex items-center gap-1 text-[11px] font-semibold" role="group" aria-label="Langue / Language">
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`px-1.5 py-0.5 rounded uppercase transition-opacity ${locale === l ? 'opacity-100 underline underline-offset-4' : 'opacity-50 hover:opacity-100'}`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        dark
          ? atTop
            ? 'bg-gradient-to-b from-black/50 to-transparent'
            : 'bg-[#0A0A0A]/75 backdrop-blur-md border-b border-white/10'
          : 'bg-[#F7F5F2]/85 backdrop-blur-md border-b border-black/5'
      } ${text}`}
    >
      {/* Liens secondaires */}
      <div className={`hidden lg:block border-b ${dark ? 'border-white/10' : 'border-black/5'}`}>
        <div className="max-w-[90rem] mx-auto px-6 h-8 flex items-center justify-end gap-6 text-[11px]">
          {secondary.map((s) => (
            <button key={s.label} type="button" onClick={s.onClick} className="opacity-70 hover:opacity-100 transition-opacity">
              {s.label}
            </button>
          ))}
          {LocaleSwitch}
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        <button type="button" onClick={onHome} className="flex items-center gap-3 shrink-0" aria-label={`${SITE.name} — accueil`}>
          <img src={SITE.logo} alt="" className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white p-0.5" />
          <span className="leading-none text-left">
            <span className="block font-condensed text-xl tracking-wide">{SITE.acronym}</span>
            <span className={`hidden sm:block text-[10px] uppercase tracking-[0.18em] mt-1 ${dark ? 'text-white/60' : 'text-[#78716C]'}`}>
              {SITE.city}
            </span>
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-10">
          <div>
            <p className={label}>{t(UI.explore)}</p>
            <nav aria-label="Navigation principale" className="flex items-center gap-4 mt-1">
              {NAV_SECTIONS.map((s) => (
                <button key={s.id} type="button" onClick={() => go(s.id)} className="text-sm font-medium hover:text-[#F77F00] transition-colors">
                  {t(s.label)}
                </button>
              ))}
            </nav>
          </div>
          <div className="hidden xl:block">
            <p className={label}>{t(UI.locatedIn)}</p>
            <p className="text-sm font-medium mt-1">
              {SITE.city}, {t(SITE.country)}
            </p>
          </div>
          <div className="hidden xl:block">
            <p className={label}>{t(UI.contact)}</p>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="block text-sm font-medium mt-1 hover:text-[#F77F00] tabular-nums">
              {SITE.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <PillButton variant="accent" size="md" onClick={onApply} arrow className="hidden sm:inline-flex">
            {t(UI.apply)}
          </PillButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t(open ? UI.close : UI.menu)}
            className={`lg:hidden w-11 h-11 rounded-full flex items-center justify-center border ${dark ? 'border-white/30' : 'border-black/15'}`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-16 bg-[#F7F5F2] text-[#0A0A0A] overflow-y-auto">
          <nav className="px-6 py-8 flex flex-col gap-1" aria-label="Navigation mobile">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78716C] mb-2">{t(UI.explore)}</p>
            {NAV_SECTIONS.map((s) => (
              <button key={s.id} type="button" onClick={() => go(s.id)} className="text-left font-condensed uppercase text-5xl leading-tight hover:text-[#F77F00]">
                {t(s.label)}
              </button>
            ))}
            <div className="mt-8 flex flex-col gap-3 text-sm">
              {secondary.map((s) => (
                <button key={s.label} type="button" onClick={s.onClick} className="text-left font-medium">
                  {s.label}
                </button>
              ))}
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="font-medium tabular-nums">{SITE.phone}</a>
              {LocaleSwitch}
            </div>
            <PillButton variant="accent" size="lg" arrow className="mt-8 self-start" onClick={() => { setOpen(false); onApply(); }}>
              {t(UI.apply)}
            </PillButton>
          </nav>
        </div>
      )}
    </header>
  );
};
