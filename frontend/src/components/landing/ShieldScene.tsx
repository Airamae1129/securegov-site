import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { BRAND, SHIELD_SEGMENTS, SHIELD_TOP, STAR_CENTRES, starPoints } from "./brand";

// Brand geometry is a 100 × 110 box with y pointing down; the scene uses units with y up.
const S = 42;
const tx = (x: number) => (x - 50) / S;
const ty = (y: number) => (55 - y) / S;

function shieldShape(from: number, to: number, start: [number, number]) {
  const s = new THREE.Shape();
  s.moveTo(tx(start[0]), ty(start[1]));
  for (const seg of SHIELD_SEGMENTS.slice(from, to)) {
    if (seg.c) s.bezierCurveTo(tx(seg.c[0][0]), ty(seg.c[0][1]), tx(seg.c[1][0]), ty(seg.c[1][1]), tx(seg.c[2][0]), ty(seg.c[2][1]));
    else if (seg.q) s.quadraticCurveTo(tx(seg.q[0][0]), ty(seg.q[0][1]), tx(seg.q[1][0]), ty(seg.q[1][1]));
  }
  s.closePath();
  return s;
}

function ShieldCore() {
  const spin = useRef<THREE.Group>(null!);

  // Official mark: whole shield extruded in the right-half blue, the left half laid over its
  // front face in navy, and twelve gold stars in a ring on top.
  const shieldGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(shieldShape(0, 8, SHIELD_TOP), {
      depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3, curveSegments: 28,
    });
    g.translate(0, 0, -0.11);
    return g;
  }, []);
  const leftHalf = useMemo(() => new THREE.ShapeGeometry(shieldShape(4, 8, [50, 106]), 28), []);
  const stars = useMemo(() => {
    const geos = STAR_CENTRES.map(([cx, cy]) => {
      const pts = starPoints(cx, cy);
      const st = new THREE.Shape();
      st.moveTo(tx(pts[0][0]), ty(pts[0][1]));
      pts.slice(1).forEach(([x, y]) => st.lineTo(tx(x), ty(y)));
      st.closePath();
      return new THREE.ShapeGeometry(st);
    });
    return geos;
  }, []);

  const edges = useMemo(() => new THREE.EdgesGeometry(shieldGeo, 18), [shieldGeo]);

  const ringPoints = useMemo(() => {
    const n = 90;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * 2.05;
      pos[i * 3 + 1] = Math.sin(a) * 2.05 * 0.36;
      pos[i * 3 + 2] = Math.sin(a) * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    spin.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.55;
    const p = state.pointer;
    spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, p.y * 0.18, 0.05);
    spin.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <group ref={spin}>
      <mesh geometry={shieldGeo}>
        <meshStandardMaterial color={BRAND.blue} emissive={BRAND.blue} emissiveIntensity={0.35} metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh geometry={leftHalf} position={[0, 0, 0.162]}>
        <meshStandardMaterial color={BRAND.navy} emissive={BRAND.navy} emissiveIntensity={0.4} metalness={0.35} roughness={0.35} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#8FA9DA" transparent opacity={0.7} />
      </lineSegments>
      {stars.map((g, i) => (
        <mesh key={i} geometry={g} position={[0, 0, 0.17]}>
          <meshStandardMaterial color={BRAND.gold} emissive={BRAND.gold} emissiveIntensity={0.45} metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.05, 0.008, 8, 128]} />
        <meshBasicMaterial color="#0A84FF" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, 0, 0]}>
        <torusGeometry args={[1.7, 0.005, 8, 128]} />
        <meshBasicMaterial color="#A98BF0" transparent opacity={0.4} />
      </mesh>
      <points geometry={ringPoints} rotation={[0, 0, 0]}>
        <pointsMaterial color="#A98BF0" size={0.045} transparent opacity={0.9} sizeAttenuation />
      </points>
    </group>
  );
}

function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 5.2;
      pos[i * 3 + 1] = -3 + Math.random() * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
      speed[i] = 0.25 + Math.random() * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.userData.speed = speed;
    return g;
  }, [count]);

  useFrame((_, delta) => {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const speed = geo.userData.speed as Float32Array;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + speed[i] * delta;
      if (y > 3.2) y = -3.2;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#7C4DDB" size={0.03} transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export default function ShieldScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 4]} intensity={42} color="#7C4DDB" />
      <pointLight position={[-4, -2, 3]} intensity={26} color="#0A84FF" />
      <ShieldCore />
      <Particles />
    </Canvas>
  );
}
