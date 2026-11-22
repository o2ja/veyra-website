import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NAVY = "#0b1f3a";
const BLUE = "#16325b";
const SLATE = "#64748b";

type PlaneSpec = { pos: [number, number, number]; size: [number, number]; color: string; phase: number; rows: number };

const PLANES: PlaneSpec[] = [
  { pos: [-3.2, 0.9, -1.2], size: [3.4, 2.2], color: SLATE, phase: 0.2, rows: 6 },
  { pos: [0.9, 1.5, 0.4], size: [4.2, 2.7], color: NAVY, phase: 1.4, rows: 8 },
  { pos: [4.4, 0.6, -0.8], size: [3.2, 2.0], color: BLUE, phase: 2.6, rows: 5 },
  { pos: [-0.8, 3.2, -2.4], size: [3.0, 1.9], color: SLATE, phase: 3.3, rows: 5 },
  { pos: [3.2, 3.6, -1.6], size: [2.4, 1.6], color: NAVY, phase: 4.4, rows: 4 },
];

function DataPlane({ spec }: { spec: PlaneSpec }) {
  const group = useRef<THREE.Group>(null);
  const { fill, edges, rows } = useMemo(() => {
    const [w, h] = spec.size;
    const fill = new THREE.PlaneGeometry(w, h);
    const edges = new THREE.EdgesGeometry(fill);
    const pts: number[] = [];
    for (let i = 1; i < spec.rows; i++) {
      const y = h / 2 - (h * i) / spec.rows;
      const x1 = w / 2 - 0.18 - ((i * 37) % 5) * 0.16;
      pts.push(-w / 2 + 0.18, y, 0, x1, y, 0);
    }
    const rows = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return { fill, edges, rows };
  }, [spec]);

  useEffect(() => () => [fill, edges, rows].forEach((g) => g.dispose()), [fill, edges, rows]);

  useFrame(({ clock }) => {
    if (group.current) group.current.position.y = spec.pos[1] + Math.sin(clock.elapsedTime * 0.45 + spec.phase) * 0.14;
  });

  return (
    <group ref={group} position={spec.pos}>
      <mesh geometry={fill}>
        <meshBasicMaterial color={spec.color} transparent opacity={0.04} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={spec.color} transparent opacity={0.5} />
      </lineSegments>
      <lineSegments geometry={rows}>
        <lineBasicMaterial color={spec.color} transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

function Rig() {
  const world = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock, camera }, delta) => {
    const k = 1 - Math.exp(-delta * 2.2);
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * k;
    camera.position.y += (9 + pointer.y * 0.5 - camera.position.y) * k;
    camera.lookAt(0, 1.4, 0);
    if (world.current) world.current.rotation.y = -0.62 + Math.sin(clock.elapsedTime * 0.12) * 0.05;
  });
  return (
    <group ref={world}>
      <gridHelper args={[26, 26, NAVY, "#cbd5e1"]} position={[0, -0.6, 0]} material-transparent material-opacity={0.75} />
      {PLANES.map((p, i) => (
        <DataPlane key={i} spec={p} />
      ))}
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 9, 11], fov: 32, near: 0.1, far: 60 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <Rig />
      </Canvas>
    </div>
  );
}
