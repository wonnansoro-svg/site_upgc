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

/* ------------------------------------------------------------------ */
/* Garde-fou WebGL                                                     */
/* ------------------------------------------------------------------ */

let webglSupport: boolean | null = null;

/** Vrai si le navigateur peut créer un contexte WebGL (testé une seule fois). */
export function hasWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null;
    webglSupport = !!gl;
    // Libère tout de suite le contexte de test (les navigateurs en limitent le nombre).
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

export interface SceneFallbackProps {
  message: string;
  image?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Remplace une scène 3D quand WebGL est indisponible (accélération matérielle coupée, pilote bloqué…). */
export const SceneFallback: React.FC<SceneFallbackProps> = ({ message, image, tone = 'light', className = '' }) => (
  <div className={`relative w-full h-full overflow-hidden flex items-start justify-end p-6 pt-24 ${className}`}>
    {image && <img src={image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-90" loading="lazy" />}
    <span
      className={`relative inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold ${
        tone === 'dark' || image ? 'bg-black/60 text-white' : 'bg-white/85 text-[#44403C] shadow'
      }`}
      role="note"
    >
      {message}
    </span>
  </div>
);

interface SceneBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

/** Isole une scène 3D : si WebGL manque ou si la scène plante, seule cette zone est remplacée. */
export class SceneBoundary extends React.Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: !hasWebGL() };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('[UPGC] Scène 3D désactivée :', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
