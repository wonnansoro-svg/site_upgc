import { useEffect, useState } from 'react';
import * as THREE from 'three';

export interface TextTextureOptions {
  /** Police CSS déjà chargée par la page (Anton, Plus Jakarta Sans…). */
  font?: string;
  weight?: string | number;
  color?: string;
  background?: string;
  /** Bande de couleur à gauche (accent). */
  accent?: string;
  /** Hauteur du texte en pixels dans la texture (netteté). */
  size?: number;
  uppercase?: boolean;
  /** Ligne secondaire plus petite sous le texte principal. */
  subtitle?: string;
}

export interface TextTexture {
  texture: THREE.CanvasTexture;
  /** Rapport largeur / hauteur, pour dimensionner le panneau sans déformer le texte. */
  aspect: number;
}

function draw(text: string, o: TextTextureOptions): TextTexture {
  const size = o.size ?? 64;
  const font = `${o.weight ?? 400} ${size}px ${o.font ?? '"Anton", Impact, sans-serif'}`;
  const subFont = `600 ${Math.round(size * 0.42)}px "Plus Jakarta Sans", sans-serif`;
  const label = o.uppercase === false ? text : text.toUpperCase();
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible');

  ctx.font = font;
  const mainW = ctx.measureText(label).width;
  ctx.font = subFont;
  const subW = o.subtitle ? ctx.measureText(o.subtitle).width : 0;
  const padX = size * 0.45;
  const accentW = o.accent ? size * 0.22 : 0;
  const lineH = size * 1.25;
  const subH = o.subtitle ? size * 0.62 : 0;
  canvas.width = Math.ceil(Math.max(mainW, subW) + padX * 2 + accentW);
  canvas.height = Math.ceil(lineH + subH + size * 0.3);

  if (o.background) {
    ctx.fillStyle = o.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  if (o.accent) {
    ctx.fillStyle = o.accent;
    ctx.fillRect(0, 0, accentW, canvas.height);
  }
  ctx.fillStyle = o.color ?? '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.font = font;
  ctx.fillText(label, accentW + padX, size * 0.15 + lineH / 2);
  if (o.subtitle) {
    ctx.font = subFont;
    ctx.globalAlpha = 0.8;
    ctx.fillText(o.subtitle, accentW + padX, size * 0.15 + lineH + subH / 2 - size * 0.05);
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return { texture, aspect: canvas.width / canvas.height };
}

/** Texture de texte, redessinée quand les polices du site ont fini de charger. */
export function useTextTexture(text: string, options: TextTextureOptions): TextTexture {
  const key = JSON.stringify([text, options]);
  const [tex, setTex] = useState<TextTexture>(() => draw(text, options));

  useEffect(() => {
    let cancelled = false;
    let current = draw(text, options);
    setTex(current);
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      current.texture.dispose();
      current = draw(text, options);
      setTex(current);
    });
    return () => {
      cancelled = true;
      current.texture.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return tex;
}
