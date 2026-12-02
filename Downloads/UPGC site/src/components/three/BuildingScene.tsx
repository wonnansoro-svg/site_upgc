import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { ScreenProjector } from './ScreenProjector';
import { useTextTexture } from './textTexture';
import { useVisibleFrameloop } from "./useVisibleFrameloop";

/* Bibliothèque universitaire : 5 niveaux aménagés (salles connectées, salle informatique,
   coworking, studio e-learning, terrasse). Au scroll : façade → dessus → 3/4 → vue éclatée,
   chaque étage identifié par son numéro peint au sol et une étiquette. Maquette illustrative. */

export interface BuildingFloorLabel {
  number: string;
  label: string;
  detail: string;
}

export interface BuildingSceneProps {
  /** Progression 0 → 1, lue à chaque image (pas de re-rendu React). */
  progressRef: React.RefObject<number>;
  floors: BuildingFloorLabel[];
}

const W = 3.6; // largeur
const D = 2.4; // profondeur
const H = 0.82; // hauteur d'étage
const SLAB = 0.1;
export const FLOOR_ACCENTS = ['#3AA8DC', '#00703C', '#F77F00', '#2FD08A', '#FFD42A'];
const LABEL_ANCHOR: [number, number, number] = [W / 2 + 0.1, 0.35, D / 2];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* ---------- petits éléments réutilisables ---------- */

type V3 = [number, number, number];

const Box: React.FC<{ p: V3; s: V3; c: string; emissive?: string; e?: number; r?: V3 }> = ({ p, s, c, emissive, e = 0, r }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} emissive={emissive ?? '#000000'} emissiveIntensity={e} roughness={0.7} />
  </mesh>
);

const Cyl: React.FC<{ p: V3; r: number; h: number; c: string; rt?: number }> = ({ p, r, h, c, rt }) => (
  <mesh position={p} castShadow>
    <cylinderGeometry args={[rt ?? r, r, h, 16]} />
    <meshStandardMaterial color={c} roughness={0.6} />
  </mesh>
);

const Chair: React.FC<{ p: V3; c?: string; rot?: number }> = ({ p, c = '#44403C', rot = 0 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0.12, 0]} s={[0.16, 0.03, 0.16]} c={c} />
    <Box p={[0, 0.22, -0.07]} s={[0.16, 0.18, 0.03]} c={c} />
  </group>
);

const Plant: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.08, 0]} r={0.08} rt={0.1} h={0.16} c="#B45309" />
    <mesh position={[0, 0.3, 0]} castShadow>
      <icosahedronGeometry args={[0.16, 0]} />
      <meshStandardMaterial color="#1F7A4A" flatShading />
    </mesh>
  </group>
);

