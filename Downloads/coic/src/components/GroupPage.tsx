import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { CampaignMetrics, Locale } from '../types/cms';
import { MediaFrame } from './MediaFrame';

interface GroupPageProps {
  locale: Locale;
  metrics: CampaignMetrics;
}

interface SiteNode {
  id: string;
  name: string;
  x: number;
  y: number;
  typeFr: string;
  typeEn: string;
  region: string;
  capacityFr: string;
  capacityEn: string;
  roleFr: string;
  roleEn: string;
}

const SITES: SiteNode[] = [
  {
    id: 'korhogo',
    name: 'Korhogo',
    x: 158,
    y: 88,
    typeFr: 'Siège Industriel & Usine N°1',
    typeEn: 'Industrial HQ & Ginning Plant #1',
    region: 'Poro',
    capacityFr: '52 000 t coton-graine / an · Laboratoire HVI Central',
    capacityEn: '52,000 MT seed-cotton / yr · Central HVI Lab',
    roleFr: 'Direction des opérations Nord, encadrement agronomique, magasin central d’intrants et classement fibre.',
    roleEn: 'Northern operations HQ, agronomic advisory center, central input warehouse, and lint classing lab.',
  },
  {
    id: 'mbengue',
    name: 'M’Bengué',
    x: 185,
    y: 52,
    typeFr: 'Usine d’Égrenage N°3',
    typeEn: 'Ginning Plant #3',
    region: 'Poro Nord',
    capacityFr: '34 000 t coton-graine / an',
    capacityEn: '34,000 MT seed-cotton / yr',
    roleFr: 'Collecte transfrontalière Nord et égrenage haute efficacité des bassins du Haut-Poro.',
    roleEn: 'Northern basin intake and high-efficiency ginning for Upper Poro cooperatives.',
  },
  {
    id: 'kong',
    name: 'Kong',
    x: 245,
    y: 78,
    typeFr: 'Usine d’Égrenage N°4',
    typeEn: 'Ginning Plant #4',
    region: 'Tchologo',
    capacityFr: '28 000 t coton-graine / an',
    capacityEn: '28,000 MT seed-cotton / yr',
    roleFr: 'Couverture de la zone Est cotonnière et valorisation biomasse des coques de graines.',
    roleEn: 'Eastern cotton zone processing and cottonseed hull biomass recovery unit.',
  },
  {
    id: 'dikodougou',
    name: 'Dikodougou',
    x: 142,
    y: 126,
    typeFr: 'Usine d’Égrenage N°2',
    typeEn: 'Ginning Plant #2',
    region: 'Poro Sud',
    capacityFr: '36 000 t coton-graine / an',
    capacityEn: '36,000 MT seed-cotton / yr',
    roleFr: 'Égrenage continu 24/7 et station de délintage des semences certifiées.',
    roleEn: '24/7 continuous ginning line and certified planting seed delinting station.',
  },
  {
    id: 'abidjan',
    name: 'Abidjan Plateau & Yopougon',
    x: 212,
    y: 332,
    typeFr: 'Direction Générale, Uniwax (72,29 %) & Port Export',
    typeEn: 'Executive HQ, Uniwax Mill (72.29%) & Export Port',
    region: 'District Autonome d’Abidjan',
    capacityFr: 'Transformation textile Uniwax + Embarquement FOB/CIF',
    capacityEn: 'Uniwax Textile Manufacturing + FOB/CIF Container Terminal',
    roleFr: 'Pilotage financier, contrats négoce export, usine textile Uniwax à Yopougon et port d’expédition.',
    roleEn: 'Corporate finance, global lint export desk, Uniwax Yopougon mill, and maritime loading.',
  },
  {
    id: 'sanpedro',
    name: 'San-Pédro',
    x: 92,
    y: 356,
    typeFr: 'Corridor Maritime Secondaire',
    typeEn: 'Secondary Maritime Export Corridor',
    region: 'Bas-Sassandra',
    capacityFr: 'Terminal conteneurs Ouest',
    capacityEn: 'Western container terminal',
    roleFr: 'Point de délestage logistique pour les expéditions export en haute saison.',
    roleEn: 'Peak-season maritime export overflow terminal.',
  },
];

