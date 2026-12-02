import React from 'react';
import { formatDate, formatFcfa, useLocale } from '../../i18n/LocaleProvider';
import { FACULTIES, LEVELS, MODES, PROGRAMS, PROGRAMS_COPY } from '../../content/programs';
import { NEWS } from '../../content/news';
import { UI } from '../../content/site';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';

export interface ProgramDetailProps {
  slug: string;
  onBack: () => void;
  onApply: () => void;
}

const NotFound: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLocale();
  return (
    <main data-theme="light" className="min-h-screen bg-[#F7F5F2] pt-40 px-6 text-center">
      <p className="font-condensed text-8xl">404</p>
      <PillButton variant="dark" className="mt-6" onClick={onBack}>
        {t(UI.back)}
      </PillButton>
    </main>
  );
};

export const ProgramDetail: React.FC<ProgramDetailProps> = ({ slug, onBack, onApply }) => {
  const { t, locale } = useLocale();
  const p = PROGRAMS.find((x) => x.slug === slug);
  if (!p) return <NotFound onBack={onBack} />;
  const faculty = FACULTIES.find((f) => f.id === p.faculty);
  const level = LEVELS.find((l) => l.id === p.level);
  const mode = MODES.find((m) => m.id === p.mode);

  return (
    <main data-theme="light" className="min-h-screen bg-[#F7F5F2] text-[#0A0A0A] pt-36 pb-24 px-4 sm:px-6">
      <article className="max-w-5xl mx-auto">
        <button type="button" onClick={onBack} className="text-xs font-semibold text-[#78716C] hover:text-[#0A0A0A]">
          ← {t(UI.back)}
        </button>
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B35300]">
          {level && t(level.label)} · {faculty && t(faculty.label)} <DraftBadge show={p.draft} />
        </p>
        <h1 className="font-condensed uppercase text-[clamp(3rem,8vw,7rem)] leading-[0.88] mt-3">{t(p.title)}</h1>
        <p className="font-grotesk font-light text-2xl mt-6 max-w-3xl leading-snug">{t(p.summary)}</p>

        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[#0A0A0A] py-8">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">{t(PROGRAMS_COPY.duration)}</dt>
            <dd className="font-condensed text-4xl mt-1">
              {p.durationYears} {t(p.durationYears > 1 ? UI.years : UI.year)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">{t(PROGRAMS_COPY.modeLabel)}</dt>
            <dd className="font-condensed text-4xl mt-1 uppercase">{mode && t(mode.label)}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">{t(PROGRAMS_COPY.fees)}</dt>
            <dd className="font-condensed text-4xl mt-1 tabular-nums">
              {formatFcfa(p.fees, locale)} <span className="font-sans text-sm text-[#78716C]">{t(UI.perYear)}</span>
            </dd>
          </div>
        </dl>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <section>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(PROGRAMS_COPY.careers)}</h2>
            <ul className="mt-4 space-y-2">
              {p.careers.map((c) => (
                <li key={c.fr} className="font-grotesk text-xl">✦ {t(c)}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(PROGRAMS_COPY.admission)}</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#44403C]">{t(p.admission)}</p>
            <PillButton variant="accent" size="lg" arrow className="mt-8" onClick={onApply}>
              {t(UI.apply)}
            </PillButton>
          </section>
        </div>
      </article>
    </main>
  );
};

export interface NewsDetailProps {
  slug: string;
  onBack: () => void;
}

export const NewsDetail: React.FC<NewsDetailProps> = ({ slug, onBack }) => {
  const { t, locale } = useLocale();
  const n = NEWS.find((x) => x.slug === slug);
  if (!n) return <NotFound onBack={onBack} />;
  return (
    <main data-theme="light" className="min-h-screen bg-white text-[#0A0A0A] pt-36 pb-24 px-4 sm:px-6">
      <article className="max-w-3xl mx-auto">
        <button type="button" onClick={onBack} className="text-xs font-semibold text-[#78716C] hover:text-[#0A0A0A]">
          ← {t(UI.back)}
        </button>
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B35300]">
          {t(n.category)} · <time dateTime={n.date}>{formatDate(n.date, locale)}</time> <DraftBadge show={n.draft} />
        </p>
        <h1 className="font-grotesk font-light text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] mt-3">{t(n.title)}</h1>
        <div className="mt-10 aspect-[16/9] rounded-[28px] overflow-hidden bg-[#E9E9E9]">
          <img src={n.image} alt="" className="w-full h-full object-cover" />
        </div>
        <p className="mt-10 text-lg leading-relaxed font-medium">{t(n.summary)}</p>
        {n.body.map((b) => (
          <p key={b.fr} className="mt-5 text-base leading-relaxed text-[#44403C]">{t(b)}</p>
        ))}
      </article>
    </main>
  );
};
