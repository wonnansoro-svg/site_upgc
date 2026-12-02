import { useCallback, useEffect, useRef, useState } from 'react';
import type { HeroShot } from '../types';

export interface ScrollSequenceOptions {
  /** Nombre d'images de la séquence (public/hero/frame_0001.webp …). 0 = pas de séquence. */
  frameCount: number;
  framePath: (index: number) => string;
  /** Plans photo utilisés tant que la séquence n'est pas fournie (ou en mode allégé). */
  fallbackShots: HeroShot[];
  lite: boolean;
}

export interface ScrollSequence {
  /** Dessine l'état correspondant à la progression (0 → 1). */
  render: (progress: number) => void;
  mode: 'frames' | 'shots' | 'loading';
  loaded: number; // 0 → 1
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image introuvable : ${src}`));
    img.src = src;
  });
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  scale = 1,
  dx = 0,
  dy = 0,
  alpha = 1
) {
  const ratio = Math.max(w / img.naturalWidth, h / img.naturalHeight) * scale;
  const iw = img.naturalWidth * ratio;
  const ih = img.naturalHeight * ratio;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, (w - iw) / 2 + dx * w, (h - ih) / 2 + dy * h, iw, ih);
  ctx.globalAlpha = 1;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Séquence d'images pilotée par le scroll, dessinée dans un <canvas>.
 * 1. Essaie de charger public/hero/frame_0001.webp… et les dessine image par image.
 * 2. Sinon, simule le plan-séquence avec des photos (zooms + travellings + fondus).
 */
export function useScrollSequence(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  { frameCount, framePath, fallbackShots, lite }: ScrollSequenceOptions
): ScrollSequence {
  const [mode, setMode] = useState<ScrollSequence['mode']>('loading');
  const [loaded, setLoaded] = useState(0);
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([]);
  const shotsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const progressRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  const draw = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;
      const { w, h } = sizeRef.current;
      ctx.fillStyle = '#06140D';
      ctx.fillRect(0, 0, w, h);

      if (mode === 'frames') {
        const frames = framesRef.current;
        let i = Math.round(progress * (frames.length - 1));
        // image la plus proche déjà chargée
        while (i > 0 && !frames[i]) i--;
        const img = frames[i];
        if (img) drawCover(ctx, img, w, h);
        return;
      }

      // Mode « plans photo » : chaque plan a sa fenêtre, avec fondu enchaîné.
      const FADE = 0.06;
      for (const shot of fallbackShots) {
        if (progress < shot.start - FADE || progress > shot.end + FADE) continue;
        const img = shotsRef.current.get(shot.image);
        if (!img) continue;
        const local = Math.min(1, Math.max(0, (progress - shot.start) / (shot.end - shot.start)));
        const t = ease(local);
        let alpha = 1;
        if (progress < shot.start) alpha = 1 - (shot.start - progress) / FADE;
        else if (progress > shot.end) alpha = 1 - (progress - shot.end) / FADE;
        drawCover(
          ctx,
          img,
          w,
          h,
          lerp(shot.from.scale, shot.to.scale, t),
          lerp(shot.from.x, shot.to.x, t),
          lerp(shot.from.y, shot.to.y, t),
          Math.max(0, Math.min(1, alpha))
        );
        if (shot.tint) {
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha)) * 0.35;
          ctx.fillStyle = shot.tint;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
      }
    },
    [canvasRef, fallbackShots, mode]
  );

  // Taille du canvas (netteté sur écrans haute densité, plafonnée pour les performances)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.75);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h };
      draw(progressRef.current);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [canvasRef, draw, lite]);

  // Chargement : séquence d'images si disponible, sinon plans photo
  useEffect(() => {
    let cancelled = false;
    const loadShots = async () => {
      const unique = Array.from(new Set(fallbackShots.map((s) => s.image)));
      let done = 0;
      await Promise.all(
        unique.map(async (src) => {
          try {
            shotsRef.current.set(src, await loadImage(src));
          } catch {
            /* image manquante : le plan est simplement ignoré */
          }
          done++;
          if (!cancelled) setLoaded(done / unique.length);
        })
      );
      if (!cancelled) setMode('shots');
    };

    const loadFrames = async () => {
      // Mobile / mode allégé : une image sur deux (ou sur quatre) pour alléger.
      const step = lite ? 4 : window.innerWidth < 768 ? 2 : 1;
      const indices: number[] = [];
      for (let i = 1; i <= frameCount; i += step) indices.push(i);
      try {
        const first = await loadImage(framePath(indices[0]));
        if (cancelled) return;
        framesRef.current = new Array(indices.length);
        framesRef.current[0] = first;
        setMode('frames');
        let done = 1;
        // Préchargement progressif, par lots
        const BATCH = 12;
        for (let b = 1; b < indices.length; b += BATCH) {
          await Promise.all(
            indices.slice(b, b + BATCH).map(async (frameIdx, k) => {
              try {
                framesRef.current[b + k] = await loadImage(framePath(frameIdx));
              } catch {
                /* image manquante ignorée */
              }
              done++;
            })
          );
          if (cancelled) return;
          setLoaded(done / indices.length);
        }
      } catch {
        if (!cancelled) await loadShots();
      }
    };

    if (frameCount > 0) void loadFrames();
    else void loadShots();
    return () => {
      cancelled = true;
    };
  }, [fallbackShots, frameCount, framePath, lite]);

  useEffect(() => {
    draw(progressRef.current);
  }, [draw, loaded]);

  const render = useCallback(
    (progress: number) => {
      progressRef.current = progress;
      draw(progress);
    },
    [draw]
  );

  return { render, mode, loaded };
}
