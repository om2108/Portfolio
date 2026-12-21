"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Html, OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

const PALETTE = ["#38bdf8", "#818cf8", "#f472b6", "#34d399", "#fbbf24", "#fb7185", "#22d3ee", "#a78bfa"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const START = [1.2, 2, 1.5, 2.8, 2.2, 3.4, 2.6, 3.9];
const reshuffle = () => START.map(() => 0.8 + Math.random() * 3.2);

type BarProps = { x: number; h: number; color: string; i: number; hovered: boolean; onHover: (i: number | null) => void };

function Bar({ x, h, color, i, hovered, onHover }: BarProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const cur = useRef(0);
  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const intro = THREE.MathUtils.clamp(clock.elapsedTime * 0.9 - i * 0.12, 0, 1);
    const goal = h * (1 - Math.pow(1 - intro, 3)) * (hovered ? 1.1 : 1);
    cur.current = THREE.MathUtils.damp(cur.current, goal, 4, dt);
    m.scale.y = Math.max(0.001, cur.current);
    m.position.y = cur.current / 2;
  });
  return (
    <mesh ref={mesh} position={[x, 0, 0]}
      onPointerOver={(e) => { e.stopPropagation(); onHover(i); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = ""; }}>
      <boxGeometry args={[0.55, 1, 0.55]} />
      <meshBasicMaterial color={color} transparent opacity={hovered ? 0.85 : 0.3} />
      <Edges color={color} />
    </mesh>
  );
}

/** Colourful bar chart: hover a bar for its value, click anywhere on it to reshuffle the data */
function Chart() {
  const [heights, setHeights] = useState(START);
  const [hover, setHover] = useState<number | null>(null);
  return (
    <group position={[0, -1.7, 0]} onClick={() => setHeights(reshuffle())}>
      {heights.map((h, i) => (
        <Bar key={i} i={i} h={h} x={(i - 3.5) * 0.85} color={PALETTE[i]} hovered={hover === i} onHover={setHover} />
      ))}
      {hover !== null && (
        <Html position={[(hover - 3.5) * 0.85, heights[hover] + 0.6, 0]} center style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-md border border-white/15 bg-black/75 px-2 py-1 text-xs font-medium text-white">
            {MONTHS[hover]} · {Math.round(heights[hover] * 25)}K
          </div>
        </Html>
      )}
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.x += dt * 0.4;
    if (b.current) b.current.rotation.y += dt * 0.3;
  });
  return (
    <group position={[0, 0.6, 0]}>
      <mesh ref={a}><torusGeometry args={[3.7, 0.015, 8, 120]} /><meshBasicMaterial color="#f472b6" transparent opacity={0.6} /></mesh>
      <mesh ref={b} rotation={[1.2, 0, 0]}><torusGeometry args={[3.1, 0.015, 8, 120]} /><meshBasicMaterial color="#38bdf8" transparent opacity={0.6} /></mesh>
    </group>
  );
}

/** Falling coloured data points, like a data stream */
function Rain() {
  const ref = useRef<THREE.Points>(null);
  const { pos, col } = useMemo(() => {
    const n = 260;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      pos.set([(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6], i * 3);
      c.set(PALETTE[i % PALETTE.length]);
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { pos, col };
  }, []);
  useFrame((_, dt) => {
    const attr = ref.current?.geometry.attributes.position;
    if (!attr) return;
    const a = attr.array as Float32Array;
    for (let i = 1; i < a.length; i += 3) {
      a[i] -= dt * (0.4 + (i % 7) * 0.12);
      if (a[i] < -4) a[i] = 4;
    }
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.85} />
    </points>
  );
}

export default function Scene3D({ active = true, still = false }: { active?: boolean; still?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 8.5], fov: 45 }} dpr={[1, 1.75]} frameloop={still ? "demand" : active ? "always" : "never"} gl={{ alpha: true }}>
      <gridHelper args={[12, 24, "#1e3a5f", "#16263f"]} position={[0, -1.75, 0]} />
      <Chart />
      <Rings />
      <Rain />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}
