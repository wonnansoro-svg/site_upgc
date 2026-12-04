import { Download } from 'lucide-react';
import { CampaignMetrics, Locale } from '../types/cms';
import { MediaFrame } from './MediaFrame';

interface RseImpactPageProps {
  locale: Locale;
  metrics: CampaignMetrics;
}

export function RseImpactPage({ locale, metrics }: RseImpactPageProps) {
  const isFr = locale === 'fr';
  const fmt = new Intl.NumberFormat(isFr ? 'fr-FR' : 'en-US');

  const historicalCampaigns = [
    { season: '2022/2023', producers: 17420, tons: 112400, outturn: '41,9%', yieldKg: 1120 },
    { season: '2023/2024', producers: 18650, tons: 124900, outturn: '42,2%', yieldKg: 1185 },
    { season: '2024/2025', producers: 19780, tons: 134100, outturn: '42,5%', yieldKg: 1240 },
    {
      season: metrics.season,
      producers: metrics.producersCount,
      tons: metrics.seedCottonTons,
      outturn: metrics.ginningOutturn,
      yieldKg: metrics.yieldKgPerHa,
    },
  ];

  const communityActions = isFr
    ? [
        { metric: fmt.format(metrics.producersCount), label: 'Producteurs partenaires encadrés', detail: 'Préfinancement d’intrants à taux zéro et paiement rapide bord champ.' },
        { metric: fmt.format(metrics.ruralTracksKm) + ' km', label: 'Pistes rurales réhabilitées', detail: 'Désenclavement annuel des villages cotonniers du Poro, Tchologo et Bagoué.' },
        { metric: '18', label: 'Forages hydrauliques solaires', detail: 'Accès durable à l’eau potable financé pour les communautés rurales.' },
        { metric: '06', label: 'Centres de santé & écoles appuyés', detail: 'Équipement médical de proximité et kits scolaires remis aux coopératives.' },
      ]
    : [
        { metric: fmt.format(metrics.producersCount), label: 'Partner growers coached', detail: 'Zero-markup input credit and timely farm-gate payment settlements.' },
        { metric: fmt.format(metrics.ruralTracksKm) + ' km', label: 'Rural feeder tracks graded', detail: 'Annual road rehabilitation linking remote Poro, Tchologo, and Bagoué villages.' },
        { metric: '18', label: 'Solar community boreholes', detail: 'Clean drinking water infrastructure funded across rural cotton basins.' },
        { metric: '06', label: 'Rural clinics & schools supported', detail: 'Primary healthcare equipment and school supplies delivered with cooperatives.' },
      ];

  return (
    <div>
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
              {isFr ? 'CHIFFRES & IMPACT RSE' : 'FIGURES & ESG IMPACT'}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44]">
              {isFr
                ? 'Une croissance partagée avec 20 841 producteurs et leurs communautés'
                : 'Shared prosperity across 20,841 growers and rural communities'}
            </h1>
          </div>
          <a
            href={`/api/documents/doc-rapport-rse-2026/download?lang=${locale}`}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{isFr ? 'Rapport RSE 2026 (PDF)' : '2026 ESG Report (PDF)'}</span>
          </a>
        </div>
      </section>

      {/* Campaign Performance Table + Visual Bars */}
      <section className="py-16 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
            {isFr ? 'Évolution des campagnes cotonnières' : 'Multi-Year Cotton Campaign Performance'}
          </h2>
          <div className="mt-8 border border-[#E2E7E4] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F7F6] border-b border-[#E2E7E4] text-xs font-display font-semibold text-[#1D2D44]">
                  <th className="py-3.5 px-5">{isFr ? 'Campagne' : 'Season'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Producteurs' : 'Farmers'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Coton-graine (t)' : 'Seed Cotton (MT)'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Rendement champ' : 'Field Yield'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Taux d’égrenage' : 'Ginning Outturn'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7E4] text-sm">
                {historicalCampaigns.map((row, idx) => {
                  const isCurrent = idx === historicalCampaigns.length - 1;
                  const pct = Math.min(100, Math.round((row.tons / 160000) * 100));
                  return (
                    <tr key={row.season} className={isCurrent ? 'bg-[#F5F7F6]/70 font-semibold' : ''}>
                      <td className="py-4 px-5 font-mono tabular-nums text-[#1B4332]">{row.season}</td>
                      <td className="py-4 px-5 font-mono tabular-nums">{fmt.format(row.producers)}</td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono tabular-nums w-24">{fmt.format(row.tons)}</span>
                          <div className="hidden sm:block w-32 h-2 bg-[#E2E7E4]">
                            <div className="h-2 bg-[#1B4332]" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 font-mono tabular-nums">{fmt.format(row.yieldKg)} kg/ha</td>
                      <td className="py-4 px-5 font-mono tabular-nums text-[#BC6C25]">{row.outturn}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Community Actions & Environmental Commitments */}
      <section className="py-16 bg-[#F5F7F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
              {isFr ? 'Actions communautaires & impact social' : 'Community Investments & Social Impact'}
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {communityActions.map((item) => (
                <div key={item.label} className="p-6 bg-white border border-[#E2E7E4]">
                  <p className="font-mono text-3xl font-medium text-[#1B4332] tabular-nums">{item.metric}</p>
                  <p className="mt-2 font-display text-sm font-bold text-[#1D2D44]">{item.label}</p>
                  <p className="mt-2 text-sm text-[#1D2D44]/75 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E2E7E4] p-7">
            <div className="aspect-[4/3] mb-6 border border-[#E2E7E4] overflow-hidden">
              <MediaFrame
                imageKey="agronomy"
                alt={isFr ? 'Agriculture durable dans le Nord ivoirien' : 'Sustainable cotton farming in northern Côte d’Ivoire'}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1D2D44]">
              {isFr ? 'Engagements environnementaux' : 'Environmental Stewardship'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#1D2D44]/80 leading-relaxed list-disc pl-5">
              <li>
                {isFr
                  ? 'Valorisation énergétique des coques de graines de coton en biomasse sur le site de Kong.'
                  : 'Cottonseed hull biomass energy recovery deployed at the Kong ginning facility.'}
              </li>
              <li>
                {isFr
                  ? 'Réduction de 32 % des traitements chimiques grâce aux bio-intrants et seuils d’intervention ciblés.'
                  : '32% reduction in synthetic pesticide load via biological pest scouting and thresholds.'}
              </li>
              <li>
                {isFr
                  ? 'Rotation coton-maïs-soja encouragée pour préserver la fertilité organique des sols.'
                  : 'Structured cotton-maize-soy crop rotation protecting northern soil organic matter.'}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
