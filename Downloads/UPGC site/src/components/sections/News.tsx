import React from 'react';
import { ArrowUpRight, CalendarPlus } from 'lucide-react';
import { formatDate, useLocale } from '../../i18n/LocaleProvider';
import { EVENTS, NEWS, NEWS_COPY } from '../../content/news';
import { SITE, UI } from '../../content/site';
import type { CampusEvent, Localized } from '../../types';
import { LineReveal } from '../ui/LineReveal';
import { DraftBadge } from '../ui/DraftBadge';

export interface NewsProps {
  onOpenNews: (slug: string) => void;
}

const icsDate = (iso: string) => iso.replace(/[-:]/g, '').replace(/\.\d+/, '').slice(0, 15);
const icsEscape = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');

/** Télécharge un fichier .ics (heure locale de Korhogo = UTC). */
function downloadIcs(ev: CampusEvent, t: (l: Localized) => string) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UPGC//Site//FR',
    'BEGIN:VEVENT',
    `UID:${ev.id}@upgc.edu.ci`,
    `DTSTAMP:${icsDate(new Date().toISOString())}Z`,
    `DTSTART:${icsDate(ev.start)}Z`,
    `DTEND:${icsDate(ev.end)}Z`,
    `SUMMARY:${icsEscape(t(ev.title))}`,
    `LOCATION:${icsEscape(ev.location)}`,
    `DESCRIPTION:${icsEscape(`${t(ev.kind)} — ${SITE.name}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export const News: React.FC<NewsProps> = ({ onOpenNews }) => {
  const { t, locale } = useLocale();
  const [main, ...rest] = NEWS;
  const events = [...EVENTS].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section id="actualites" data-theme="light" className="bg-white text-[#0A0A0A]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-28">
        <LineReveal text={t(NEWS_COPY.title)} className="font-condensed uppercase text-[clamp(3rem,7vw,6.5rem)] leading-[0.88]" lineClasses={{ 1: 'text-[#F77F00]' }} />

        {/* Grille magazine asymétrique : 1 grande + 3 petites */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <button type="button" onClick={() => onOpenNews(main.slug)} className="group lg:col-span-7 text-left">
            <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-[#E9E9E9]">
              <img src={main.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B35300]">
              {t(main.category)} · {formatDate(main.date, locale)} <DraftBadge show={main.draft} />
            </p>
            <h3 className="font-grotesk text-3xl sm:text-4xl font-light mt-2 leading-tight group-hover:text-[#00703C] transition-colors">{t(main.title)}</h3>
            <p className="text-sm text-[#57534E] mt-3 max-w-xl leading-relaxed">{t(main.summary)}</p>
          </button>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {rest.slice(0, 3).map((n) => (
              <button key={n.slug} type="button" onClick={() => onOpenNews(n.slug)} className="group grid grid-cols-5 gap-4 text-left items-center">
                <div className="col-span-2 relative aspect-square rounded-2xl overflow-hidden bg-[#E9E9E9]">
                  <img src={n.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="col-span-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B35300]">
                    {t(n.category)} · {formatDate(n.date, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                  <h3 className="font-grotesk text-lg leading-snug mt-1 group-hover:text-[#00703C] transition-colors">{t(n.title)}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold">
                    {t(UI.readMore)} <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Agenda */}
        <div className="mt-24">
          <div className="flex items-center gap-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">{t(NEWS_COPY.agenda)}</h3>
            <DraftBadge show={events.some((e) => e.draft)} />
          </div>
          <ul className="mt-6 border-t border-[#0A0A0A]">
            {events.map((ev) => {
              const d = new Date(ev.start);
              return (
                <li key={ev.id} className="grid grid-cols-12 gap-4 items-center py-5 border-b border-[#D6D3D1]">
                  <div className="col-span-3 sm:col-span-2">
                    <p className="font-condensed text-5xl leading-none tabular-nums">{String(d.getDate()).padStart(2, '0')}</p>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-[#78716C]">
                      {formatDate(ev.start, locale, { month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="col-span-9 sm:col-span-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B35300]">{t(ev.kind)}</p>
                    <p className="font-grotesk text-xl mt-1">{t(ev.title)}</p>
                    <p className="text-xs text-[#78716C] mt-1">{ev.location}</p>
                  </div>
                  <div className="col-span-12 sm:col-span-3 flex sm:justify-end">
                    <button
                      type="button"
                      onClick={() => downloadIcs(ev, t)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0A]/20 hover:border-[#0A0A0A] px-4 py-2 text-xs font-semibold"
                    >
                      <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                      {t(UI.addToCalendar)}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
