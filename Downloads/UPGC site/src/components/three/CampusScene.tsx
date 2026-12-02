import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import type { Vec3 } from '../../types';
import { ScreenProjector } from './ScreenProjector';
import { useTextTexture } from './textTexture';
import { useVisibleFrameloop } from "./useVisibleFrameloop";

/* Maquette d'architecte low-poly du campus (illustrative). Couleurs : bâtiments blancs/gris,
   arbres vert sapin, accents aux couleurs UPGC (orange, vert, bleu ciel). */

const ORANGE = '#F77F00';
const GREEN = '#009E60';
const BLUE = '#3AA8DC';
const FIR = '#1F5C3A';
const WHITE = '#FAFAF7';
const GREY = '#E4E2DC';

export interface SceneHotspot {
  id: string;
  position: Vec3;
  label: string;
  stat?: string;
}

export interface SceneSign {
  id: string;
  text: string;
  position: Vec3;
  color: string;
}

export interface CampusSceneProps {
  target: Vec3;
  zoom: number;
  hotspots: SceneHotspot[];
  signs: SceneSign[];
}

const SIGN_H = 0.42;

/** Panneau de nom posé sur le toit, tourné face à la caméra isométrique. */
const BuildingSign: React.FC<SceneSign> = ({ text, position, color }) => {
  const { texture, aspect } = useTextTexture(text, { background: color, color: '#FFFFFF', size: 72, accent: '#FFFFFF33' });
  const w = SIGN_H * aspect;
  const postH = 0.22;
  return (
    <group position={position} rotation={[0, Math.PI / 4, 0]}>
      {[-w * 0.35, w * 0.35].map((x) => (
        <mesh key={x} position={[x, postH / 2, -0.02]}>
          <boxGeometry args={[0.05, postH, 0.05]} />
          <meshStandardMaterial color="#57534E" />
        </mesh>
      ))}
      <mesh position={[0, postH + SIGN_H / 2, -0.03]} castShadow>
        <boxGeometry args={[w + 0.04, SIGN_H + 0.04, 0.04]} />
        <meshStandardMaterial color="#1C1917" />
      </mesh>
      <mesh position={[0, postH + SIGN_H / 2, 0]}>
        <planeGeometry args={[w, SIGN_H]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
};

interface BuildingProps {
  position: Vec3;
  size: Vec3;
  roof?: string;
  windows?: boolean;
}

const Building: React.FC<BuildingProps> = ({ position, size, roof = GREY, windows = true }) => {
  const [w, h, d] = size;
  const winRefs = useRef<THREE.MeshStandardMaterial[]>([]);
  const rows = Math.max(1, Math.floor(h / 0.9));
  const cols = Math.max(1, Math.floor(w / 0.8));
  const phases = useMemo(() => Array.from({ length: rows * cols }, () => Math.random() * 10), [rows, cols]);

  // Les lumières des salles s'allument et s'éteignent doucement
  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    winRefs.current.forEach((m, i) => {
      if (!m) return;
      m.emissiveIntensity = Math.sin(time * 0.6 + phases[i]) > 0.55 ? 1.2 : 0.05;
    });
  });

  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={WHITE} roughness={0.9} />
      </mesh>
      <mesh position={[0, h + 0.06, 0]} castShadow>
        <boxGeometry args={[w + 0.12, 0.12, d + 0.12]} />
        <meshStandardMaterial color={roof} roughness={0.7} />
      </mesh>
      {windows &&
        Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const idx = r * cols + c;
            return (
              <mesh key={idx} position={[-w / 2 + (c + 0.5) * (w / cols), 0.55 + r * 0.9, d / 2 + 0.01]}>
                <planeGeometry args={[0.38, 0.38]} />
                <meshStandardMaterial
                  ref={(m) => {
                    if (m) winRefs.current[idx] = m;
                  }}
                  color="#CFD8DC"
                  emissive="#FFD42A"
                  emissiveIntensity={0.05}
                />
              </mesh>
            );
          })
        )}
    </group>
  );
};

const Tree: React.FC<{ position: Vec3; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.25, 0]} castShadow>
      <cylinderGeometry args={[0.06, 0.08, 0.5, 6]} />
      <meshStandardMaterial color="#6B4F3A" />
    </mesh>
    <mesh position={[0, 0.85, 0]} castShadow>
      <coneGeometry args={[0.4, 1, 7]} />
      <meshStandardMaterial color={FIR} flatShading />
    </mesh>
  </group>
);

