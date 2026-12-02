import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

export interface ProjectedItem {
  /** Position 3D dans le repère de la scène (ou de l'objet correspondant dans `objects`). */
  position: Vec3;
}

export interface ScreenProjectorProps {
  items: ProjectedItem[];
  /** Éléments HTML (hors <Canvas>) à positionner, dans le même ordre que `items`. */
  targets: React.RefObject<(HTMLElement | null)[]>;
  /** Objets dont la transformation s'applique aux positions (ex. étages qui bougent). */
  objects?: React.RefObject<(THREE.Object3D | null)[]>;
  /** Points posés sur une sphère centrée à l'origine : masque ceux qui passent derrière. */
  occludeSphere?: boolean;
}

/**
 * Projette des points 3D en coordonnées écran et déplace des éléments HTML ordinaires
 * placés par-dessus le canvas. Remplace <Html> de drei, qui insère ses propres nœuds
 * dans le DOM géré par React (source d'erreurs « removeChild » avec React 19).
 */
export function ScreenProjector({ items, targets, objects, occludeSphere = false }: ScreenProjectorProps): null {
  const { camera, size } = useThree();
  const world = useRef(new THREE.Vector3());
  const screen = useRef(new THREE.Vector3());
  const toCam = useRef(new THREE.Vector3());

  useFrame(() => {
    items.forEach((item, i) => {
      const el = targets.current?.[i];
      if (!el) return;
      world.current.set(...item.position);
      const obj = objects?.current?.[i];
      if (obj) obj.localToWorld(world.current);

      let visible = true;
      if (occludeSphere) {
        // visible si la normale de la sphère en ce point regarde vers la caméra
        toCam.current.copy(camera.position).sub(world.current).normalize();
        visible = world.current.clone().normalize().dot(toCam.current) > 0.08;
      }

      screen.current.copy(world.current).project(camera);
      visible = visible && screen.current.z < 1;
      const x = (screen.current.x * 0.5 + 0.5) * size.width;
      const y = (-screen.current.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.visibility = visible ? 'visible' : 'hidden';
    });
  });

  return null;
}
