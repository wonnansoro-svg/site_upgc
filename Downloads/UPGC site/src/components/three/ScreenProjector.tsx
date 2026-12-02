import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

export interface ProjectedItem {
  /** Position 3D dans le repère de la scène (ou de `group` si fourni). */
  position: Vec3;
}

export interface ScreenProjectorProps {
  items: ProjectedItem[];
  /** Éléments HTML (hors <Canvas>) à positionner, dans le même ordre que `items`. */
  targets: React.RefObject<(HTMLElement | null)[]>;
  /** Groupe dont la transformation s'applique aux positions (ex. étages qui bougent). */
  objects?: React.RefObject<(THREE.Object3D | null)[]>;
}

/**
 * Projette des points 3D en coordonnées écran et déplace des éléments HTML ordinaires
 * placés par-dessus le canvas. Remplace <Html> de drei, qui insère ses propres nœuds
 * dans le DOM géré par React (source d'erreurs « removeChild » avec React 19).
 */
export function ScreenProjector({ items, targets, objects }: ScreenProjectorProps): null {
  const { camera, size } = useThree();
  const v = useRef(new THREE.Vector3());

  useFrame(() => {
    items.forEach((item, i) => {
      const el = targets.current?.[i];
      if (!el) return;
      v.current.set(...item.position);
      const obj = objects?.current?.[i];
      if (obj) obj.localToWorld(v.current);
      v.current.project(camera);
      const visible = v.current.z < 1;
      const x = (v.current.x * 0.5 + 0.5) * size.width;
      const y = (-v.current.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.visibility = visible ? 'visible' : 'hidden';
    });
  });

  return null;
}
