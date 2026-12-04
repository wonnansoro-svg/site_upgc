import { Locale } from '../types/cms';
import { PageKey } from './routes';

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      group: string;
      valueChain: string;
      textile: string;
      rse: string;
      pro: string;
      primaryCta: string;
    };
    ribbon: {
      hq: string;
      seasonLabel: string;
      news: string;
      cms: string;
    };
    seo: Record<PageKey, { title: string; description: string }>;
    home: {
      kicker: string;
      heroTitle: string;
      heroSubtitle: string;
      heroPrimaryCta: string;
      heroSecondaryCta: string;
      heroFigureCaption: string;
      kpiTitle: string;
      kpiLabels: {
        producers: string;
        producersSub: string;
        plants: string;
        plantsSub: string;
        uniwax: string;
        uniwaxSub: string;
        volume: string;
        volumeSub: string;
      };
      chainKicker: string;
      chainTitle: string;
      chainDesc: string;
      chainCta: string;
      chainSteps: { num: string; title: string; summary: string; detail: string }[];
      uniwaxKicker: string;
      uniwaxTitle: string;
      uniwaxBody: string;
      uniwaxHighlights: { label: string; value: string }[];
      uniwaxCta: string;
      newsKicker: string;
      newsTitle: string;
      newsViewAll: string;
      b2bBannerTitle: string;
      b2bBannerDesc: string;
      b2bBannerPrimary: string;
      b2bBannerSecondary: string;
    };
    footer: {
      tagline: string;
      navTitle: string;
      officesTitle: string;
      korhogoLabel: string;
      korhogoAddress: string;
      abidjanLabel: string;
      abidjanAddress: string;
      portalsTitle: string;
      copyright: string;
      partnersNote: string;
    };
  }
