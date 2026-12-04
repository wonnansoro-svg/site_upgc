import { Download } from 'lucide-react';
import { CampaignMetrics, Locale } from '../types/cms';
import { MediaFrame } from './MediaFrame';
import { getRoutePath } from '../lib/routes';

interface ValueChainPageProps {
  locale: Locale;
  metrics: CampaignMetrics;
  onNavigate: (path: string) => void;
}

export function ValueChainPage({ locale, metrics, onNavigate }: ValueChainPageProps) {
  const isFr = locale === 'fr';

  const plants = [
    { name: 'Korhogo (Usine N°1)', region: 'Poro', saws: '3 × 158 scies', capacity: '52 000 MT', specialty: isFr ? 'Labo HVI Central & Pressage Export' : 'Central HVI Lab & Export Baling' },
    { name: 'Dikodougou (Usine N°2)', region: 'Poro Sud', saws: '2 × 158 scies', capacity: '36 000 MT', specialty: isFr ? 'Station Délintage Semences' : 'Seed Delinting Unit' },
    { name: 'M’Bengué (Usine N°3)', region: 'Poro Nord', saws: '2 × 141 scies', capacity: '34 000 MT', specialty: isFr ? 'Égrenage Haute Densité' : 'High-Density Ginning' },
    { name: 'Kong (Usine N°4)', region: 'Tchologo', saws: '2 × 128 scies', capacity: '28 000 MT', specialty: isFr ? 'Valorisation Coques Biomasse' : 'Biomass Hull Recovery' },
  ];

  const hviSpecs = [
    { param: isFr ? 'Grades principaux (Standard Côte d’Ivoire)' : 'Primary Grades (Côte d’Ivoire Standard)', value: 'BEMA · KABA · LAMA (Strict Middling / Middling)' },
    { param: isFr ? 'Longueur de soie (UHML)' : 'Staple Length (UHML)', value: '1-1/8" — 1-5/32" (28.6 — 29.4 mm)' },
    { param: 'Micronaire', value: '3.8 — 4.4' },
    { param: isFr ? 'Ténacité (Strength HVI)' : 'Fiber Strength (HVI)', value: '29.5 — 31.8 g/tex' },
    { param: isFr ? 'Taux d’humidité max.' : 'Max Moisture Regain', value: '≤ 8.5%' },
    { param: isFr ? 'Conditionnement balles' : 'Bale Packaging', value: isFr ? '227 kg (± 5 kg) · Toile coton/jute & feuillards acier' : '227 kg (± 5 kg) · Contamination-free wrap & steel straps' },
    { param: isFr ? 'Graine de coton (Sous-produit)' : 'Cottonseed (By-product)', value: isFr ? 'Teneur en huile 18,5 % · Trituration & alimentation animale' : '18.5% oil content · Crushing & livestock feed' },
  ];

  return (
    <div>
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'CHAÎNE DE VALEUR COTON' : 'COTTON VALUE CHAIN'}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44] max-w-3xl">
            {isFr
              ? 'Maîtrise agronomique, puissance industrielle et qualité export HVI'
              : 'Agronomic stewardship, industrial ginning scale, and HVI export quality'}
          </h1>
        </div>
      </section>

      {/* Stage 1 & 2: Agronomy & Logistics */}
      <section className="py-16 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 min-h-[280px]">
            <MediaFrame
              imageKey="agronomy"
              alt={isFr ? 'Encadrement agronomique dans un champ de coton à Korhogo' : 'Agronomist coaching a farmer in Korhogo'}
              className="w-full h-full object-cover border border-[#E2E7E4]"
              caption={
                isFr
                  ? 'Fig. 2 — Suivi parcellaire et itinéraire technique auprès des producteurs du Poro.'
                  : 'Fig. 2 — Field agronomy inspection with partner growers in the Poro region.'
              }
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div>
              <span className="font-mono text-sm font-medium text-[#BC6C25]">01.</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#1D2D44]">
                {isFr ? 'Encadrement agricole & Semences certifiées' : 'Agronomic Coaching & Certified Seeds'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#1D2D44]/80 leading-relaxed">
                {isFr
                  ? `Nos 165 conseillers agricoles accompagnent ${new Intl.NumberFormat('fr-FR').format(metrics.producersCount)} exploitations de la préparation des sols jusqu’à la récolte : distribution de semences délintées, lutte biologique intégrée et préfinancement sécurisé des intrants.`
                  : `Our 165 field advisors support ${new Intl.NumberFormat('en-US').format(metrics.producersCount)} family farms from soil preparation to harvest: delinted certified seeds, integrated pest management, and zero-markup input credit.`}
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E7E4]">
              <span className="font-mono text-sm font-medium text-[#BC6C25]">02.</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#1D2D44]">
                {isFr ? 'Collecte sécurisée & Logistique rurale' : 'Secured Collection & Rural Logistics'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#1D2D44]/80 leading-relaxed">
                {isFr
                  ? `Chaque campagne débute par la réhabilitation de ${new Intl.NumberFormat('fr-FR').format(metrics.ruralTracksKm)} km de pistes cotonnières et le déploiement de 280 camions équipés de pesage certifié pour prévenir toute humidité ou contamination plastique.`
                  : `Ahead of each harvest, COIC SA grades ${new Intl.NumberFormat('en-US').format(metrics.ruralTracksKm)} km of rural feeder tracks and deploys 280 trucks with certified weighbridges to prevent moisture loss or plastic contamination.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 3: Industrial Ginning (4 Plants) */}
      <section className="py-16 bg-[#F5F7F6] border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="font-mono text-sm font-medium text-[#BC6C25]">03.</span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
                {isFr ? 'Égrenage industriel sur 4 usines' : 'Industrial Ginning Across 4 Plants'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#1D2D44]/80 leading-relaxed">
                {isFr
                  ? `Dotées de lignes Lummus haute capacité, nos quatre unités affichent un rendement moyen à l’égrenage de ${metrics.ginningOutturn} et pressent des balles homogènes à haute densité prêtes pour l’exportation maritime ou le tissage Uniwax.`
                  : `Equipped with high-capacity Lummus saw gin lines, our four plants achieve an average ginning outturn of ${metrics.ginningOutturn}, producing high-density export bales for global shipment or Uniwax mills.`}
              </p>
            </div>
            <div className="lg:col-span-7 min-h-[260px]">
              <MediaFrame
                imageKey="ginning"
                alt={isFr ? 'Ligne d’égrenage et presse à balles COIC SA' : 'COIC SA ginning line and hydraulic baling press'}
                className="w-full h-full object-cover border border-[#E2E7E4]"
              />
            </div>
          </div>

          <div className="mt-10 bg-white border border-[#E2E7E4] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7E4] bg-[#F5F7F6] text-xs font-display font-semibold text-[#1D2D44]">
                  <th className="py-3.5 px-5">{isFr ? 'Unité Industrielle' : 'Plant Site'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Région' : 'Region'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Équipement' : 'Configuration'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Capacité Annuelle' : 'Annual Capacity'}</th>
                  <th className="py-3.5 px-5">{isFr ? 'Spécificité' : 'Capability'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7E4] text-sm">
                {plants.map((p) => (
                  <tr key={p.name}>
                    <td className="py-3.5 px-5 font-semibold text-[#1B4332]">{p.name}</td>
                    <td className="py-3.5 px-5 text-[#1D2D44]/80">{p.region}</td>
                    <td className="py-3.5 px-5 font-mono text-xs tabular-nums">{p.saws}</td>
                    <td className="py-3.5 px-5 font-mono font-medium text-[#1D2D44] tabular-nums">{p.capacity}</td>
                    <td className="py-3.5 px-5 text-[#1D2D44]/80">{p.specialty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Stage 4: Commercialization & Technical Fiber Specs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] border border-[#E2E7E4] overflow-hidden">
              <MediaFrame
                imageKey="fiber"
                alt={isFr ? 'Contrôle qualité fibre de coton et graines au laboratoire' : 'Cotton lint fiber and cottonseed HVI inspection'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`/api/documents/doc-fiche-fibre-hvi/download?lang=${locale}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{isFr ? 'Télécharger Fiche Technique HVI (PDF)' : 'Download HVI Technical Sheet (PDF)'}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate(`${getRoutePath('pro', locale)}?tab=export`)}
                className="inline-flex items-center px-5 py-3 text-sm font-display font-semibold text-[#BC6C25] border border-[#BC6C25] hover:bg-[#BC6C25] hover:text-white transition-colors cursor-pointer"
              >
                {isFr ? 'Demander une cotation' : 'Request Export Quote'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-sm font-medium text-[#BC6C25]">04.</span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
              {isFr ? 'Spécifications techniques fibre & graine' : 'Commercialization & Technical Lint/Seed Specs'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1D2D44]/75">
              {isFr
                ? 'Chaque lot exporté est accompagné de certificats de classement HVI balle par balle et d’une traçabilité portuaire FOB Abidjan / San-Pédro ou CIF destination.'
                : 'Every export parcel is certified with bale-by-bale HVI test results and shipped FOB Abidjan / San-Pédro or CIF buyer port.'}
            </p>
            <dl className="mt-6 border-t border-[#E2E7E4] divide-y divide-[#E2E7E4]">
              {hviSpecs.map((spec) => (
                <div key={spec.param} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-5 text-sm font-semibold text-[#1D2D44]">{spec.param}</dt>
                  <dd className="sm:col-span-7 font-mono text-sm text-[#1B4332] tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
