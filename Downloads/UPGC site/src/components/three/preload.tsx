import React from 'react';

/* Points d'entrée des scènes 3D. Les sections les chargent avec React.lazy, et SiteApp
   les précharge en arrière-plan dès la fin du préloader : sur un réseau lent, three.js
   (~900 Ko) est ainsi prêt avant que le visiteur n'arrive aux sections 3D. */

export const loadCampusScene = () => import('./CampusScene');
export const loadBuildingScene = () => import('./BuildingScene');
export const loadGlobe = () => import('./Globe');

let started = false;

/** Lance le téléchargement des scènes 3D quand le navigateur est disponible (une seule fois). */
export function preloadScenes(): void {
  if (started) return;
  started = true;
  const run = () => {
    void loadCampusScene().catch(() => undefined);
    void loadBuildingScene().catch(() => undefined);
    void loadGlobe().catch(() => undefined);
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 800);
}

export interface SceneLoaderProps {
  label: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Indicateur affiché tant que la scène 3D n'est pas téléchargée. */
export const SceneLoader: React.FC<SceneLoaderProps> = ({ label, tone = 'light', className = '' }) => (
  <div className={`w-full h-full flex items-center justify-center ${className}`} role="status">
    <span
      className={`inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-semibold ${
        tone === 'dark' ? 'bg-white/10 text-white/80' : 'bg-white/80 text-[#44403C] shadow'
      }`}
    >
      <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />
      {label}
    </span>
  </div>
);
