import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, QuadraticBezierLine } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, MultiLineString, MultiPolygon, Polygon, Position } from 'geojson';
import countriesTopo from 'world-atlas/countries-110m.json';
import { ScreenProjector } from './ScreenProjector';
import { useVisibleFrameloop } from "./useVisibleFrameloop";

/* Globe terrestre interactif : continents en points, frontières des pays (Natural Earth,
   domaine public, via world-atlas), arcs depuis Korhogo et repères cliquables des partenaires.
   On le fait tourner à la souris ou au doigt. */

export interface GlobePoint {
  id: string;
  lat: number;
  lng: number;
  label: string; // ville
  sublabel: string; // établissement
}

export interface GlobeProps {
  origin: { lat: number; lng: number; label: string };
  points: GlobePoint[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Appelé dès que l'utilisateur fait tourner le globe lui-même. */
  onInteract?: () => void;
  /** Densité des points de terre (réduite sur mobile). */
  density?: number;
  dragHint: string;
}

const R = 2;
const DEG = 180 / Math.PI;

function toVec(lat: number, lng: number, r = R): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

const world = countriesTopo as unknown as Topology<{ countries: GeometryCollection }>;

/** Carte des terres (équirectangulaire) dessinée une fois dans un canvas, pour savoir où poser les points. */
function buildLandMask(width = 1024, height = 512): (lat: number, lng: number) => boolean {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return () => false;
  const fc = feature(world, world.objects.countries) as unknown as { features: Feature<Polygon | MultiPolygon>[] };
  const px = (lng: number) => ((lng + 180) / 360) * width;
  const py = (lat: number) => ((90 - lat) / 180) * height;

  ctx.fillStyle = '#fff';
  const drawRing = (ring: Position[], offset: number) => {
    // « déroule » les longitudes pour les anneaux qui traversent l'antiméridien
    let prev = ring[0][0];
    let acc = prev;
    ring.forEach(([lng, lat], i) => {
      if (i > 0) {
        let d = lng - prev;
        if (d > 180) d -= 360;
        if (d < -180) d += 360;
        acc += d;
        prev = lng;
      }
      const x = px(acc) + offset;
      if (i === 0) ctx.moveTo(x, py(lat));
      else ctx.lineTo(x, py(lat));
    });
    ctx.closePath();
  };
  for (const f of fc.features) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const offset of [-width, 0, width]) {
      ctx.beginPath();
      polys.forEach((poly) => poly.forEach((ring) => drawRing(ring, offset)));
      ctx.fill('evenodd');
    }
  }
  const data = ctx.getImageData(0, 0, width, height).data;
  return (lat, lng) => {
    const x = Math.min(width - 1, Math.max(0, Math.floor(px(lng))));
    const y = Math.min(height - 1, Math.max(0, Math.floor(py(lat))));
    return data[(y * width + x) * 4 + 3] > 128;
  };
}

const LandDots: React.FC<{ count: number }> = ({ count }) => {
  const positions = useMemo(() => {
    const isLand = buildLandMask();
    const pts: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const x = Math.cos(th) * rad;
      const z = Math.sin(th) * rad;
      const lat = 90 - Math.acos(y) * DEG;
      let lng = Math.atan2(z, -x) * DEG - 180;
      if (lng < -180) lng += 360;
      if (isLand(lat, lng)) pts.push(x * R * 1.003, y * R * 1.003, z * R * 1.003);
    }
    return new Float32Array(pts);
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#9FE3BF" size={0.028} sizeAttenuation transparent opacity={0.95} />
    </points>
  );
};