/** Bus universitaire qui fait le tour du campus. */
const Bus: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [new THREE.Vector3(-11, 0, -7), new THREE.Vector3(11, 0, -7), new THREE.Vector3(11, 0, 15), new THREE.Vector3(-11, 0, 15)],
        true,
        'catmullrom',
        0.05
      ),
    []
  );
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = (clock.elapsedTime * 0.02) % 1;
    const p = curve.getPointAt(t);
    const next = curve.getPointAt((t + 0.002) % 1);
    g.position.set(p.x, 0.25, p.z);
    g.lookAt(next.x, 0.25, next.z);
  });
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.45, 1.3]} />
        <meshStandardMaterial color={ORANGE} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.52, 0.16, 1.1]} />
        <meshStandardMaterial color="#20313A" />
      </mesh>
    </group>
  );
};

/** Étudiants (petites silhouettes) qui marchent sur l'esplanade. */
const Walkers: React.FC = () => {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const people = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        from: new THREE.Vector3(-4 + Math.random() * 8, 0, -1 + Math.random() * 8),
        to: new THREE.Vector3(-4 + Math.random() * 8, 0, -1 + Math.random() * 8),
        speed: 0.08 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
        color: [ORANGE, GREEN, BLUE, '#FFD42A', '#44403C'][i % 5],
      })),
    []
  );
  useFrame(({ clock }) => {
    people.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      const k = (Math.sin(clock.elapsedTime * p.speed + p.phase) + 1) / 2;
      m.position.lerpVectors(p.from, p.to, k);
      m.position.y = 0.2 + Math.abs(Math.sin(clock.elapsedTime * 6 + p.phase)) * 0.03;
    });
  });
  return (
    <>
      {people.map((p, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} castShadow>
          <capsuleGeometry args={[0.07, 0.22, 2, 6]} />
          <meshStandardMaterial color={p.color} />
        </mesh>
      ))}
    </>
  );
};

