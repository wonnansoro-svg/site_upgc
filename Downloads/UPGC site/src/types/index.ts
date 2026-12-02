/* Types du site public UPGC. Tout le contenu (src/content/) respecte ces types,
   pour pouvoir brancher plus tard un CMS (Strapi / Sanity) sans réécrire les composants. */

export type Locale = 'fr' | 'en';

/** Texte disponible en français et en anglais. */
export interface Localized {
  fr: string;
  en: string;
}

/** `draft: true` = contenu d'exemple à valider par l'université avant la mise en ligne. */
export interface Draftable {
  draft?: boolean;
}

export type Level = 'licence' | 'master' | 'doctorat' | 'certificat';
export type StudyMode = 'presentiel' | 'distance' | 'hybride';

export interface Program extends Draftable {
  slug: string;
  title: Localized;
  level: Level;
  faculty: string; // id d'une composante (ACADEMIC_UNITS)
  mode: StudyMode;
  durationYears: number;
  fees: number;
  currency: 'FCFA';
  careers: Localized[];
  summary: Localized;
  admission: Localized;
}

export interface ProgramTier extends Draftable {
  id: string;
  label: Localized;
  feesFrom: number;
  highlights: Localized[];
  color: string;
  textColor: string;
}

export type Vec3 = [number, number, number];

export interface Hotspot extends Draftable {
  id: string;
  position: Vec3;
  label: Localized;
  stat?: Localized;
}

export interface CampusZone {
  id: string;
  number: string;
  title: Localized;
  description: Localized;
  /** Point visé par la caméra isométrique. */
  cameraTarget: Vec3;
  zoom: number;
  hotspots: Hotspot[];
}

export interface Partner extends Draftable {
  id: string;
  name: string;
  city: string;
  country: Localized;
  coords: { lat: number; lng: number };
  program: Localized;
  duration: Localized;
}

export interface AdmissionWindow extends Draftable {
  program: Localized;
  opensAt: string; // ISO yyyy-mm-dd
  closesAt: string;
  status: 'open' | 'soon' | 'closed';
}

export interface HeroCaption {
  start: number; // 0 → 1 (progression du scroll dans le hero)
  end: number;
  text: Localized; // les retours à la ligne (\n) définissent les lignes révélées
  style: 'impact' | 'elegant';
  align: 'left' | 'right' | 'center';
}

/** Plan du récit caméra utilisé quand la séquence d'images n'est pas encore fournie. */
export interface HeroShot {
  image: string;
  start: number;
  end: number;
  from: { scale: number; x: number; y: number };
  to: { scale: number; x: number; y: number };
  tint?: string;
}

export interface NewsItem extends Draftable {
  slug: string;
  title: Localized;
  date: string; // ISO
  category: Localized;
  image: string;
  summary: Localized;
  body: Localized[];
}

export interface CampusEvent extends Draftable {
  id: string;
  title: Localized;
  start: string; // ISO date-heure
  end: string;
  location: string;
  kind: Localized;
}

export interface ResearchProject extends Draftable {
  id: string;
  code: string;
  title: Localized;
  domain: Localized;
  lead: Localized;
  stat: { value: string; label: Localized };
  image: string;
  summary: Localized;
}

export interface DayMoment {
  id: string;
  time: string;
  title: Localized;
  caption: Localized;
  image: string;
  focus: string; // object-position CSS
  /** Couleur du « ciel » (fond de la section) à ce moment de la journée. */
  sky: string;
  /** Couleur d'accent de la carte (pastille horaire, filet). */
  accent: string;
  /** Texte de la pastille sur l'accent (contraste). */
  onAccent: string;
  /** Moment nocturne : la section passe en texte clair. */
  night?: boolean;
}

export interface Testimonial extends Draftable {
  id: string;
  name: string;
  program: Localized;
  promotion: string;
  role: Localized;
  quote: Localized;
}

export interface BuildingFloor {
  id: string;
  number: string;
  label: Localized;
  detail: Localized;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: Localized;
}

export type SiteRoute =
  | { name: 'home' }
  | { name: 'program'; slug: string }
  | { name: 'news'; slug: string }
  | { name: 'apply' };
