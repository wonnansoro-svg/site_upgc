import React from 'react';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleProvider';
import { CONTACT, SITE } from '../../content/site';
import { LineReveal } from '../ui/LineReveal';
import { PillButton } from '../ui/PillButton';
import { DraftBadge } from '../ui/DraftBadge';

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
          <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-[#DCEBF5] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]">
            {/* Carte chargée seulement à l'approche de la section (loading="lazy") */}
            <iframe
              src={CONTACT.mapEmbed}
              title={t({ fr: "Localisation de l'Université Peleforo Gon Coulibaly sur Google Maps", en: 'Peleforo Gon Coulibaly University on Google Maps' })}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#44403C] tabular-nums">
              {SITE.city}, {t(SITE.country)} · {SITE.coords.lat.toFixed(4)}° N, {Math.abs(SITE.coords.lng).toFixed(4)}° O
            </p>
            <a
              href={CONTACT.directions}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00703C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#005A30] transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              {t({ fr: 'Itinéraire', en: 'Get directions' })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