/** Frontières des pays. */
const Borders: React.FC = () => {
  const geometry = useMemo(() => {
    const m = mesh(world, world.objects.countries) as unknown as MultiLineString;
    const verts: number[] = [];
    m.coordinates.forEach((line) => {
      for (let i = 1; i < line.length; i++) {
        const [lng1, lat1] = line[i - 1];
        const [lng2, lat2] = line[i];
        if (Math.abs(lng1 - lng2) > 180) continue;
        const a = toVec(lat1, lng1, R * 1.004);
        const b = toVec(lat2, lng2, R * 1.004);
        verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#FFFFFF" transparent opacity={0.22} />
    </lineSegments>
  );
};

const Atmosphere: React.FC = () => (
  <mesh scale={1.12}>
    <sphereGeometry args={[R, 48, 48]} />
    <shaderMaterial
      transparent
      side={THREE.BackSide}
      blending={THREE.AdditiveBlending}
      depthWrite={false}
      vertexShader={`varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
      fragmentShader={`varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 3.0); gl_FragColor = vec4(0.23,0.66,0.86,1.0) * i; }`}
    />
  </mesh>
);

const Stars: React.FC<{ count: number }> = ({ count }) => {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 25);
      arr.set([v.x, v.y, v.z], i * 3);
    }
    return arr;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FFFFFF" size={0.05} sizeAttenuation transparent opacity={0.6} />
    </points>
  );
};

const Arc: React.FC<{ from: THREE.Vector3; to: THREE.Vector3; active: boolean }> = ({ from, to, active }) => {
  const mid = useMemo(() => {
    const m = from.clone().add(to).multiplyScalar(0.5);
    const lift = 1 + Math.min(0.45, from.distanceTo(to) * 0.12);
    return m.normalize().multiplyScalar(R * lift);
  }, [from, to]);
  return (
    <QuadraticBezierLine
      start={from}
      end={to}
      mid={mid}
      color={active ? '#F77F00' : '#FFD42A'}
      lineWidth={active ? 2.4 : 0.9}
      transparent
      opacity={active ? 1 : 0.4}
    />
  );
};

/** Amène la caméra face au partenaire sélectionné, sauf pendant que l'utilisateur fait tourner le globe. */
const FocusRig: React.FC<{ target: THREE.Vector3; controls: React.RefObject<OrbitControlsImpl | null>; userDragging: React.RefObject<boolean> }> = ({
  target,
  controls,
  userDragging,
}) => {
  const { camera } = useThree();
  const animating = useRef(true);
  useEffect(() => {
    animating.current = true;
  }, [target]);
  useFrame((_, delta) => {
    if (!animating.current || userDragging.current) return;
    const dist = camera.position.length();
    const goal = target.clone().normalize().multiplyScalar(dist);
    camera.position.lerp(goal, 1 - Math.pow(0.04, delta)).setLength(dist);
    controls.current?.update();
    if (camera.position.distanceTo(goal) < 0.01) animating.current = false;
  });
  return null;
};

export const Globe: React.FC<GlobeProps> = ({ origin, points, activeId, onSelect, onInteract, density = 16000, dragHint }) => {
  const controls = useRef<OrbitControlsImpl | null>(null);
  const userDragging = useRef(false);
  const labelEls = useRef<(HTMLElement | null)[]>([]);
  const [frameRef, frameloop] = useVisibleFrameloop<HTMLDivElement>();
  const originVec = useMemo(() => toVec(origin.lat, origin.lng), [origin.lat, origin.lng]);
  const targets = useMemo(() => points.map((p) => ({ ...p, vec: toVec(p.lat, p.lng) })), [points]);
  const active = targets.find((p) => p.id === activeId) ?? targets[0];
  // On vise le milieu entre Korhogo et le partenaire pour voir l'arc en entier
  const focus = useMemo(() => originVec.clone().add(active.vec).normalize().multiplyScalar(R), [originVec, active]);

  const markers = [
    { position: originVec.toArray() as [number, number, number] },
    ...targets.map((p) => ({ position: p.vec.toArray() as [number, number, number] })),
  ];

  return (
    <div ref={frameRef} className="relative w-full h-full select-none">
      <Canvas frameloop={frameloop} dpr={[1, 1.5]} camera={{ position: [0, 1.2, 6.2], fov: 40 }} gl={{ antialias: true, alpha: true }} aria-label="Globe terrestre des partenaires" style={{ cursor: 'grab' }}>
        <Stars count={density > 9000 ? 1400 : 500} />
        <mesh>
          <sphereGeometry args={[R, 64, 64]} />
          <meshBasicMaterial color="#0B2A3F" />
        </mesh>
        <Atmosphere />
        <LandDots count={density} />
        <Borders />
        {targets.map((p) => (
          <Arc key={p.id} from={originVec} to={p.vec} active={p.id === active.id} />
        ))}
        {targets.map((p) => (
          <mesh key={`${p.id}-dot`} position={p.vec}>
            <sphereGeometry args={[p.id === active.id ? 0.055 : 0.035, 16, 16]} />
            <meshBasicMaterial color={p.id === active.id ? '#F77F00' : '#FFD42A'} />
          </mesh>
        ))}
        <mesh position={originVec}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#2FD08A" />
        </mesh>
        <OrbitControls
          ref={controls}
          enablePan={false}
          enableZoom
          minDistance={3.4}
          maxDistance={9}
          rotateSpeed={0.55}
          enableDamping
          dampingFactor={0.08}
          onStart={() => {
            userDragging.current = true;
            onInteract?.();
          }}
          onEnd={() => {
            userDragging.current = false;
          }}
        />
        <FocusRig target={focus} controls={controls} userDragging={userDragging} />
        <ScreenProjector items={markers} targets={labelEls} occludeSphere />
      </Canvas>

      {/* Repères HTML : Korhogo + universités partenaires (cliquables) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          ref={(el) => {
            labelEls.current[0] = el;
          }}
          className="absolute left-0 top-0 will-change-transform"
          style={{ visibility: 'hidden' }}
        >
          {/* Korhogo : étiquette à gauche du point, pour ne pas gêner les partenaires voisins */}
          <span className="block -translate-x-[calc(100%+10px)] -translate-y-1/2 whitespace-nowrap rounded-full bg-[#00703C] text-white text-[10px] font-semibold px-2 py-0.5 shadow">
            {origin.label}
          </span>
        </div>
        {targets.map((p, i) => {
          const isActive = p.id === active.id;
          // Partenaire tout proche de Korhogo et plus au sud (ex. Abidjan) : étiquette sous le point
          const below = Math.abs(p.lat - origin.lat) < 10 && Math.abs(p.lng - origin.lng) < 10 && p.lat < origin.lat;
          return (
            <div
              key={p.id}
              ref={(el) => {
                labelEls.current[i + 1] = el;
              }}
              className="absolute left-0 top-0 will-change-transform"
              style={{ visibility: 'hidden', zIndex: isActive ? 2 : 1 }}
            >
              <button
                type="button"
                onClick={() => onSelect(p.id)}
                className={`pointer-events-auto block -translate-x-1/2 ${below ? 'translate-y-[8px]' : '-translate-y-[calc(100%+8px)]'} whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-colors ${
                  isActive ? 'bg-[#F77F00] text-[#12100E]' : 'bg-white/90 text-[#0A0A0A] hover:bg-[#FFD42A]'
                }`}
              >
                {p.label}
                {isActive && <span className="block text-[9px] font-medium opacity-80 max-w-[180px] truncate">{p.sublabel}</span>}
              </button>
            </div>
          );
        })}
      </div>

      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-white/50 pointer-events-none whitespace-nowrap">
        ⟲ {dragHint}
      </p>
    </div>
  );
};

export default Globe;