export function GroupPage({ locale, metrics }: GroupPageProps) {
  const [selectedSiteId, setSelectedSiteId] = useState<string>('korhogo');
  const activeSite = SITES.find((s) => s.id === selectedSiteId) ?? SITES[0];
  const isFr = locale === 'fr';

  const milestones = isFr
    ? [
        {
          year: '2015',
          title: 'Ancrage territorial dans le Grand Nord',
          desc: 'Structuration du réseau de coopératives autour de Korhogo et mise en place du modèle d’encadrement rapproché.',
        },
        {
          year: '2019–2023',
          title: 'Déploiement des 4 usines d’égrenage',
          desc: 'Mise en service successive des sites de Korhogo, Dikodougou, M’Bengué et Kong portant la capacité industrielle à plus de 150 000 tonnes.',
        },
        {
          year: '2024–2025',
          title: 'Certification HVI et extension logistique',
          desc: 'Modernisation du laboratoire de classement fibre et réhabilitation de plus de 1 400 km de pistes cotonnières.',
        },
        {
          year: 'Sept. 2026',
          title: 'Acquisition majoritaire d’Uniwax (72,29 %)',
          desc: 'Création du premier groupe agro-industriel intégré ivoirien « de la graine au textile ».',
        },
      ]
    : [
        {
          year: '2015',
          title: 'Northern Cooperative Foundation',
          desc: 'Establishment of partner farmer cooperative networks around Korhogo with field agronomy coaching.',
        },
        {
          year: '2019–2023',
          title: 'Four-Plant Industrial Expansion',
          desc: 'Sequential commissioning of Korhogo, Dikodougou, M’Bengué, and Kong ginning plants exceeding 150,000 MT capacity.',
        },
        {
          year: '2024–2025',
          title: 'HVI Classing & Rural Logistics',
          desc: 'Automated HVI lint laboratory deployment and rehabilitation of over 1,400 km of rural feeder roads.',
        },
        {
          year: 'Sept. 2026',
          title: 'Majority Acquisition of Uniwax (72.29%)',
          desc: 'Creation of Côte d’Ivoire’s flagship vertically integrated group from cottonseed to finished textile.',
        },
      ];

  const governanceBoard = isFr
    ? [
        { name: 'M. Koffi N’Guessan', role: 'Président du Conseil d’Administration', committee: 'Stratégie & Intégration Textile' },
        { name: 'Mme Aminata Coulibaly', role: 'Directrice Générale', committee: 'Direction Exécutive & Opérations' },
        { name: 'M. Seydou Bamba', role: 'Directeur Industriel & Agronomie', committee: 'Pôle Korhogo — 4 Usines' },
        { name: 'M. Jean-Luc Yao', role: 'Directeur Financier & Export', committee: 'Audit, Risques & Négoce' },
      ]
    : [
        { name: 'Mr. Koffi N’Guessan', role: 'Chairman of the Board', committee: 'Strategy & Textile Integration' },
        { name: 'Ms. Aminata Coulibaly', role: 'Chief Executive Officer', committee: 'Executive Management & Operations' },
        { name: 'Mr. Seydou Bamba', role: 'VP Industrial & Agronomy', committee: 'Korhogo Hub — 4 Ginning Plants' },
        { name: 'Mr. Jean-Luc Yao', role: 'Chief Financial & Export Officer', committee: 'Audit, Risk & Global Trading' },
      ];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'LE GROUPE COIC SA' : 'THE GROUP COIC SA'}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44] max-w-3xl">
            {isFr
              ? 'Un champion agro-industriel enraciné en Côte d’Ivoire'
              : 'An integrated agro-industrial leader rooted in Côte d’Ivoire'}
          </h1>
          <p className="mt-4 text-base text-[#1D2D44]/75 max-w-2xl leading-relaxed">
            {isFr
              ? `Membre actif d’Intercoton et de l’APROCOT-CI, COIC SA réunit ${new Intl.NumberFormat('fr-FR').format(metrics.producersCount)} producteurs partenaires et transforme localement la richesse cotonnière nationale.`
              : `An active member of Intercoton and APROCOT-CI, COIC SA partners with ${new Intl.NumberFormat('en-US').format(metrics.producersCount)} cotton farmers to drive industrial value in Côte d’Ivoire.`}
          </p>
        </div>
      </section>

      {/* Chairman's Message (Editorial Drop-Cap & Portrait) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] border border-[#E2E7E4] overflow-hidden">
              <MediaFrame
                imageKey="chairman"
                alt="M. Koffi N’Guessan — Président du Conseil d’Administration de COIC SA"
                caption={
                  isFr
                    ? 'Fig. 1 — M. Koffi N’Guessan, Président du Conseil d’Administration, Abidjan.'
                    : 'Fig. 1 — Mr. Koffi N’Guessan, Chairman of the Board, Abidjan.'
                }
              />
            </div>
          </div>

          <div className="lg:col-span-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
              {isFr ? 'MOT DU PRÉSIDENT' : 'CHAIRMAN’S MESSAGE'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
              {isFr
                ? '« Bâtir une souveraineté cotonnière et textile durable »'
                : '“Building lasting cotton and textile sovereignty”'}
            </h2>

            <div className="mt-6 py-5 border-t border-b border-[#E2E7E4]">
              <p className="font-display text-lg italic text-[#1B4332] leading-relaxed">
                {isFr
                  ? '« Notre responsabilité dépasse l’égrenage industriel : elle commence dans chaque parcelle du Nord et se prolonge désormais jusqu’aux métiers à tisser d’Abidjan. »'
                  : '“Our responsibility goes far beyond industrial ginning: it starts on every northern family farm and now extends directly to our textile looms in Abidjan.”'}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-base text-[#1D2D44]/85 leading-[1.75]">
              <p className="first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-[#1B4332] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                {isFr
                  ? 'Depuis sa création, la Compagnie Ivoirienne de Coton s’est donné pour mission de sécuriser le revenu des producteurs du Poro, du Tchologo et de la Bagoué tout en hissant la fibre ivoirienne aux meilleurs standards internationaux.'
                  : 'Since its founding, Compagnie Ivoirienne de Coton has pursued a dual mission: securing sustainable livelihoods for farmers across Poro, Tchologo, and Bagoué while elevating Ivorian lint to top-tier international specifications.'}
              </p>
              <p>
                {isFr
                  ? 'En devenant l’actionnaire majoritaire d’Uniwax à hauteur de 72,29 % en septembre 2026, notre groupe franchit un palier historique. Cette intégration « de la graine au textile » offre à nos partenaires financiers, clients export et institutions publiques une visibilité industrielle inédite en Afrique de l’Ouest.'
                  : 'By acquiring a 72.29% majority stake in Uniwax in September 2026, our group reaches a historic milestone. This “seed-to-textile” vertical model provides our banking partners, export buyers, and public institutions with unmatched industrial resilience in West Africa.'}
              </p>
              <p className="font-display font-semibold text-[#1D2D44] pt-2">
                M. Koffi N’Guessan — {isFr ? 'Président du Conseil d’Administration' : 'Chairman of the Board'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History & Governance */}
      <section className="py-16 lg:py-20 bg-[#F5F7F6] border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
              {isFr ? 'HISTORIQUE & VISION' : 'HISTORY & VISION'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#1D2D44]">
              {isFr ? 'Une trajectoire d’investissement continu' : 'A decade of continuous industrial investment'}
            </h2>
            <div className="mt-8 border-t border-[#E2E7E4]">
              {milestones.map((m) => (
                <div key={m.year} className="py-5 border-b border-[#E2E7E4] grid grid-cols-12 gap-4">
                  <div className="col-span-3 font-mono text-sm font-medium text-[#BC6C25] tabular-nums">
                    {m.year}
                  </div>
                  <div className="col-span-9">
                    <h3 className="font-display text-base font-bold text-[#1D2D44]">{m.title}</h3>
                    <p className="mt-1 text-sm text-[#1D2D44]/75 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
              {isFr ? 'GOUVERNANCE' : 'CORPORATE GOVERNANCE'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#1D2D44]">
              {isFr ? 'Direction & comités spécialisés' : 'Executive leadership & board committees'}
            </h2>
            <div className="mt-8 bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
              {governanceBoard.map((member) => (
                <div key={member.name} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-base font-bold text-[#1D2D44]">{member.name}</p>
                    <p className="text-sm text-[#1B4332] font-semibold">{member.role}</p>
                  </div>
                  <p className="text-xs text-[#1D2D44]/65">{member.committee}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-5 bg-white border border-[#E2E7E4] text-sm text-[#1D2D44]/80 leading-relaxed">
              <strong className="text-[#1B4332]">
                {isFr ? 'Ancrage institutionnel :' : 'Institutional alignment:'}
              </strong>{' '}
              {isFr
                ? 'COIC SA siège aux collèges techniques d’Intercoton (Organisation Interprofessionnelle Agricole) et collabore avec l’APROCOT-CI et le CNRA pour la recherche variétale.'
                : 'COIC SA participates in Intercoton technical boards and partners with APROCOT-CI and CNRA on certified cottonseed research.'}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Implantation Map */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'CARTE INTERACTIVE DES IMPLANTATIONS' : 'INTERACTIVE FOOTPRINT MAP'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
            {isFr
              ? 'Du bassin cotonnier du Nord aux terminaux d’Abidjan'
              : 'From the Northern Cotton Belt to Abidjan Terminals'}
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Architectural Vector Map of Côte d'Ivoire */}
            <div className="lg:col-span-6 bg-[#F5F7F6] border border-[#E2E7E4] p-6 flex items-center justify-center">
              <svg
                viewBox="0 0 340 400"
                className="w-full max-w-sm h-auto"
                role="img"
                aria-label={isFr ? 'Carte des implantations COIC SA en Côte d’Ivoire' : 'Map of COIC SA facilities in Côte d’Ivoire'}
              >
                {/* Stylized Côte d'Ivoire geographic silhouette */}
                <path
                  d="M82,42 L155,34 L225,38 L280,58 L292,124 L276,188 L284,262 L268,324 L222,344 L154,354 L94,370 L56,348 L48,284 L62,216 L54,148 L66,86 Z"
                  fill="#FFFFFF"
                  stroke="#1B4332"
                  strokeWidth="2"
                />
                {/* Cotton belt shading */}
                <path
                  d="M66,86 L82,42 L155,34 L225,38 L280,58 L272,144 L76,144 Z"
                  fill="#1B4332"
                  fillOpacity="0.08"
                />
                {/* Corridor rail/road line Korhogo -> Abidjan */}
                <line
                  x1="158"
                  y1="88"
                  x2="212"
                  y2="332"
                  stroke="#BC6C25"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                />
                <line
                  x1="142"
                  y1="126"
                  x2="92"
                  y2="356"
                  stroke="#1D2D44"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  strokeDasharray="3 3"
                />
                <text x="160" y="25" fontSize="9" fill="#1B4332" fontWeight="600" textAnchor="middle">
                  {isFr ? 'BASSIN COTONNIER NORD' : 'NORTHERN COTTON BELT'}
                </text>

                {SITES.map((site) => {
                  const selected = site.id === activeSite.id;
                  return (
                    <g
                      key={site.id}
                      onClick={() => setSelectedSiteId(site.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedSiteId(site.id);
                      }}
                    >
                      <circle
                        cx={site.x}
                        cy={site.y}
                        r={selected ? 11 : 7}
                        fill={selected ? '#BC6C25' : '#1B4332'}
                        fillOpacity={selected ? 0.25 : 0.15}
                      />
                      <circle
                        cx={site.x}
                        cy={site.y}
                        r={selected ? 6 : 4.5}
                        fill={selected ? '#BC6C25' : '#1B4332'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text
                        x={site.x + (site.x > 220 ? -10 : 10)}
                        y={site.y + 3}
                        fontSize="10"
                        fontWeight={selected ? '700' : '600'}
                        fill={selected ? '#BC6C25' : '#1D2D44'}
                        textAnchor={site.x > 220 ? 'end' : 'start'}
                      >
                        {site.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Site selector list & Active details */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SITES.map((site) => (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setSelectedSiteId(site.id)}
                    className={`px-3 py-2.5 text-left text-xs font-semibold border transition-colors cursor-pointer ${
                      site.id === activeSite.id
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-white text-[#1D2D44] border-[#E2E7E4] hover:border-[#1B4332]'
                    }`}
                  >
                    {site.name}
                  </button>
                ))}
              </div>

              <div className="p-7 border border-[#E2E7E4] bg-[#F5F7F6] flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#BC6C25]">
                  <MapPin className="w-4 h-4" />
                  <span>{activeSite.region}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1D2D44]">
                  {activeSite.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#1B4332]">
                  {isFr ? activeSite.typeFr : activeSite.typeEn}
                </p>
                <div className="mt-5 pt-5 border-t border-[#E2E7E4] space-y-3 text-sm text-[#1D2D44]/85">
                  <p>
                    <span className="font-semibold text-[#1D2D44]">
                      {isFr ? 'Capacité & équipements : ' : 'Capacity & assets: '}
                    </span>
                    <span className="font-mono text-xs sm:text-sm">
                      {isFr ? activeSite.capacityFr : activeSite.capacityEn}
                    </span>
                  </p>
                  <p className="leading-relaxed">{isFr ? activeSite.roleFr : activeSite.roleEn}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
