import { CmsStore } from '../src/types/cms.js';

export const INITIAL_CMS_STORE: CmsStore = {
  metrics: {
    season: '2025/2026',
    producersCount: 20841,
    ginningPlants: 4,
    uniwaxOwnership: '72,29%',
    seedCottonTons: 142600,
    fiberExportShare: '85%',
    ginningOutturn: '42,8%',
    ruralTracksKm: 1480,
    yieldKgPerHa: 1285,
    updatedAt: '2026-11-18',
  },
  news: [
    {
      id: 'news-uniwax-integration',
      slug: 'coic-consolide-integration-uniwax-filiere-textile',
      category: 'institutional',
      date: '2026-10-14',
      author: 'Direction de la Communication Institutionnelle',
      readTimeMin: 4,
      imageKey: 'uniwax',
      titleFr: 'Intégration verticale : COIC SA finalise le contrôle majoritaire d’Uniwax à hauteur de 72,29 %',
      titleEn: 'Vertical Integration: COIC SA Completes 72.29% Majority Acquisition of Uniwax',
      summaryFr:
        'Depuis septembre 2026, la Compagnie Ivoirienne de Coton opère un modèle intégré inédit en Afrique de l’Ouest, reliant directement les bassins cotonniers du Nord aux lignes d’impression textile d’Abidjan.',
      summaryEn:
        'Since September 2026, Compagnie Ivoirienne de Coton has operated a pioneering vertically integrated model in West Africa, linking northern cotton belts directly to Abidjan textile mills.',
      bodyFr:
        'L’acquisition de 72,29 % du capital d’Uniwax en septembre 2026 marque un tournant structurel pour l’agro-industrie ivoirienne. En sécurisant l’approvisionnement en fibre certifiée de premier grade auprès de ses quatre usines d’égrenage de Korhogo, Dikodougou, M’Bengué et Kong, COIC SA garantit une traçabilité intégrale de la graine au tissu fini.\n\nCette synergie industrielle permet d’accroître la part de valeur ajoutée transformée localement, de stabiliser les débouchés pour nos 20 841 producteurs partenaires et de positionner le label textile ivoirien sur les marchés régionaux UEMOA/CEDEAO et internationaux.',
      bodyEn:
        'The acquisition of a 72.29% equity stake in Uniwax in September 2026 marks a structural milestone for Ivorian agribusiness. By securing certified first-grade cotton lint directly from its four ginning plants in Korhogo, Dikodougou, M’Bengué, and Kong, COIC SA guarantees end-to-end traceability from seed to finished fabric.\n\nThis industrial synergy increases domestic value addition, stabilizes off-take demand for our 20,841 partner farmers, and strengthens Ivorian textile competitiveness across ECOWAS and international markets.',
    },
    {
      id: 'news-campagne-2026',
      slug: 'ouverture-campagne-egrenage-2025-2026-korhogo',
      category: 'industrial',
      date: '2026-11-05',
      author: 'Direction Industrielle — Pôle Korhogo',
      readTimeMin: 3,
      imageKey: 'ginning',
      titleFr: 'Lancement de la campagne d’égrenage 2025/2026 sur les quatre sites industriels du Nord',
      titleEn: 'Launch of the 2025/2026 Ginning Campaign Across Four Northern Industrial Plants',
      summaryFr:
        'Modernisation des lignes de nettoyage haute capacité et déploiement de capteurs HVI pour garantir une fibre homogène aux standards internationaux.',
      summaryEn:
        'High-capacity lint cleaning upgrades and HVI laboratory testing deployed to ensure consistent export-grade cotton fiber.',
      bodyFr:
        'Les quatre usines d’égrenage de COIC SA ont démarré simultanément les opérations de réception du coton-graine et de pressage des balles. Grâce aux investissements réalisés durant l’intersaison sur les systèmes de dépoussiérage, de régulation hygrométrique et de classification HVI (High Volume Instrument), le taux d’égrenage moyen atteint 42,8 %.\n\nLa logistique de collecte mobilise plus de 280 camions affrétés sur 1 480 km de pistes rurales réhabilitées afin d’assurer un enlèvement rapide auprès des coopératives.',
      bodyEn:
        'All four COIC SA ginning facilities have commenced seed-cotton intake and baling operations. Following inter-season investments in dust extraction, moisture conditioning, and HVI (High Volume Instrument) classification lines, average ginning outturn stands at 42.8%.\n\nCollection logistics mobilize over 280 contracted trucks across 1,480 km of rehabilitated rural feeder roads to ensure timely evacuation from farmer cooperatives.',
    },
    {
      id: 'news-rse-intrants-biologiques',
      slug: 'programme-rse-accompagnement-agronomique-20841-producteurs',
      category: 'rse',
      date: '2026-09-22',
      author: 'Direction Agronomique & Développement Durable',
      readTimeMin: 5,
      imageKey: 'agronomy',
      titleFr: 'Programme Agro-Écologie 2026 : 45 000 hectares sous itinéraire technique durable et semences certifiées',
      titleEn: '2026 Agro-Ecology Program: 45,000 Hectares Under Sustainable Practices and Certified Seeds',
      summaryFr:
        'Bilan de la campagne d’encadrement rapproché menée par nos 165 conseillers agricoles auprès des sociétés coopératives du Poro, du Tchologo et de la Bagoué.',
      summaryEn:
        'Field review of close agronomic coaching delivered by 165 field advisors across Poro, Tchologo, and Bagoué cooperatives.',
      bodyFr:
        'L’engagement RSE de COIC SA repose sur la prospérité durable des exploitations familiales. Au cours de la campagne, 20 841 producteurs ont bénéficié de semences délintées traitées, de formations sur la lutte biologique intégrée contre les jassides et d’un préfinancement d’intrants sans majoration financière.\n\nEn parallèle, 18 forages hydrauliques villageois et 6 centres de santé ruraux ont été cofinancés dans les zones de Korhogo et Dikodougou.',
      bodyEn:
        'COIC SA’s CSR commitment centers on the long-term prosperity of family farms. During the current season, 20,841 growers received treated delinted seeds, integrated pest management training against jassids, and zero-markup input pre-financing.\n\nAlongside agricultural support, 18 solar village boreholes and 6 rural health posts were co-financed across Korhogo and Dikodougou.',
    },
    {
      id: 'news-intercoton-qualite',
      slug: 'norme-export-intercoton-classement-fibre-ivoire',
      category: 'press',
      date: '2026-08-30',
      author: 'Direction Commerciale & Export',
      readTimeMin: 3,
      imageKey: 'fiber',
      titleFr: 'COIC SA confirme le classement de 91 % de sa production en grades supérieurs à l’export',
      titleEn: 'COIC SA Confirms 91% of Export Fiber Output Classified in Premium Grades',
      summaryFr:
        'Les résultats du laboratoire central de classement valident la constance de longueur de soie (1-1/8" à 1-5/32") destinée aux filatures d’Asie et d’Europe.',
      summaryEn:
        'Central classing laboratory audits validate staple length consistency (1-1/8" to 1-5/32") for Asian and European spinning mills.',
      bodyFr:
        'En coordination avec Intercoton et l’APROCOT-CI, le laboratoire de classement de COIC SA publie des paramètres HVI conformes aux exigences des principaux négociants internationaux : micronaire compris entre 3,8 et 4,4, ténacité moyenne de 30,2 g/tex et faible taux d’impuretés.\n\nLes embarquements via le Port Autonome d’Abidjan et le Port de San-Pédro assurent une continuité d’expédition tout au long de l’année.',
      bodyEn:
        'In coordination with Intercoton and APROCOT-CI, COIC SA’s central classing lab reports HVI parameters meeting Tier-1 international merchant benchmarks: micronaire between 3.8 and 4.4, average strength of 30.2 g/tex, and low trash content.\n\nContainerized shipments through the Ports of Abidjan and San-Pédro ensure reliable year-round export execution.',
    },
  ],
  tenders: [
    {
      id: 'ao-2026-014',
      reference: 'AO-COIC-2026-014',
      category: 'industrial',
      status: 'open',
      publishedAt: '2026-11-10',
      deadline: '2026-12-28',
      location: 'Korhogo & Dikodougou',
      budgetRange: '420 M FCFA',
      titleFr: 'Fourniture et installation de groupes électrogènes industriels 1 250 kVA pour les usines d’égrenage',
      titleEn: 'Supply and Commissioning of 1,250 kVA Industrial Generators for Ginning Plants',
      descriptionFr:
        'Appel d’offres ouvert international portant sur l’acquisition, le transport, l’installation et la mise en service de deux groupes électrogènes synchronisés destinés aux sites de Korhogo et Dikodougou.',
      descriptionEn:
        'International open tender for procurement, delivery, installation, and commissioning of two synchronized diesel generator sets for the Korhogo and Dikodougou ginning sites.',
      documentTitleFr: 'Dossier d’Appel d’Offres AO-COIC-2026-014 (Cahier Technique)',
      documentTitleEn: 'Tender Dossier AO-COIC-2026-014 (Technical Specifications)',
    },
    {
      id: 'ao-2026-015',
      reference: 'AO-COIC-2026-015',
      category: 'logistics',
      status: 'open',
      publishedAt: '2026-11-15',
      deadline: '2026-12-22',
      location: 'Nord Côte d’Ivoire → Port d’Abidjan',
      budgetRange: 'Accord-cadre annuel',
      titleFr: 'Prestation de transport routier de balles de fibre de coton vers le Port Autonome d’Abidjan',
      titleEn: 'Road Haulage Services for Cotton Lint Bales to the Port of Abidjan',
      descriptionFr:
        'Sélection de transporteurs agréés disposant de plateaux semi-remorques bâchés et d’un suivi GPS pour l’évacuation sécurisée de 55 000 tonnes de fibre conditionnée en balles de 227 kg.',
      descriptionEn:
        'Pre-qualification and contracting of licensed hauliers equipped with tarpaulin flatbed trailers and GPS tracking for transporting 55,000 MT of 227 kg cotton bales.',
      documentTitleFr: 'Cahier des Clauses Logistiques AO-COIC-2026-015',
      documentTitleEn: 'Logistics Tender Terms AO-COIC-2026-015',
    },
    {
      id: 'ao-2026-016',
      reference: 'AO-COIC-2026-016',
      category: 'inputs',
      status: 'open',
      publishedAt: '2026-11-20',
      deadline: '2027-01-12',
      location: 'Korhogo (Magasin Central)',
      budgetRange: '1,15 Md FCFA',
      titleFr: 'Acquisition de feuillards métalliques, toiles de jute et sacs polypropylène pour la campagne 2026/2027',
      titleEn: 'Procurement of Steel Strapping, Burlap Wraps, and Polypropylene Bags (2026/2027)',
      descriptionFr:
        'Fourniture d’emballages conformes aux normes d’exportation maritime sans contamination plastique pour le conditionnement des balles de fibre et des graines de coton.',
      descriptionEn:
        'Supply of export-compliant contamination-free baling wraps, high-tensile steel straps, and woven polypropylene bags for lint and cottonseed.',
      documentTitleFr: 'Dossier Emballages Industriels AO-COIC-2026-016',
      documentTitleEn: 'Industrial Packaging Dossier AO-COIC-2026-016',
    },
    {
      id: 'ao-2026-011',
      reference: 'AO-COIC-2026-011',
      category: 'services',
      status: 'closed',
      publishedAt: '2026-09-02',
      deadline: '2026-10-15',
      location: 'Abidjan Plateau & Korhogo',
      budgetRange: 'Attribué',
      titleFr: 'Audit environnemental et bilan carbone des quatre unités industrielles et de la chaîne logistique',
      titleEn: 'Environmental Audit and Carbon Footprint Assessment of Four Ginning Plants',
      descriptionFr:
        'Mission de diagnostic énergétique, mesure des émissions Scope 1 & 2 et plan de transition biomasse valorisant les coques de graines de coton.',
      descriptionEn:
        'Energy audit, Scope 1 & 2 emissions baseline, and biomass transition roadmap utilizing cottonseed hulls.',
      documentTitleFr: 'Avis d’Attribution AO-COIC-2026-011',
      documentTitleEn: 'Award Notice AO-COIC-2026-011',
    },
  ],
  jobs: [
    {
      id: 'job-agro-01',
      reference: 'RH-COIC-2026-08',
      department: 'Direction Agronomique',
      location: 'Korhogo (Région du Poro)',
      contractType: 'CDI',
      publishedAt: '2026-11-12',
      deadline: '2026-12-30',
      status: 'open',
      titleFr: 'Ingénieur Agronome Chef de Zone — Encadrement Producteurs & Intrants',
      titleEn: 'Senior Agronomist Zone Manager — Grower Support & Inputs',
      descriptionFr:
        'Superviser une équipe de 22 conseillers agricoles couvrant 3 800 producteurs de coton, piloter les parcelles de démonstration agro-écologiques et suivre la distribution des intrants certifiés.',
      descriptionEn:
        'Lead a team of 22 field advisors supporting 3,800 cotton farmers, oversee agro-ecological demonstration plots, and manage certified input distribution.',
      requirementsFr: [
        'Diplôme d’Ingénieur Agronome (INP-HB ou équivalent)',
        '5 ans minimum d’expérience en cultures industrielles en Afrique de l’Ouest',
        'Maîtrise des outils SIG et suivi parcellaire mobile',
      ],
      requirementsEn: [
        'MSc / Engineering degree in Agronomy',
        'Minimum 5 years of field experience in West African cash crops',
        'Proficiency in GIS tools and digital farm-monitoring systems',
      ],
    },
    {
      id: 'job-ind-02',
      reference: 'RH-COIC-2026-09',
      department: 'Direction Industrielle',
      location: 'Dikodougou (Usine N°2)',
      contractType: 'CDI',
      publishedAt: '2026-11-16',
      deadline: '2027-01-10',
      status: 'open',
      titleFr: 'Chef de Quart Maintenance Électromécanique — Égrenage Haute Capacité',
      titleEn: 'Electromechanical Maintenance Shift Lead — High-Capacity Ginning',
      descriptionFr:
        'Assurer la disponibilité opérationnelle des égreneuses à scies, nettoyeurs de fibre et presses hydrauliques en régime continu 24/7 durant la campagne.',
      descriptionEn:
        'Ensure 24/7 operational reliability of saw gin stands, lint cleaners, and hydraulic baling presses throughout the ginning season.',
      requirementsFr: [
        'Ingénieur ou Technicien Supérieur en Électromécanique / Automatisme',
        'Expérience confirmée en maintenance préventive industrielle et GMAO',
        'Sensibilisation stricte aux normes HSE',
      ],
      requirementsEn: [
        'Degree in Electromechanical Engineering or Industrial Automation',
        'Proven track record in preventive industrial maintenance and CMMS',
        'Strong commitment to HSE compliance',
      ],
    },
    {
      id: 'job-exp-03',
      reference: 'RH-COIC-2026-10',
      department: 'Direction Commerciale & Export',
      location: 'Abidjan Plateau',
      contractType: 'CDI',
      publishedAt: '2026-11-19',
      deadline: '2027-01-15',
      status: 'open',
      titleFr: 'Chargé(e) d’Exécution Contrats Export & Logistique Maritime',
      titleEn: 'Export Contract Execution & Maritime Logistics Officer',
      descriptionFr:
        'Gérer l’exécution documentaire des contrats FOB/CIF de fibre de coton (crédits documentaires, connaissements, certificats phytosanitaires et HVI) avec les négociants internationaux.',
      descriptionEn:
        'Manage documentary execution of FOB/CIF cotton lint contracts (letters of credit, bills of lading, phytosanitary and HVI certificates) with global merchants.',
      requirementsFr: [
        'Master en Commerce International, Transport Maritime ou Finance Négoce',
        'Bilingue Français / Anglais indispensable à l’écrit et à l’oral',
        'Expérience de 3 ans sur le corridor Port d’Abidjan / négoce agricole',
      ],
      requirementsEn: [
        'Master’s degree in International Trade, Maritime Logistics, or Commodity Finance',
        'Full professional fluency in French and English',
        '3+ years experience in soft commodity export documentation',
      ],
    },
  ],
  documents: [
    {
      id: 'doc-plaquette-2026',
      category: 'institutional',
      titleFr: 'Plaquette Institutionnelle Groupe COIC SA — Édition 2026',
      titleEn: 'COIC SA Group Corporate Brochure — 2026 Edition',
      descriptionFr:
        'Présentation complète de la gouvernance, de l’outil industriel (4 usines), des chiffres de campagne et de l’intégration stratégique avec Uniwax.',
      descriptionEn:
        'Comprehensive overview of governance, 4 ginning plants, seasonal performance, and the Uniwax vertical textile integration.',
      updatedAt: '2026-10-20',
      pages: 24,
      fileSizeLabel: 'PDF · 1,8 Mo',
    },
    {
      id: 'doc-fiche-fibre-hvi',
      category: 'technical',
      titleFr: 'Fiche Technique Fibre de Coton Ivoirienne — Standards HVI & Grades Export',
      titleEn: 'Ivorian Cotton Lint Technical Datasheet — HVI Standards & Export Grades',
      descriptionFr:
        'Spécifications officielles pour négociants et filatures : longueur de soie, micronaire, ténacité, humidité, conditionnement balles 227 kg et Incoterms FOB/CIF.',
      descriptionEn:
        'Official specifications for merchants and spinners: staple length, micronaire, strength, moisture regain, 227 kg bale specs, and FOB/CIF terms.',
      updatedAt: '2026-11-02',
      pages: 8,
      fileSizeLabel: 'PDF · 640 Ko',
    },
    {
      id: 'doc-rapport-rse-2026',
      category: 'rse',
      titleFr: 'Rapport Développement Durable & Impact Producteurs (20 841 Exploitations)',
      titleEn: 'Sustainability & Farmer Impact Report (20,841 Partner Farms)',
      descriptionFr:
        'Indicateurs socio-économiques vérifiés, accès à l’eau potable, pistes rurales réhabilitées et transition énergétique biomasse.',
      descriptionEn:
        'Verified socio-economic indicators, clean water infrastructure, rural feeder road rehabilitation, and biomass energy transition.',
      updatedAt: '2026-11-14',
      pages: 32,
      fileSizeLabel: 'PDF · 2,4 Mo',
    },
  ],
  submissions: [
    {
      id: 'sub-demo-1',
      referenceCode: 'EXP-2026-8412',
      type: 'export',
      routedEmail: 'export@coic-sa.ci',
      senderName: 'Henrik Lindqvist',
      senderEmail: 'hlindqvist@nordic-cotton.example',
      organization: 'Nordic Cotton Trading AG',
      subject: 'Cotation FOB Abidjan — 2 500 MT Grade BEMA/KABA',
      details: {
        grade: 'BEMA / KABA (Middling / Strict Middling)',
        quantityTons: '2500',
        incoterm: 'FOB Abidjan',
        shipmentWindow: 'Q1 2027',
      },
      createdAt: '2026-11-17T09:42:00Z',
    },
  ],
};