/** Numéro d'étage peint au sol, dans la couleur de l'étage. */
const FloorMark: React.FC<{ number: string; color: string }> = ({ number, color }) => {
  const { texture, aspect } = useTextTexture(number, { color, size: 120 });
  const h = 0.42;
  return (
    <mesh position={[-W / 2 + 0.2 + (h * aspect) / 2, 0.012, D / 2 - 0.32]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[h * aspect, h]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
};

/* ---------- aménagements par étage ---------- */

/** 01 — Salles de cours connectées */
const ConnectedClassroom: React.FC = () => (
  <>
    {/* écran interactif lumineux au mur du fond */}
    <Box p={[0, 0.42, -D / 2 + 0.08]} s={[1.5, 0.5, 0.04]} c="#0B1F3A" emissive="#3AA8DC" e={0.9} />
    <Box p={[0, 0.42, -D / 2 + 0.11]} s={[0.9, 0.22, 0.01]} c="#FFFFFF" emissive="#FFFFFF" e={0.4} />
    {/* bureau de l'enseignant */}
    <Box p={[-1.1, 0.18, -0.55]} s={[0.6, 0.06, 0.3]} c="#E7E5E4" />
    <Box p={[-1.1, 0.27, -0.6]} s={[0.22, 0.13, 0.02]} c="#1C1917" emissive="#3AA8DC" e={0.5} />
    {/* rangées de tables + chaises */}
    {[-0.05, 0.4, 0.85].map((z) =>
      [-0.9, -0.3, 0.3, 0.9].map((x) => (
        <group key={`${x}${z}`}>
          <Box p={[x, 0.17, z]} s={[0.44, 0.04, 0.22]} c="#F5F5F4" />
          <Box p={[x, 0.21, z - 0.02]} s={[0.14, 0.01, 0.1]} c="#3AA8DC" emissive="#3AA8DC" e={0.3} />
          <Chair p={[x, 0, z + 0.2]} rot={Math.PI} c="#3AA8DC" />
        </group>
      ))
    )}
  </>
);

/** 02 — Salle informatique */
const ComputerLab: React.FC = () => (
  <>
    {[-0.55, 0.45].map((z) => (
      <group key={z}>
        <Box p={[0, 0.18, z]} s={[3, 0.05, 0.36]} c="#E7E5E4" />
        {[-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].map((x) => (
          <group key={x}>
            <Box p={[x, 0.33, z - 0.08]} s={[0.34, 0.22, 0.03]} c="#111827" />
            <Box p={[x, 0.33, z - 0.06]} s={[0.3, 0.18, 0.005]} c="#00703C" emissive="#2FD08A" e={0.8} />
            <Box p={[x, 0.21, z + 0.05]} s={[0.22, 0.01, 0.07]} c="#57534E" />
            <Chair p={[x, 0, z + 0.3]} rot={Math.PI} c="#00703C" />
          </group>
        ))}
      </group>
    ))}
    <Box p={[W / 2 - 0.3, 0.32, -D / 2 + 0.2]} s={[0.3, 0.6, 0.3]} c="#1C1917" emissive="#F77F00" e={0.15} />
  </>
);

/** 03 — Espace de coworking */
const Coworking: React.FC = () => (
  <>
    {[[-1, -0.35], [0.1, 0.35], [1.15, -0.3]].map(([x, z]) => (
      <group key={`${x}${z}`}>
        <Cyl p={[x, 0.2, z]} r={0.3} h={0.04} c="#FAFAF9" />
        <Cyl p={[x, 0.1, z]} r={0.03} h={0.18} c="#78716C" />
        {[0, 1, 2, 3].map((k) => {
          const a = (k * Math.PI) / 2 + 0.4;
          return <Cyl key={k} p={[x + Math.cos(a) * 0.42, 0.08, z + Math.sin(a) * 0.42]} r={0.07} h={0.16} c="#F77F00" />;
        })}
        <Box p={[x, 0.235, z]} s={[0.2, 0.01, 0.14]} c="#A8A29E" />
      </group>
    ))}
    {/* canapé d'angle */}
    <Box p={[-1.1, 0.1, 0.8]} s={[1, 0.18, 0.35]} c="#F77F00" />
    <Box p={[-1.1, 0.24, 0.95]} s={[1, 0.14, 0.06]} c="#C2410C" />
    <Box p={[-0.45, 0.1, 0.55]} s={[0.3, 0.18, 0.6]} c="#F77F00" />
    <Plant p={[1.5, 0, 0.85]} />
    <Plant p={[0.4, 0, -0.95]} s={0.8} />
    <Plant p={[-1.55, 0, -0.95]} s={0.9} />
  </>
);

/** 04 — Studio d'enregistrement e-learning */
const Studio: React.FC = () => (
  <>
    {/* fond vert incrusté */}
    <Box p={[0.3, 0.38, -D / 2 + 0.08]} s={[1.8, 0.7, 0.03]} c="#16A34A" emissive="#2FD08A" e={0.35} />
    <mesh position={[0.3, 0.012, -D / 2 + 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[1.8, 0.8]} />
      <meshStandardMaterial color="#16A34A" />
    </mesh>
    {/* bureau + micro */}
    <Box p={[0.3, 0.17, -0.35]} s={[0.8, 0.04, 0.3]} c="#FAFAF9" />
    <Cyl p={[0.3, 0.27, -0.35]} r={0.025} h={0.16} c="#1C1917" />
    <Chair p={[0.3, 0, -0.6]} c="#1C1917" />
    {/* caméra sur trépied */}
    <group position={[0.3, 0, 0.6]}>
      {[0, 1, 2].map((k) => {
        const a = (k * 2 * Math.PI) / 3;
        return <Box key={k} p={[Math.cos(a) * 0.08, 0.15, Math.sin(a) * 0.08]} s={[0.02, 0.3, 0.02]} c="#44403C" r={[Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25]} />;
      })}
      <Box p={[0, 0.34, 0]} s={[0.16, 0.12, 0.24]} c="#1C1917" />
      <Cyl p={[0, 0.34, -0.15]} r={0.045} h={0.08} c="#111827" />
    </group>
    {/* projecteurs (boîtes à lumière) */}
    {[-0.7, 1.3].map((x) => (
      <group key={x} position={[x, 0, 0.2]}>
        <Cyl p={[0, 0.25, 0]} r={0.015} h={0.5} c="#57534E" />
        <Box p={[0, 0.52, 0]} s={[0.3, 0.22, 0.06]} c="#FFFFFF" emissive="#FFF7D6" e={1.2} r={[0, x < 0 ? 0.6 : -0.6, 0]} />
      </group>
    ))}
    {/* voyant ON AIR */}
    <Box p={[-1.35, 0.55, -D / 2 + 0.08]} s={[0.4, 0.14, 0.03]} c="#7F1D1D" emissive="#EF4444" e={1.4} />
  </>
);

/** 05 — Terrasse */
const Terrace: React.FC = () => (
  <>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[W - 0.1, D - 0.1]} />
      <meshStandardMaterial color="#B08A5A" />
    </mesh>
    {/* lattes du plancher */}
    {Array.from({ length: 11 }).map((_, i) => (
      <Box key={i} p={[-W / 2 + 0.2 + i * 0.32, 0.015, 0]} s={[0.01, 0.005, D - 0.1]} c="#8A6A42" />
    ))}
    {[[-0.8, -0.2, '#FFD42A'], [0.9, 0.3, '#F77F00']].map(([x, z, c]) => (
      <group key={String(c)} position={[x as number, 0, z as number]}>
        <Cyl p={[0, 0.3, 0]} r={0.015} h={0.6} c="#57534E" />
        <mesh position={[0, 0.62, 0]} castShadow>
          <coneGeometry args={[0.45, 0.18, 8]} />
          <meshStandardMaterial color={c as string} flatShading />
        </mesh>
        <Cyl p={[0, 0.18, 0]} r={0.22} h={0.03} c="#FAFAF9" />
        <Chair p={[0.3, 0, 0]} rot={-Math.PI / 2} c="#FAFAF9" />
        <Chair p={[-0.3, 0, 0]} rot={Math.PI / 2} c="#FAFAF9" />
      </group>
    ))}
    <Box p={[0, 0.1, D / 2 - 0.25]} s={[1.2, 0.06, 0.2]} c="#8A6A42" />
    {[-1.55, 1.55].map((x) => (
      <group key={x}>
        <Box p={[x, 0.12, -0.6]} s={[0.3, 0.24, 0.9]} c="#78716C" />
        <Plant p={[x, 0.2, -0.85]} s={1.1} />
        <Plant p={[x, 0.2, -0.35]} s={0.9} />
      </group>
    ))}
    {/* garde-corps vitré */}
    {([[0, D / 2], [0, -D / 2]] as const).map(([x, z]) => (
      <mesh key={z} position={[x, 0.2, z]}>
        <boxGeometry args={[W, 0.4, 0.02]} />
        <meshPhysicalMaterial color="#DDF1FB" transparent opacity={0.35} roughness={0.05} />
      </mesh>
    ))}
    {([[W / 2, 0], [-W / 2, 0]] as const).map(([x]) => (
      <mesh key={x} position={[x, 0.2, 0]}>
        <boxGeometry args={[0.02, 0.4, D]} />
        <meshPhysicalMaterial color="#DDF1FB" transparent opacity={0.35} roughness={0.05} />
      </mesh>
    ))}
  </>
);

const INTERIORS = [ConnectedClassroom, ComputerLab, Coworking, Studio, Terrace];

/** Façade vitrée avec montants (sauf sur la terrasse). */
const Facade: React.FC<{ glassOpacity: React.RefObject<number> }> = ({ glassOpacity }) => {
  const mats = useRef<THREE.MeshPhysicalMaterial[]>([]);
  useFrame(() => {
    mats.current.forEach((m) => {
      if (m) m.opacity = glassOpacity.current ?? 0.4;
    });
  });
  const glass = (key: string, pos: V3, size: V3, i: number) => (
    <mesh key={key} position={pos}>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        ref={(m) => {
          if (m) mats.current[i] = m;
        }}
        color="#BFE3F5"
        transparent
        opacity={0.4}
        roughness={0.05}
        metalness={0.1}
        depthWrite={false}
      />
    </mesh>
  );
  const mullions: V3[] = [];
  for (let x = -W / 2; x <= W / 2 + 0.01; x += W / 8) mullions.push([x, H / 2, D / 2], [x, H / 2, -D / 2]);
  for (let z = -D / 2; z <= D / 2 + 0.01; z += D / 5) mullions.push([W / 2, H / 2, z], [-W / 2, H / 2, z]);
  return (
    <>
      {glass('f', [0, H / 2, D / 2], [W, H - SLAB, 0.02], 0)}
      {glass('r', [W / 2, H / 2, 0], [0.02, H - SLAB, D], 1)}
      {glass('l', [-W / 2, H / 2, 0], [0.02, H - SLAB, D], 2)}
      {/* mur du fond plein (supports d'écrans) */}
      <Box p={[0, H / 2, -D / 2]} s={[W, H - SLAB, 0.06]} c="#EDEBE6" />
      {mullions.map((p, i) => (
        <Box key={i} p={p} s={[0.035, H - SLAB, 0.035]} c="#D6D3D1" />
      ))}
    </>
  );
};

interface FloorProps {
  index: number;
  total: number;
  number: string;
  progressRef: React.RefObject<number>;
  glassOpacity: React.RefObject<number>;
  register: (el: THREE.Group | null) => void;
}

const Floor: React.FC<FloorProps> = ({ index, total, number, progressRef, glassOpacity, register }) => {
  const ref = useRef<THREE.Group | null>(null);
  const isRoof = index === total - 1;
  const Interior = INTERIORS[index] ?? ConnectedClassroom;

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const explode = smooth(0.55, 0.85, p);
    if (ref.current) ref.current.position.y = index * (H + explode * 0.9) - (total * H) / 2;
  });

  return (
    <group
      ref={(g) => {
        ref.current = g;
        register(g);
      }}
    >
      {/* dalle */}
      <Box p={[0, -SLAB / 2, 0]} s={[W + 0.12, SLAB, D + 0.12]} c="#F7F5F2" />
      {/* bandeau de couleur de l'étage sur le nez de dalle */}
      <Box p={[0, -SLAB / 2, D / 2 + 0.065]} s={[W + 0.12, SLAB * 0.6, 0.01]} c={FLOOR_ACCENTS[index]} emissive={FLOOR_ACCENTS[index]} e={0.25} />
      <FloorMark number={number} color={FLOOR_ACCENTS[index]} />
      <Interior />
      {!isRoof && <Facade glassOpacity={glassOpacity} />}
    </group>
  );
};

