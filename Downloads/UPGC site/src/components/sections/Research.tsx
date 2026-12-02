import React from 'react';
import { useLocale } from '../../i18n/LocaleProvider';
import { RESEARCH_COPY, RESEARCH_PARTNERS, RESEARCH_PROJECTS } from '../../content/research';
import { LineReveal } from '../ui/LineReveal';
import { DraftBadge } from '../ui/DraftBadge';

export const Research: React.FC = () => {
  const { t } = useLocale();
  const marquee = [...RESEARCH_PARTNERS, ...RESEARCH_PARTNERS];

  return (
    <section id="recherche" data-theme="dark" className="bg-[#0B1F16] text-white">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-28">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FFD42A]">{t(RESEARCH_COPY.eyebrow)}</p>
        <LineReveal text={t(RESEARCH_COPY.title)} className="font-grotesk font-light tracking-tight text-[clamp(2.5rem,6vw,6rem)] leading-[1.02] mt-4" lineClasses={{ 1: 'text-[#F77F00]' }} />

        <div className="mt-16 space-y-6">
          {RESEARCH_PROJECTS.map((r, i) => (
            <article
              key={r.id}
              className={`group grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[28px] overflow-hidden bg-white/[0.04] border border-white/10 hover:border-white/25 transition-colors`}
            >
              <div className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}>
                <img src={r.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-[10px] font-mono font-semibold tracking-[0.15em]">{r.code}</span>
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3AA8DC]">{t(r.domain)}</p>
                  <h3 className="font-grotesk text-2xl sm:text-3xl font-light mt-2 leading-tight">{t(r.title)}</h3>
                  <p className="text-sm text-white/70 mt-3 leading-relaxed max-w-xl">{t(r.summary)}</p>
                </div>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">{t(RESEARCH_COPY.leadLabel)}</p>
                    <p className="text-sm mt-1">{t(r.lead)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-condensed text-6xl leading-none text-[#FFD42A]">{r.stat.value}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 mt-1">
                      {t(r.stat.label)} <DraftBadge show={r.draft} tone="dark" />
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bandeau défilant des partenaires */}
      <div className="border-y border-white/10 py-8 overflow-hidden group" aria-label={t(RESEARCH_COPY.partners)}>
        <div className="flex w-max gap-16 animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused]">
          {marquee.map((name, i) => (
            <span key={i} aria-hidden={i >= RESEARCH_PARTNERS.length} className="font-condensed uppercase text-4xl sm:text-5xl text-white/25 hover:text-[#F77F00] transition-colors whitespace-nowrap">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
