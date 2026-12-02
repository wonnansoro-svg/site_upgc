import React from 'react';
import { useLocale } from '../../i18n/LocaleProvider';
import { UI } from '../../content/site';

export interface DraftBadgeProps {
  show?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Signale un contenu d'exemple à faire valider par l'université (`draft: true` dans src/content/). */
export const DraftBadge: React.FC<DraftBadgeProps> = ({ show = true, tone = 'light', className = '' }) => {
  const { t } = useLocale();
  if (!show) return null;
  const colors =
    tone === 'dark'
      ? 'border-[#FFD42A]/60 text-[#FFD42A]'
      : 'border-[#B35300]/50 text-[#B35300]';
  return (
    <span
      title={t(UI.draft)}
      className={`inline-flex items-center rounded-full border border-dashed px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] align-middle ${colors} ${className}`}
    >
      {t(UI.draft)}
    </span>
  );
};
