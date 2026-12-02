import React from 'react';
import { formatDate, useLocale } from '../../i18n/LocaleProvider';
import { ADMISSIONS_COPY, ADMISSION_WINDOWS } from '../../content/admissions';
import { SplitFlap } from '../ui/SplitFlap';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';

export interface AdmissionsProps {
  onApply: () => void;
}

const STATUS_COLOR = { open: 'text-[#2FD08A]', soon: 'text-[#FFD42A]', closed: 'text-[#F87171]' } as const;

export const Admissions: React.FC<AdmissionsProps> = ({ onApply }) => {
  const { t, locale } = useLocale();
  const word = t(ADMISSIONS_COPY.word);
  const short = (iso: string) => formatDate(iso, locale, { day: '2-digit', month: '2-digit', year: '2-digit' });

  return (
    <section id="admissions" data-theme="dark" className="bg-[#0A0A0A] text-white overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 pt-28 pb-24">
        {/* Mot géant avec reflet */}
        <div className="relative text-center select-none">
          <p className="font-condensed uppercase leading-[0.8] text-[clamp(5rem,19vw,19rem)]">{word}</p>
          <p
            aria-hidden="true"
            className="font-condensed uppercase leading-[0.8] text-[clamp(5rem,19vw,19rem)] -scale-y-100 opacity-40 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.9),transparent_55%)] bg-gradient-to-b from-[#F77F00] to-transparent bg-clip-text text-transparent -mt-[0.06em]"
          >
            {word}
          </p>
        </div>
        <p className="text-center font-grotesk font-light text-2xl sm:text-3xl -mt-[6vw] relative">
          {t(ADMISSIONS_COPY.subtitle)} <DraftBadge show={ADMISSIONS_COPY.subtitleDraft} tone="dark" />
        </p>
        <div className="mt-8 flex justify-center">
          <PillButton variant="accent" size="lg" arrow onClick={onApply}>
            {t(ADMISSIONS_COPY.cta)}
          </PillButton>
        </div>

        {/* Tableau façon aéroport */}
        <div className="mt-20 rounded-[24px] bg-[#111111] border border-white/10 p-4 sm:p-6 overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">UPGC · {new Date().getFullYear()}</p>
            <DraftBadge show={ADMISSION_WINDOWS.some((w) => w.draft)} tone="dark" />
          </div>
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.2em] text-[#FFD42A]">
                <th className="pb-3 font-semibold">{t(ADMISSIONS_COPY.columns.program)}</th>
                <th className="pb-3 font-semibold">{t(ADMISSIONS_COPY.columns.opens)}</th>
                <th className="pb-3 font-semibold">{t(ADMISSIONS_COPY.columns.closes)}</th>
                <th className="pb-3 font-semibold">{t(ADMISSIONS_COPY.columns.status)}</th>
              </tr>
            </thead>
            <tbody>
              {ADMISSION_WINDOWS.map((w, i) => (
                <tr key={w.program.fr} className="border-t border-white/5">
                  <td className="py-3 pr-4 text-sm font-medium">{t(w.program)}</td>
                  <td className="py-3 pr-4">
                    <SplitFlap text={short(w.opensAt)} cellClassName="w-5 h-7 text-xs" stagger={20 + i * 5} />
                  </td>
                  <td className="py-3 pr-4">
                    <SplitFlap text={short(w.closesAt)} cellClassName="w-5 h-7 text-xs" stagger={20 + i * 5} />
                  </td>
                  <td className={`py-3 ${STATUS_COLOR[w.status]}`}>
                    <SplitFlap text={t(ADMISSIONS_COPY.status[w.status])} length={7} cellClassName="w-5 h-7 text-xs" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
