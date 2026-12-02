import React, { useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { formatFcfa, useLocale } from '../../i18n/LocaleProvider';
import { FACULTIES, LEVELS, MODES, PROGRAMS, PROGRAMS_COPY, PROGRAM_TIERS } from '../../content/programs';
import { UI } from '../../content/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { Level, StudyMode } from '../../types';
import { Filters } from '../ui/Filters';
import { LineReveal } from '../ui/LineReveal';
import { DraftBadge } from '../ui/DraftBadge';
import { PillButton } from '../ui/PillButton';
import { Barcode } from '../ui/StudentCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ProgramsProps {
  onOpenProgram: (slug: string) => void;
  onApply: () => void;
}

const TILTS = [-9, 6, -5];

export const Programs: React.FC<ProgramsProps> = ({ onOpenProgram, onApply }) => {
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const tiersRef = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [faculty, setFaculty] = useState<string | 'all'>('all');
  const [mode, setMode] = useState<StudyMode | 'all'>('all');

  const list = useMemo(
    () =>
      PROGRAMS.filter(
        (p) => (level === 'all' || p.level === level) && (faculty === 'all' || p.faculty === faculty) && (mode === 'all' || p.mode === mode)
      ),
    [level, faculty, mode]
  );

  // Les cartes inclinées se redressent et s'empilent au scroll
  useGSAP(
    () => {
      if (reduced || !tiersRef.current) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-tier]');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { rotate: TILTS[i], y: 120 + i * 60 },
          {
            rotate: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: tiersRef.current, start: 'top bottom', end: 'center 60%', scrub: true },
          }
        );
      });
    },
    { scope: tiersRef, dependencies: [reduced] }
  );

  const facultyLabel = (id: string) => t(FACULTIES.find((f) => f.id === id)?.label ?? { fr: id, en: id });
  const modeLabel = (id: StudyMode) => t(MODES.find((m) => m.id === id)?.label ?? { fr: id, en: id });
  const levelLabel = (id: Level) => t(LEVELS.find((l) => l.id === id)?.label ?? { fr: id, en: id });

  return (
    <section id="formations" data-theme="light" className="bg-[#F7F5F2] text-[#0A0A0A]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <LineReveal text={t(PROGRAMS_COPY.title)} className="lg:col-span-7 font-condensed uppercase text-[clamp(3.5rem,9vw,9rem)] leading-[0.86]" lineClasses={{ 1: 'text-[#00703C]' }} />
          <p className="lg:col-span-5 text-base text-[#57534E] leading-relaxed max-w-md">{t(PROGRAMS_COPY.intro)}</p>
        </div>

        <div className="mt-12 space-y-3">
          <Filters label={t(PROGRAMS_COPY.levelLabel)} allLabel={t(PROGRAMS_COPY.all)} value={level} onChange={setLevel} options={LEVELS.map((l) => ({ id: l.id, label: t(l.label) }))} />
          <Filters label={t(PROGRAMS_COPY.facultyLabel)} allLabel={t(PROGRAMS_COPY.all)} value={faculty} onChange={setFaculty} options={FACULTIES.map((f) => ({ id: f.id, label: t(f.label) }))} />
          <Filters label={t(PROGRAMS_COPY.modeLabel)} allLabel={t(PROGRAMS_COPY.all)} value={mode} onChange={setMode} options={MODES.map((m) => ({ id: m.id, label: t(m.label) }))} />
        </div>

        <ul className="mt-10 border-t border-[#0A0A0A]" aria-live="polite">
          {list.length === 0 && <li className="py-10 text-sm text-[#78716C]">{t(PROGRAMS_COPY.empty)}</li>}
          {list.map((p) => (
            <li key={p.slug} className="border-b border-[#D6D3D1]">
              <button
                type="button"
                onClick={() => onOpenProgram(p.slug)}
                className="group w-full text-left grid grid-cols-12 gap-3 items-center py-5 hover:bg-white transition-colors px-2 -mx-2 rounded-lg"
              >
                <span className="col-span-12 md:col-span-5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B35300]">
                    {levelLabel(p.level)} · {facultyLabel(p.faculty)}
                  </span>
                  <span className="block font-grotesk text-xl sm:text-2xl mt-1 group-hover:text-[#00703C] transition-colors">{t(p.title)}</span>
                </span>
                <span className="col-span-4 md:col-span-2 text-sm tabular-nums">
                  {p.durationYears} {t(p.durationYears > 1 ? UI.years : UI.year)}
                </span>
                <span className="col-span-4 md:col-span-1 text-sm">{modeLabel(p.mode)}</span>
                <span className="col-span-12 md:col-span-3 text-sm text-[#57534E] truncate order-last md:order-none">
                  {p.careers.map((c) => t(c)).join(' · ')}
                </span>
                <span className="col-span-4 md:col-span-1 flex justify-end">
                  <span className="w-10 h-10 rounded-full border border-[#0A0A0A]/20 flex items-center justify-center group-hover:bg-[#F77F00] group-hover:border-[#F77F00] transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3"><DraftBadge show={PROGRAMS.some((p) => p.draft)} /></p>

        {/* Cartes tarifaires inclinées façon carte étudiant */}
        <div ref={tiersRef} className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
          {PROGRAM_TIERS.map((tier) => (
            <article
              key={tier.id}
              data-tier
              className="rounded-[28px] p-7 flex flex-col justify-between min-h-[420px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] will-change-transform"
              style={{ backgroundColor: tier.color, color: tier.textColor }}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                  <span>UPGC · {new Date().getFullYear()}–{new Date().getFullYear() + 1}</span>
                  <DraftBadge show={tier.draft} tone={tier.textColor === '#FFFFFF' ? 'dark' : 'light'} />
                </div>
                <h3 className="font-condensed uppercase text-6xl leading-none mt-6">{t(tier.label)}</h3>
                <p className="mt-4 text-sm opacity-80">{t(UI.from)}</p>
                <p className="font-condensed text-4xl tabular-nums">
                  {formatFcfa(tier.feesFrom, locale)} <span className="font-sans text-sm opacity-80">{t(UI.perYear)}</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.highlights.map((h) => (
                    <li key={h.fr} className="flex gap-2">
                      <span aria-hidden="true">✦</span>
                      {t(h)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <Barcode seed={tier.id} className="h-10 w-28 opacity-70" />
                <PillButton variant={tier.textColor === '#FFFFFF' ? 'light' : 'dark'} size="sm" arrow onClick={onApply}>
                  {t(UI.apply)}
                </PillButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
