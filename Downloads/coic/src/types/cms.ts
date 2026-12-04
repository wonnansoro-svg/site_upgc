export type Locale = 'fr' | 'en';

export interface CampaignMetrics {
  season: string;
  producersCount: number;
  ginningPlants: number;
  uniwaxOwnership: string;
  seedCottonTons: number;
  fiberExportShare: string;
  ginningOutturn: string;
  ruralTracksKm: number;
  yieldKgPerHa: number;
  updatedAt: string;
}

export type NewsCategory = 'institutional' | 'industrial' | 'rse' | 'press';

export interface NewsArticle {
  id: string;
  slug: string;
  category: NewsCategory;
  date: string;
  author: string;
  readTimeMin: number;
  imageKey: 'hero' | 'ginning' | 'uniwax' | 'agronomy' | 'fiber' | 'chairman' | 'none';
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  bodyFr: string;
  bodyEn: string;
}

export type TenderCategory = 'inputs' | 'industrial' | 'logistics' | 'services';

export interface TenderItem {
  id: string;
  reference: string;
  category: TenderCategory;
  status: 'open' | 'closed';
  publishedAt: string;
  deadline: string;
  location: string;
  budgetRange: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  documentTitleFr: string;
  documentTitleEn: string;
}

export interface JobOffer {
  id: string;
  reference: string;
  department: string;
  location: string;
  contractType: 'CDI' | 'CDD' | 'Stage';
  publishedAt: string;
  deadline: string;
  status: 'open' | 'closed';
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  requirementsFr: string[];
  requirementsEn: string[];
}

export interface DocumentItem {
  id: string;
  category: 'institutional' | 'technical' | 'rse';
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  updatedAt: string;
  pages: number;
  fileSizeLabel: string;
}

export type SubmissionType = 'export' | 'contact' | 'recruitment' | 'tender';

export interface FormSubmission {
  id: string;
  referenceCode: string;
  type: SubmissionType;
  routedEmail: string;
  senderName: string;
  senderEmail: string;
  organization: string;
  subject: string;
  details: Record<string, string>;
  createdAt: string;
}

export interface CmsStore {
  metrics: CampaignMetrics;
  news: NewsArticle[];
  tenders: TenderItem[];
  jobs: JobOffer[];
  documents: DocumentItem[];
  submissions: FormSubmission[];
}