interface ModelProps {
  progressRef: React.RefObject<number>;
  floors: BuildingFloorLabel[];
  floorGroups: React.RefObject<(THREE.Object3D | null)[]>;
  labelEls: React.RefObject<(HTMLElement | null)[]>;
}

const Model: React.FC<ModelProps> = ({ progressRef, floors, floorGroups, labelEls }) => {
  const ref = useRef<THREE.Group>(null);
  const glassOpacity = useRef(0.4);
  const { camera } = useThree();
  useFrame(() => {
    const g = ref.current;
    const p = progressRef.current ?? 0;
    // Pendant l'éclatement : la caméra recule et l'empilement est recentré, pour garder les 5 étages à l'écran
    const explode = smooth(0.55, 0.85, p);
    const zGoal = 10.5 + explode * 8;
    camera.position.z += (zGoal - camera.position.z) * 0.12;
    if (g) {
      const yGoal = -explode * ((floors.length - 1) * 0.9) * 0.36;
      g.position.y += (yGoal - g.position.y) * 0.12;
      // façade (0) → dessus (≈0.3) → 3/4 plongeant (≈0.55 et après)
      const toTop = smooth(0.05, 0.28, p);
      const toThreeQuarter = smooth(0.32, 0.55, p);
      const targetX = toTop * 1.2 - toThreeQuarter * 0.72;
      const targetY = toTop * 0.2 + toThreeQuarter * 0.6 + p * 0.25;
      g.rotation.x += (targetX - g.rotation.x) * 0.12;
      g.rotation.y += (targetY - g.rotation.y) * 0.12;
    }
    // la façade s'efface quand le bâtiment s'éclate, pour voir l'intérieur des salles
    glassOpacity.current = 0.45 - smooth(0.5, 0.8, p) * 0.33;
    labelEls.current?.forEach((el, i) => {
      if (el) el.style.opacity = String(smooth(0.58 + i * 0.025, 0.72 + i * 0.025, p));
    });
  });
  return (
    <group ref={ref}>
      {/* parvis */}
      <mesh position={[0, -(floors.length * H) / 2 - SLAB - 0.02, 0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[W + 1.6, D + 2]} />
        <meshStandardMaterial color="#E7E2D6" />
      </mesh>
      {floors.map((f, i) => (
        <Floor
          key={f.number}
          index={i}
          total={floors.length}
          number={f.number}
          progressRef={progressRef}
          glassOpacity={glassOpacity}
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
  const [frameRef, frameloop] = useVisibleFrameloop<HTMLDivElement>();
  const anchors = floors.map(() => ({ position: LABEL_ANCHOR }));

  return (
    <div ref={frameRef} className="relative w-full h-full">
      <Canvas frameloop={frameloop} shadows dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} aria-label="Maquette 3D de la bibliothèque">
        <PerspectiveCamera makeDefault position={[0, 0.8, 10.5]} fov={34} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 9, 6]} intensity={1.35} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-5, 3, -4]} intensity={0.35} />
        <Model progressRef={progressRef} floors={floors} floorGroups={floorGroups} labelEls={labelEls} />
        <ScreenProjector items={anchors} targets={labelEls} objects={floorGroups} />
      </Canvas>
      {/* Étiquettes des étages avec lignes de repère */}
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
              <span className="block w-8 sm:w-14 h-px" style={{ backgroundColor: FLOOR_ACCENTS[i] }} />
              <span className="block w-2 h-2 rounded-full" style={{ backgroundColor: FLOOR_ACCENTS[i] }} />
              <span className="flex items-center gap-2 rounded-xl bg-white/95 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] border border-black/5 pl-1.5 pr-3 py-1.5">
                <span className="font-condensed text-sm leading-none rounded-md px-1.5 py-1" style={{ backgroundColor: FLOOR_ACCENTS[i], color: i === 4 ? '#12100E' : '#FFFFFF' }}>
                  {f.number}
                </span>
                <span>
                  <span className="block text-xs sm:text-[13px] font-semibold text-[#0A0A0A] leading-tight">{f.label}</span>
                  <span className="block text-[10px] sm:text-[11px] text-[#78716C] leading-tight">{f.detail}</span>
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuildingScene;
