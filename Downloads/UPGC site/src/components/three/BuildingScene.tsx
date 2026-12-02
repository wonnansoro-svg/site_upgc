import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { ScreenProjector } from './ScreenProjector';

/* Bibliothèque universitaire stylisée : 5 niveaux qui tournent puis s'écartent au scroll
   (façade → vue de dessus → 3/4 → vue éclatée). Maquette illustrative. */

export interface BuildingFloorLabel {
  number: string;
  label: string;
}

export interface BuildingSceneProps {
  /** Progression 0 → 1, lue à chaque image (pas de re-rendu React). */
  progressRef: React.RefObject<number>;
  floors: BuildingFloorLabel[];
}

const FLOOR_H = 0.55;
const ACCENTS = ['#F77F00', '#3AA8DC', '#009E60', '#FFD42A', '#F77F00'];
const LABEL_ANCHOR: [number, number, number] = [1.6, 0.15, 1.1];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

interface FloorProps {
  index: number;
  total: number;
  progressRef: React.RefObject<number>;
  register: (el: THREE.Group | null) => void;
}

const Floor: React.FC<FloorProps> = ({ index, total, progressRef, register }) => {
  const ref = useRef<THREE.Group | null>(null);
  const isRoof = index === total - 1;

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const explode = smooth(0.62, 0.9, p);
    if (ref.current) ref.current.position.y = index * (FLOOR_H + explode * 0.75) - (total * FLOOR_H) / 2;
  });

  return (
    <group
      ref={(g) => {
        ref.current = g;
        register(g);
      }}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.08, 2.2]} />
        <meshStandardMaterial color="#F7F5F2" />
      </mesh>
      {!isRoof && (
        <mesh position={[0, FLOOR_H / 2, 0]}>
          <boxGeometry args={[3, FLOOR_H - 0.08, 2]} />
          <meshPhysicalMaterial color="#BFE3F5" transparent opacity={0.45} roughness={0.1} metalness={0.1} />
        </mesh>
      )}
      {Array.from({ length: isRoof ? 3 : 4 }).map((_, i) => (
        <mesh key={i} position={[-1.1 + i * 0.75, 0.14, isRoof ? 0 : -0.3]} castShadow>
          {isRoof ? <coneGeometry args={[0.18, 0.4, 6]} /> : <boxGeometry args={[0.45, 0.18, 0.5]} />}
          <meshStandardMaterial color={isRoof ? '#1F5C3A' : ACCENTS[index]} />
        </mesh>
      ))}
      {!isRoof &&
        ([[-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1]] as const).map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, FLOOR_H / 2, z]}>
            <boxGeometry args={[0.06, FLOOR_H, 0.06]} />
            <meshStandardMaterial color="#D6D3D1" />
          </mesh>
        ))}
    </group>
  );
};

interface ModelProps {
  progressRef: React.RefObject<number>;
  count: number;
  floorGroups: React.RefObject<(THREE.Object3D | null)[]>;
  labelEls: React.RefObject<(HTMLElement | null)[]>;
}

const Model: React.FC<ModelProps> = ({ progressRef, count, floorGroups, labelEls }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    const p = progressRef.current ?? 0;
    if (g) {
      // façade (0) → dessus (≈0.35) → 3/4 (≈0.6 et après)
      const toTop = smooth(0.05, 0.32, p);
      const toThreeQuarter = smooth(0.36, 0.6, p);
      const targetX = toTop * 1.25 - toThreeQuarter * 0.85;
      const targetY = toTop * 0.25 + toThreeQuarter * 0.55 + p * 0.3;
      g.rotation.x += (targetX - g.rotation.x) * 0.12;
      g.rotation.y += (targetY - g.rotation.y) * 0.12;
    }
    // Les étiquettes apparaissent quand le bâtiment s'éclate
    labelEls.current?.forEach((el, i) => {
      if (el) el.style.opacity = String(smooth(0.7 + i * 0.03, 0.85 + i * 0.03, p));
    });
  });
  return (
    <group ref={ref}>
      {Array.from({ length: count }).map((_, i) => (
        <Floor
          key={i}
          index={i}
          total={count}
          progressRef={progressRef}
          register={(el) => {
            if (floorGroups.current) floorGroups.current[i] = el;
          }}
        />
      ))}
    </group>
  );
};

export const BuildingScene: React.FC<BuildingSceneProps> = ({ progressRef, floors }) => {
  const floorGroups = useRef<(THREE.Object3D | null)[]>([]);
  const labelEls = useRef<(HTMLElement | null)[]>([]);
  const anchors = floors.map(() => ({ position: LABEL_ANCHOR }));

  return (
    <div className="relative w-full h-full">
      <Canvas shadows dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} aria-label="Maquette 3D de la bibliothèque">
        <PerspectiveCamera makeDefault position={[0, 0.6, 8.5]} fov={35} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 8, 5]} intensity={1.3} castShadow />
        <Model progressRef={progressRef} count={floors.length} floorGroups={floorGroups} labelEls={labelEls} />
        <ScreenProjector items={anchors} targets={labelEls} objects={floorGroups} />
      </Canvas>
      {/* Étiquettes avec lignes de repère (HTML ordinaire, positionné à chaque image) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {floors.map((f, i) => (
          <div
            key={f.number}
            ref={(el) => {
              labelEls.current[i] = el;
            }}
            className="absolute left-0 top-0 opacity-0 will-change-transform"
            style={{ visibility: 'hidden' }}
          >
            <div className="flex items-center gap-2 -translate-y-1/2 whitespace-nowrap">
              <span className="block w-10 sm:w-16 h-px bg-[#0A0A0A]" />
              <span className="font-mono text-[10px] text-[#F77F00] font-semibold">{f.number}</span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#0A0A0A] bg-white/70 rounded px-1">{f.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuildingScene;
