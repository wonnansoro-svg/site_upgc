import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { QuadraticBezierLine } from '@react-three/drei';
import * as THREE from 'three';

/* Globe en points (dot-matrix) avec arcs de Korhogo vers les partenaires, sur fond étoilé. */

export interface GlobePoint {
  id: string;
  lat: number;
  lng: number;
}

export interface GlobeProps {
  origin: { lat: number; lng: number };
  points: GlobePoint[];
  activeId: string;
  /** Nombre de points du globe (réduit sur mobile). */
  density?: number;
}

const R = 2;

function toVec(lat: number, lng: number, r = R): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

const DotSphere: React.FC<{ count: number }> = ({ count }) => {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      arr.set([Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R], i * 3);
    }
    return arr;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FFFFFF" size={0.022} sizeAttenuation transparent opacity={0.75} />
    </points>
  );
};

const Stars: React.FC<{ count: number }> = ({ count }) => {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(12 + Math.random() * 25);
      arr.set([v.x, v.y, v.z], i * 3);
    }
    return arr;
  }, [count]);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.005;
  });
  return (
    <points ref={ref}>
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
    // Hauteur d'arc modérée, plafonnée pour les destinations lointaines
    const lift = 1 + Math.min(0.45, from.distanceTo(to) * 0.12);
    return m.normalize().multiplyScalar(R * lift);
  }, [from, to]);
  return (
    <QuadraticBezierLine
      start={from}
      end={to}
      mid={mid}
      color={active ? '#F77F00' : '#FFD42A'}
      lineWidth={active ? 2.2 : 0.8}
      transparent
      opacity={active ? 1 : 0.35}
    />
  );
};

const GlobeModel: React.FC<GlobeProps> = ({ origin, points, activeId, density = 3200 }) => {
  const group = useRef<THREE.Group>(null);
  const originVec = useMemo(() => toVec(origin.lat, origin.lng), [origin]);
  const targets = useMemo(() => points.map((p) => ({ ...p, vec: toVec(p.lat, p.lng) })), [points]);
  const active = targets.find((p) => p.id === activeId) ?? targets[0];

  // Fait pivoter le globe pour amener l'arc actif face à la caméra
  const goal = useMemo(() => {
    const mid = originVec.clone().add(active.vec).normalize();
    return { y: -Math.atan2(mid.x, mid.z), x: Math.asin(mid.y) * 0.6 };
  }, [active, originVec]);

  useFrame((_, d) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.pow(0.05, d);
    // chemin le plus court en Y
    let dy = goal.y - g.rotation.y;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    g.rotation.y += dy * k;
    g.rotation.x += (goal.x - g.rotation.x) * k;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#050505" />
      </mesh>
      <DotSphere count={density} />
      {targets.map((p) => (
        <Arc key={p.id} from={originVec} to={p.vec} active={p.id === active.id} />
      ))}
      {targets.map((p) => (
        <mesh key={`${p.id}-dot`} position={p.vec}>
          <sphereGeometry args={[p.id === active.id ? 0.05 : 0.03, 12, 12]} />
          <meshBasicMaterial color={p.id === active.id ? '#F77F00' : '#FFD42A'} />
        </mesh>
      ))}
      <mesh position={originVec}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#009E60" />
      </mesh>
    </group>
  );
};

export const Globe: React.FC<GlobeProps> = (props) => (
  <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6.2], fov: 40 }} gl={{ antialias: true, alpha: true }} aria-label="Globe des partenaires">
    <Stars count={(props.density ?? 3200) > 2000 ? 1400 : 500} />
    <GlobeModel {...props} />
  </Canvas>
);

export default Globe;
