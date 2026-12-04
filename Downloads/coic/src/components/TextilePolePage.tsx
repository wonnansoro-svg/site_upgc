import { ArrowRight } from 'lucide-react';
import { CampaignMetrics, Locale } from '../types/cms';
import { MediaFrame } from './MediaFrame';
import { getRoutePath } from '../lib/routes';

interface TextilePolePageProps {
  locale: Locale;
  metrics: CampaignMetrics;
  onNavigate: (path: string) => void;
}

export function TextilePolePage({ locale, metrics, onNavigate }: TextilePolePageProps) {
  const isFr = locale === 'fr';

  const pillars = isFr
    ? [
        {
          num: '01',
          title: 'Approvisionnement dédié en fibre premier grade',
          desc: 'Les usines d’égrenage du Nord réservent des lots sélectionnés à fibre longue (1-1/8"+) exempts de toute contamination pour alimenter les lignes de filature.',
        },
        {
          num: '02',
          title: 'Création de valeur industrielle locale',
          desc: 'En passant de l’exportation de fibre brute à l’impression textile chez Uniwax, la valeur créée sur le territoire ivoirien est multipliée par plus de quatre.',
        },
        {
          num: '03',
          title: 'Rayonnement UEMOA & CEDEAO',
          desc: 'Uniwax distribue des pagnes wax authentiques certifiés Origine Côte d’Ivoire dans toute l’Afrique de l’Ouest et centrale.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Dedicated First-Grade Lint Supply',
          desc: 'Northern ginning plants allocate contamination-free, long-staple (1-1/8"+) cotton lots directly to domestic spinning operations.',
        },
        {
          num: '02',
          title: 'Domestic Industrial Value Addition',
          desc: 'Moving from raw lint export to finished wax print manufacturing at Uniwax multiplies in-country economic value by over fourfold.',
        },
        {
          num: '03',
          title: 'Regional ECOWAS Distribution',
          desc: 'Uniwax distributes authentic Côte d’Ivoire-origin wax textiles across West and Central African retail networks.',
        },
      ];

  return (
    <div>
      <section className="bg-[#1B4332] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25] bg-white/10 self-start px-3 py-1">
              {isFr ? 'PÔLE TEXTILE · SYNERGIE COIC – UNIWAX' : 'TEXTILE POLE · COIC – UNIWAX SYNERGY'}
            </p>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-tight">
              {isFr
                ? 'De la graine au textile : une filière intégrée à 100 % en Côte d’Ivoire'
                : 'From seed to textile: 100% integrated industrial value in Côte d’Ivoire'}
            </h1>
            <p className="mt-4 text-base text-white/85 leading-relaxed">
              {isFr
                ? `Actionnaire majoritaire d’Uniwax à hauteur de ${metrics.uniwaxOwnership} depuis septembre 2026, COIC SA unit la force agricole du Nord ivoirien au savoir-faire industriel textile d’Abidjan.`
                : `With a ${metrics.uniwaxOwnership} controlling stake in Uniwax since September 2026, COIC SA bridges northern Ivorian cotton farming with Abidjan’s flagship textile heritage.`}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/20 pt-6">
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums">{metrics.uniwaxOwnership}</p>
                <p className="text-xs text-white/70 mt-1">{isFr ? 'Capital Uniwax' : 'Uniwax Stake'}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums">Sept. 2026</p>
                <p className="text-xs text-white/70 mt-1">{isFr ? 'Prise de contrôle' : 'Majority Close'}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums">4x</p>
                <p className="text-xs text-white/70 mt-1">{isFr ? 'Valeur locale' : 'Local Value Multiplier'}</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[280px]">
            <MediaFrame
              imageKey="uniwax"
              alt={isFr ? 'Cylindres d’impression textile Uniwax à Abidjan' : 'Uniwax rotary wax textile printing in Abidjan'}
              className="w-full h-full object-cover border border-white/20"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
            {isFr ? 'Trois piliers de transformation industrielle' : 'Three Pillars of Industrial Integration'}
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p) => (
              <div key={p.num} className="p-7 border border-[#E2E7E4] bg-[#F5F7F6]">
                <span className="font-mono text-sm font-medium text-[#BC6C25]">{p.num}.</span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#1D2D44]">{p.title}</h3>
                <p className="mt-3 text-sm text-[#1D2D44]/80 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border border-[#E2E7E4] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#1D2D44]">
                {isFr ? 'Partenariats textiles & approvisionnements industriels' : 'Textile Partnerships & Industrial Supply'}
              </h3>
              <p className="mt-1 text-sm text-[#1D2D44]/75">
                {isFr
                  ? 'Échangez avec notre direction commerciale et textile pour tout projet de co-développement ou de sous-traitance.'
                  : 'Connect with our commercial and textile team for co-development or B2B sourcing inquiries.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('contact', locale))}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{isFr ? 'Contacter le Pôle Textile' : 'Contact Textile Team'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