/** Drapeau ivoirien qui flotte devant la Présidence. */
const Flag: React.FC<{ position: Vec3 }> = ({ position }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * 2) * 0.25;
  });
  return (
    <group position={position}>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 2.8, 6]} />
        <meshStandardMaterial color="#9CA3AF" />
      </mesh>
      <group ref={ref} position={[0, 2.5, 0]}>
        {[ORANGE, '#FFFFFF', GREEN].map((c, i) => (
          <mesh key={c} position={[0.15 + i * 0.3, 0, 0]}>
            <planeGeometry args={[0.3, 0.55]} />
            <meshStandardMaterial color={c} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const Hotspot = React.forwardRef<HTMLDivElement, SceneHotspot>(({ label, stat }, ref) => {
  const [open, setOpen] = useState(false);
  return (
    <div ref={ref} className="absolute left-0 top-0 will-change-transform" style={{ visibility: 'hidden' }}>
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={label}
          className="w-8 h-8 rounded-full bg-[#F77F00] text-[#12100E] text-lg font-bold shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <span className="absolute inset-0 rounded-full bg-[#F77F00] animate-ping opacity-40" aria-hidden="true" />
          <span className="relative">{open ? '–' : '+'}</span>
        </button>
        {open && (
          <div className="absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white rounded-2xl shadow-xl px-4 py-2.5 text-left">
            <p className="text-xs font-semibold text-[#0A0A0A]">{label}</p>
            {stat && <p className="text-[11px] text-[#00703C] font-semibold mt-0.5">{stat}</p>}
          </div>
        )}
      </div>
    </div>
  );
});
Hotspot.displayName = 'Hotspot';

/** Travelling fluide de la caméra isométrique vers la zone active. */
const CameraRig: React.FC<{ target: Vec3; zoom: number }> = ({ target, zoom }) => {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...target));
  const goal = useMemo(() => new THREE.Vector3(...target), [target]);
  useFrame((_, delta) => {
    const k = 1 - Math.pow(0.02, delta);
    look.current.lerp(goal, k);
    camera.position.set(look.current.x + 20, look.current.y + 20, look.current.z + 20);
    camera.lookAt(look.current);
    if (camera instanceof THREE.OrthographicCamera) {
      camera.zoom += (zoom - camera.zoom) * k;
      camera.updateProjectionMatrix();
    }
  });
  return null;
};

const CampusModel: React.FC = () => (
  <>
    {/* Sol et allées */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 4]}>
      <planeGeometry args={[34, 30]} />
      <meshStandardMaterial color="#E9E4D6" />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4]}>
      <planeGeometry args={[2, 22]} />
      <meshStandardMaterial color="#D6D0C2" />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2]}>
      <planeGeometry args={[22, 1.6]} />
      <meshStandardMaterial color="#D6D0C2" />
    </mesh>

    {/* 01 Présidence */}
    <Building position={[0, 0, -1]} size={[4, 2.6, 2.2]} roof={GREEN} />
    <Flag position={[2.8, 0, 1]} />
    {/* 02 UFR */}
    <Building position={[-6, 0, -4]} size={[3.2, 1.8, 2]} roof={ORANGE} />
    <Building position={[-6, 0, -1]} size={[3.2, 1.8, 1.6]} />
    <Building position={[-9.5, 0, -2.5]} size={[2, 2.6, 3]} roof={BLUE} />
    {/* 03 Bibliothèque */}
    <Building position={[6, 0, -3]} size={[3.6, 3, 3]} roof={BLUE} />
    {/* 04 Laboratoires */}
    <Building position={[7, 0, 5]} size={[3, 1.6, 2.4]} roof={GREEN} />
    <mesh position={[8.6, 2, 5]}>
      <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
      <meshStandardMaterial color={ORANGE} />
    </mesh>
    {/* 05 Amphithéâtres */}
    <group position={[-1, 0, 6]}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[2.2, 2.4, 1.8, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={WHITE} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[2.3, 2.3, 0.1, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={ORANGE} />
      </mesh>
    </group>
    {/* 06 Résidences & restaurant */}
    <Building position={[-8, 0, 4]} size={[2.4, 2.2, 1.4]} />
    <Building position={[-8, 0, 6.5]} size={[2.4, 2.2, 1.4]} />
    <Building position={[-4.6, 0, 5.4]} size={[1.8, 1, 1.8]} roof={ORANGE} windows={false} />
    {/* 07 Complexe sportif */}
    <group position={[0, 0.02, 12]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 4.5]} />
        <meshStandardMaterial color="#3E9B5C" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.6, 0.66, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[0.06, 4.5]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>

    {/* Arbres */}
    {(
      [
        [-3, 0, 1], [3.5, 0, 3], [-3.5, 0, 9], [4, 0, 9], [9.5, 0, 0], [10, 0, 8], [-11, 0, 1],
        [-11, 0, 8], [-5, 0, 13], [5, 0, 13], [2, 0, -5], [-2.5, 0, -5], [9, 0, -6], [-9, 0, -6],
      ] as Vec3[]
    ).map((p, i) => (
      <Tree key={i} position={p} scale={0.8 + (i % 3) * 0.2} />
    ))}

    <Bus />
    <Walkers />
  </>
);

export const CampusScene: React.FC<CampusSceneProps> = ({ target, zoom, hotspots, signs }) => {
  const hotspotEls = useRef<(HTMLDivElement | null)[]>([]);
  const [frameRef, frameloop] = useVisibleFrameloop<HTMLDivElement>();
  return (
    <div ref={frameRef} className="relative w-full h-full">
      <Canvas frameloop={frameloop} shadows dpr={[1, 1.5]} gl={{ antialias: true }} aria-label="Maquette 3D du campus">
        <color attach="background" args={['#F1EEE6']} />
        <OrthographicCamera makeDefault position={[20, 20, 20]} zoom={zoom} near={-100} far={200} />
        <CameraRig target={target} zoom={zoom} />
        <ambientLight intensity={0.75} />
        <directionalLight position={[10, 18, 6]} intensity={1.4} castShadow shadow-mapSize={[2048, 2048]}>
          <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20, 0.1, 60]} />
        </directionalLight>
        <CampusModel />
        {signs.map((s) => (
          <BuildingSign key={s.id} {...s} />
        ))}
        <ScreenProjector items={hotspots} targets={hotspotEls} />
      </Canvas>
      {/* Points d'intérêt : HTML ordinaire par-dessus le canvas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {hotspots.map((h, i) => (
          <div key={h.id} className="pointer-events-auto">
            <Hotspot
              ref={(el) => {
                hotspotEls.current[i] = el;
              }}
              {...h}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampusScene;