> = {
  fr: {
    nav: {
      group: 'Le Groupe',
      valueChain: 'Chaîne de Valeur',
      textile: 'Pôle Textile',
      rse: 'Impact RSE',
      pro: 'Espace Pro',
      primaryCta: 'Export & Contact',
    },
    ribbon: {
      hq: 'Korhogo & Abidjan, Côte d’Ivoire',
      seasonLabel: 'Campagne',
      news: 'Actualités & Presse',
      cms: 'Back-office CMS',
    },
    seo: {
      home: {
        title: 'COIC SA — Compagnie Ivoirienne de Coton | De la graine au textile',
        description:
          'Groupe agro-industriel intégré de la filière coton en Côte d’Ivoire : 20 841 producteurs, 4 usines d’égrenage, export B2B et Uniwax (72,29 %).',
      },
      group: {
        title: 'Le Groupe COIC SA — Gouvernance, Histoire & Implantations',
        description:
          'Découvrez la gouvernance, le mot du Président Koffi N’Guessan, l’historique et les implantations industrielles de la COIC SA en Côte d’Ivoire.',
      },
      valueChain: {
        title: 'Chaîne de Valeur Coton — Encadrement, 4 Usines & Spécifications HVI',
        description:
          'De l’encadrement agronomique à l’égrenage industriel sur 4 usines et l’exportation de fibre certifiée HVI par COIC SA.',
      },
      textile: {
        title: 'Pôle Textile — Synergie COIC SA & Uniwax (72,29 %)',
        description:
          'Comment l’acquisition majoritaire d’Uniwax par COIC SA transforme le coton ivoirien sur place, de la graine au textile.',
      },
      rse: {
        title: 'Chiffres & Impact RSE — 20 841 Producteurs Partenaires | COIC SA',
        description:
          'Indicateurs des campagnes cotonnières, actions communautaires, pistes rurales et engagement environnemental de la COIC SA.',
      },
      pro: {
        title: 'Espace Pro & Carrières — Appels d’Offres, Export B2B & Recrutement',
        description:
          'Consultez les appels d’offres fournisseurs, demandez une cotation export fibre de coton ou postulez aux offres d’emploi de la COIC SA.',
      },
      news: {
        title: 'Actualités, Communiqués & Documentation | COIC SA',
        description:
          'Communiqués officiels, revue de presse et documents techniques téléchargeables de la Compagnie Ivoirienne de Coton.',
      },
      contact: {
        title: 'Contact & Implantations Korhogo / Abidjan | COIC SA',
        description:
          'Contactez les services Export B2B, Achats Fournisseurs, Ressources Humaines ou Direction Générale de la COIC SA.',
      },
      cms: {
        title: 'Administration CMS — Gestion de Contenu COIC SA',
        description:
          'Interface de gestion des chiffres de campagne, actualités, appels d’offres et offres d’emploi de la COIC SA.',
      },
    },
    home: {
      kicker: 'COMPAGNIE IVOIRIENNE DE COTON · GROUPE AGRO-INDUSTRIEL INTÉGRÉ',
      heroTitle: 'De la graine au textile, la référence cotonnière ivoirienne',
      heroSubtitle:
        'Acteur majeur de la filière coton en Côte d’Ivoire auprès d’Intercoton et de l’APROCOT-CI, COIC SA fédère 20 841 producteurs, opère quatre usines d’égrenage et détient 72,29 % du fleuron textile Uniwax.',
      heroPrimaryCta: 'Demander une cotation Export',
      heroSecondaryCta: 'Découvrir le Groupe',
      heroFigureCaption: 'Récolte du coton-graine dans les bassins de Korhogo, Nord Côte d’Ivoire.',
      kpiTitle: 'Indicateurs clés de la campagne et du groupe intégré',
      kpiLabels: {
        producers: 'Producteurs partenaires',
        producersSub: 'Encadrés dans le Poro, Tchologo et Bagoué',
        plants: 'Usines d’égrenage',
        plantsSub: 'Korhogo, Dikodougou, M’Bengué et Kong',
        uniwax: 'Capital d’Uniwax détenu',
        uniwaxSub: 'Actionnaire majoritaire depuis septembre 2026',
        volume: 'Tonnes de coton-graine',
        volumeSub: 'Taux d’égrenage industriel de 42,8 %',
      },
      chainKicker: 'CHAÎNE DE VALEUR INTÉGRÉE',
      chainTitle: 'Une maîtrise complète en quatre étapes industrielles',
      chainDesc:
        'Chaque balle de fibre et chaque mètre de tissu reposent sur une traçabilité rigoureuse pilotée depuis Korhogo jusqu’aux terminaux maritimes d’Abidjan et San-Pédro.',
      chainCta: 'Explorer les spécifications techniques',
      chainSteps: [
        {
          num: '01',
          title: 'Encadrement agricole',
          summary: 'Semences certifiées et conseil agronomique de proximité',
          detail: '165 conseillers sur le terrain, préfinancement d’intrants et itinéraires agro-écologiques.',
        },
        {
          num: '02',
          title: 'Collecte & Logistique',
          summary: 'Évacuation sécurisée depuis les coopératives villageoises',
          detail: 'Flotte dédiée et réhabilitation de 1 480 km de pistes rurales avant chaque campagne.',
        },
        {
          num: '03',
          title: 'Égrenage industriel',
          summary: '4 usines haute capacité et contrôle laboratoire HVI',
          detail: 'Séparation fibre/graine à 42,8 % de rendement et pressage en balles export de 227 kg.',
        },
        {
          num: '04',
          title: 'Export & Transformation',
          summary: 'Négoce international B2B et filière textile Uniwax',
          detail: 'Expéditions FOB/CIF mondiales et approvisionnement direct de l’industrie wax ivoirienne.',
        },
      ],
      uniwaxKicker: 'PÔLE TEXTILE · INTÉGRATION UNIWAX',
      uniwaxTitle: 'Transformer la fibre ivoirienne en valeur ajoutée locale',
      uniwaxBody:
        'En portant sa participation à 72,29 % dans le capital d’Uniwax depuis septembre 2026, COIC SA concrétise l’ambition nationale d’industrialisation textile. La fibre de premier grade égrenée dans le Nord alimente directement les lignes de filature, tissage et impression wax à Abidjan.',
      uniwaxHighlights: [
        { label: 'Participation stratégique', value: '72,29 %' },
        { label: 'Intégration effective', value: 'Sept. 2026' },
        { label: 'Traçabilité origine', value: '100 % Côte d’Ivoire' },
      ],
      uniwaxCta: 'Découvrir la synergie COIC – Uniwax',
      newsKicker: 'ACTUALITÉS & COMMUNIQUÉS',
      newsTitle: 'Vie institutionnelle et industrielle du groupe',
      newsViewAll: 'Toutes les actualités',
      b2bBannerTitle: 'Portail Fournisseurs, Exportateurs & Talents',
      b2bBannerDesc:
        'Consultez nos appels d’offres en cours, téléchargez les fiches techniques HVI ou adressez une demande de cotation directement à nos directions spécialisées.',
      b2bBannerPrimary: 'Accéder à l’Espace Pro',
      b2bBannerSecondary: 'Appels d’offres ouverts',
    },
    footer: {
      tagline:
        'Compagnie Ivoirienne de Coton (COIC SA). Groupe agro-industriel intégré, de l’encadrement des producteurs du Nord à la transformation textile.',
      navTitle: 'Institutionnel',
      officesTitle: 'Implantations',
      korhogoLabel: 'Siège Industriel — Korhogo',
      korhogoAddress: 'Zone Industrielle, BP 421 Korhogo, Région du Poro',
      abidjanLabel: 'Direction Générale — Abidjan',
      abidjanAddress: 'Plateau, Avenue Franchet d’Esperey, 01 BP 3180 Abidjan 01',
      portalsTitle: 'Portails Métiers',
      copyright: '© 2026 COIC SA — Compagnie Ivoirienne de Coton. Tous droits réservés.',
      partnersNote: 'Membre actif Intercoton · APROCOT-CI · Actionnaire majoritaire Uniwax SA',
    },
  },
  en: {
    nav: {
      group: 'The Group',
      valueChain: 'Value Chain',
      textile: 'Textile Pole',
      rse: 'ESG Impact',
      pro: 'Pro Portal',
      primaryCta: 'Export & Contact',
    },
    ribbon: {
      hq: 'Korhogo & Abidjan, Côte d’Ivoire',
      seasonLabel: 'Season',
      news: 'News & Press',
      cms: 'CMS Back-Office',
    },
    seo: {
      home: {
        title: 'COIC SA — Compagnie Ivoirienne de Coton | From Seed to Textile',
        description:
          'Leading vertically integrated cotton agribusiness in Côte d’Ivoire: 20,841 partner farmers, 4 ginning plants, B2B lint export, and Uniwax (72.29%).',
      },
      group: {
        title: 'The Group COIC SA — Governance, History & Facilities',
        description:
          'Explore COIC SA’s board governance, Chairman Koffi N’Guessan’s message, corporate milestones, and industrial footprint in Côte d’Ivoire.',
      },
      valueChain: {
        title: 'Cotton Value Chain — Agronomy, 4 Ginning Plants & HVI Specs',
        description:
          'From field agronomy to 4 high-capacity ginning plants and HVI-certified Ivorian cotton lint export by COIC SA.',
      },
      textile: {
        title: 'Textile Pole — COIC SA & Uniwax Integration (72.29%)',
        description:
          'How COIC SA’s majority acquisition of Uniwax transforms Ivorian cotton locally from seed to printed textile.',
      },
      rse: {
        title: 'Figures & ESG Impact — 20,841 Partner Growers | COIC SA',
        description:
          'Seasonal cotton campaign statistics, rural community infrastructure, feeder roads, and environmental stewardship by COIC SA.',
      },
      pro: {
        title: 'Pro Portal & Careers — Tenders, B2B Export & Recruitment',
        description:
          'Download open supplier tender dossiers, request B2B cotton fiber quotations, or apply to career openings at COIC SA.',
      },
      news: {
        title: 'News, Press Releases & Technical Library | COIC SA',
        description:
          'Official corporate press releases, industry updates, and downloadable HVI and sustainability PDF documents from COIC SA.',
      },
      contact: {
        title: 'Contact & Offices in Korhogo & Abidjan | COIC SA',
        description:
          'Reach COIC SA Export Sales, Procurement, Human Resources, or Executive Press departments directly.',
      },
      cms: {
        title: 'CMS Administration — COIC SA Content Management',
        description:
          'Back-office editorial workspace to update campaign metrics, press releases, tenders, and career postings.',
      },
    },
    home: {
      kicker: 'COMPAGNIE IVOIRIENNE DE COTON · INTEGRATED AGRIBUSINESS GROUP',
      heroTitle: 'From seed to textile, setting the benchmark in Ivorian cotton',
      heroSubtitle:
        'A cornerstone of Côte d’Ivoire’s cotton sector alongside Intercoton and APROCOT-CI, COIC SA partners with 20,841 growers, operates four ginning facilities, and holds a 72.29% controlling stake in Uniwax.',
      heroPrimaryCta: 'Request Export Quote',
      heroSecondaryCta: 'Explore the Group',
      heroFigureCaption: 'Seed-cotton harvesting across the Korhogo agricultural basin, Northern Côte d’Ivoire.',
      kpiTitle: 'Key seasonal and integrated group figures',
      kpiLabels: {
        producers: 'Partner cotton growers',
        producersSub: 'Supported across Poro, Tchologo & Bagoué',
        plants: 'Industrial ginning plants',
        plantsSub: 'Korhogo, Dikodougou, M’Bengué & Kong',
        uniwax: 'Uniwax equity stake',
        uniwaxSub: 'Majority shareholder since September 2026',
        volume: 'Metric tons seed-cotton',
        volumeSub: 'Average industrial ginning outturn of 42.8%',
      },
      chainKicker: 'INTEGRATED VALUE CHAIN',
      chainTitle: 'End-to-end industrial mastery in four stages',
      chainDesc:
        'Every export lint bale and finished textile yard is backed by full physical traceability from northern cooperative fields to the maritime ports of Abidjan and San-Pédro.',
      chainCta: 'View technical specifications',
      chainSteps: [
        {
          num: '01',
          title: 'Agronomic Support',
          summary: 'Certified seeds and close field advisory',
          detail: '165 field advisors, input pre-financing, and sustainable agro-ecological crop protocols.',
        },
        {
          num: '02',
          title: 'Collection & Logistics',
          summary: 'Secured haulage from village cooperatives',
          detail: 'Dedicated truck fleet and annual grading of 1,480 km of rural feeder tracks.',
        },
        {
          num: '03',
          title: 'Industrial Ginning',
          summary: '4 high-capacity mills with HVI lab grading',
          detail: '42.8% lint outturn ratio and contamination-free pressing into 227 kg export bales.',
        },
        {
          num: '04',
          title: 'Export & Textile Mill',
          summary: 'Global B2B lint trading & Uniwax integration',
          detail: 'FOB/CIF global shipments and direct fiber supply to Ivorian wax textile manufacturing.',
        },
      ],
      uniwaxKicker: 'TEXTILE POLE · UNIWAX SYNERGY',
      uniwaxTitle: 'Transforming Ivorian lint into domestic industrial value',
      uniwaxBody:
        'By increasing its equity ownership in Uniwax to 72.29% in September 2026, COIC SA brings national textile industrialization to scale. First-grade northern lint directly feeds spinning, weaving, and authentic wax printing lines in Abidjan.',
      uniwaxHighlights: [
        { label: 'Controlling stake', value: '72.29%' },
        { label: 'Integration milestone', value: 'Sept 2026' },
        { label: 'Origin traceability', value: '100% Côte d’Ivoire' },
      ],
      uniwaxCta: 'Explore COIC – Uniwax Synergy',
      newsKicker: 'NEWS & PRESS RELEASES',
      newsTitle: 'Corporate and industrial developments',
      newsViewAll: 'All news & press',
      b2bBannerTitle: 'Supplier, Export & Talent Portal',
      b2bBannerDesc:
        'Download open tender dossiers, consult HVI cotton fiber datasheets, or route commercial and recruitment inquiries directly to our teams.',
      b2bBannerPrimary: 'Open Pro Portal',
      b2bBannerSecondary: 'View Open Tenders',
    },
    footer: {
      tagline:
        'Compagnie Ivoirienne de Coton (COIC SA). Integrated agro-industrial group connecting northern Côte d’Ivoire growers to global markets and local textiles.',
      navTitle: 'Corporate',
      officesTitle: 'Locations',
      korhogoLabel: 'Industrial HQ — Korhogo',
      korhogoAddress: 'Industrial Zone, PO Box 421 Korhogo, Poro Region',
      abidjanLabel: 'Executive Office — Abidjan',
      abidjanAddress: 'Plateau, Avenue Franchet d’Esperey, 01 PO Box 3180 Abidjan 01',
      portalsTitle: 'Business Portals',
      copyright: '© 2026 COIC SA — Compagnie Ivoirienne de Coton. All rights reserved.',
      partnersNote: 'Active Member of Intercoton · APROCOT-CI · Majority Shareholder of Uniwax SA',
    },
  },
};
