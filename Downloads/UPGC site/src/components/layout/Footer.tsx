import React from 'react';
import { useLocale } from '../../i18n/LocaleProvider';
import { FOOTER, SITE, UI } from '../../content/site';
import { DraftBadge } from '../ui/DraftBadge';
import { PillButton } from '../ui/PillButton';

export interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onApply: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onApply }) => {
  const { t } = useLocale();
  return (
    <footer data-theme="dark" className="relative bg-[#06301F] text-white overflow-hidden">
      <div className="flex h-1" aria-hidden="true">
        <span className="flex-1 bg-[#F77F00]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#009E60]" />
      </div>
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="font-grotesk font-light text-4xl sm:text-5xl leading-[1.05] whitespace-pre-line">{t(FOOTER.phrase)}</p>
            <PillButton variant="accent" size="lg" arrow className="mt-8" onClick={onApply}>
              {t(UI.apply)}
            </PillButton>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            {FOOTER.columns.map((col) => (
              <div key={col.target}>
                <button type="button" onClick={() => onNavigate(col.target)} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD42A] hover:text-white">
                  {t(col.title)}
                </button>
                <ul className="mt-4 space-y-2 text-sm text-white/70">
                  {col.links.map((l) => (
                    <li key={l.fr}>
                      <button type="button" onClick={() => onNavigate(col.target)} className="hover:text-white text-left">
                        {t(l)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{SITE.address}</span>
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            {FOOTER.legal.map((l) => (
              <span key={l.fr}>{t(l)}</span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {FOOTER.socials.map((s) => (
              <a key={s.name} href={s.url} className="hover:text-white">
                {s.name}
              </a>
            ))}
            <DraftBadge show={FOOTER.socials.some((s) => s.draft)} tone="dark" />
          </div>
        </div>
      </div>

      {/* Sigle géant, coupé en bas de l'écran */}
      <p
        aria-hidden="true"
        className="font-condensed text-center leading-[0.78] text-[38vw] tracking-tight text-white select-none -mb-[0.2em] mt-10"
      >
        {SITE.acronym}
      </p>
    </footer>
  );
};
