export type ImageKey =
  | 'hero'
  | 'ginning'
  | 'uniwax'
  | 'agronomy'
  | 'fiber'
  | 'chairman'
  | 'none';

export const COIC_IMAGES: Record<Exclude<ImageKey, 'none'>, string> = {
  hero: '/src/assets/images/hero_korhogo_cotton_1796343040712.jpg',
  ginning: '/src/assets/images/ginning_factory_coic_1796343040599.jpg',
  uniwax: '/src/assets/images/uniwax_textile_synergy_1796343042403.jpg',
  agronomy: '/src/assets/images/agronomy_field_support_1796343041820.jpg',
  fiber: '/src/assets/images/cotton_fiber_lab_1796343041709.jpg',
  chairman: '/src/assets/images/chairman_portrait_coic_1796343043184.jpg',
};
