import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleProvider';
import { CONTACT, SITE } from '../../content/site';
import { LineReveal } from '../ui/LineReveal';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';

/** Carte stylisée du campus (illustrative). */
const CampusMap: React.FC = () => (
  <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Plan stylisé du campus de Dohkaha">
    <rect width="400" height="300" fill="#DCEBF5" />
    <path d="M0 210 C 90 190, 160 240, 400 200" stroke="#FFFFFF" strokeWidth="14" fill="none" />
    <text x="300" y="192" fontSize="9" fill="#57534E" fontFamily="sans-serif">Route d'Abidjan</text>
    <path d="M200 205 L200 60" stroke="#FFFFFF" strokeWidth="8" />
    <rect x="160" y="40" width="80" height="34" rx="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
    <rect x="80" y="90" width="60" height="40" rx="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
    <rect x="260" y="90" width="70" height="44" rx="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
    <path d="M160 160 a 40 40 0 0 1 80 0 z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
    <rect x="290" y="230" width="80" height="50" rx="4" fill="#3E9B5C" />
    {[[60, 60], [120, 170], [330, 60], [40, 150], [360, 150]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#1F5C3A" />
    ))}
    <circle cx="200" cy="120" r="12" fill="#F77F00" />
    <circle cx="200" cy="120" r="22" fill="none" stroke="#F77F00" strokeWidth="2" opacity="0.5" />
    <text x="218" y="124" fontSize="11" fontWeight="700" fill="#0A0A0A" fontFamily="sans-serif">UPGC</text>
  </svg>
);

export const Contact: React.FC = () => {
  const { t } = useLocale();
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(t({ fr: 'Demande de rendez-vous avec un conseiller', en: 'Meeting request with an adviser' }))}`;
  const whatsapp = `https://wa.me/${CONTACT.whatsapp.value.replace(/[^\d]/g, '')}`;

  return (
    <section id="contacts" data-theme="light" className="bg-[#BFD9F2] text-[#0A0A0A]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <LineReveal text={t(CONTACT.title)} className="font-condensed uppercase text-[clamp(4rem,10vw,10rem)] leading-[0.85]" lineClasses={{ 1: 'text-[#00703C]' }} />

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
            <div>
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#44403C]"><MapPin className="w-3.5 h-3.5" /> {t({ fr: 'Adresse', en: 'Address' })}</dt>
              <dd className="mt-2 font-medium">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#44403C]">
                {t({ fr: 'Horaires scolarité', en: 'Registrar hours' })} <DraftBadge show={CONTACT.hours.draft} />
              </dt>
              <dd className="mt-2 font-medium">{t(CONTACT.hours.value)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#44403C]"><Phone className="w-3.5 h-3.5" /> {t({ fr: 'Téléphones', en: 'Phones' })}</dt>
              <dd className="mt-2 space-y-1">
                {CONTACT.phones.map((p) => (
                  <a key={p.value} href={`tel:${p.value.replace(/\s/g, '')}`} className="block hover:text-[#00703C]">
                    <span className="text-[#57534E]">{t(p.label)} · </span>
                    <span className="font-medium tabular-nums">{p.value}</span>
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#44403C]"><Mail className="w-3.5 h-3.5" /> E-mail</dt>
              <dd className="mt-2 space-y-1">
                {CONTACT.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="block font-medium hover:text-[#00703C]">{e}</a>
                ))}
              </dd>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold hover:text-[#00703C]">
                <MessageCircle className="w-4 h-4" /> WhatsApp <DraftBadge show={CONTACT.whatsapp.draft} />
              </a>
            </div>
          </dl>

          <PillButton href={mailto} variant="dark" size="lg" arrow className="mt-12">
            {t(CONTACT.appointment)}
          </PillButton>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-[28px] overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]">
            <CampusMap />
          </div>
        </div>
      </div>
    </section>
  );
};
