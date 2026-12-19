"use client";

import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  MathUtils,
  type Group,
  type MeshBasicMaterial,
  type Points,
  type Sprite,
} from "three";
import { makeCodeTexture, makeGlyphTexture, pointer } from "./textures";
import { signalReady } from "./Scene3D";

const METAL = { color: "#a7adb9", metalness: 1, roughness: 0.28 } as const;
const DARK_METAL = { color: "#2a2e37", metalness: 0.9, roughness: 0.35 } as const;
const LIME = "#c8ff2e";
const VIOLET = "#8b5cf6";

const setCursor = (label: string) => (document.body.dataset.cursor = label);

function Pedestal() {
  return (
    <group position={[0, -0.06, 0]}>
      <mesh>
        <cylinderGeometry args={[2.25, 2.35, 0.12, 96]} />
        <meshStandardMaterial {...DARK_METAL} />
      </mesh>
      <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.12, 2.18, 128]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.061, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 96]} />
        <meshStandardMaterial color="#101217" metalness={0.8} roughness={0.22} />
      </mesh>
    </group>
  );
}

function Monitor({ animate }: { animate: boolean }) {
  const texture = useMemo(() => makeCodeTexture("monitor"), []);
  useFrame((_, dt) => {
    if (animate) texture.offset.y -= dt * 0.025;
  });
  return (
    <group position={[-0.15, 1.42, -0.55]}>
      <RoundedBox args={[2.5, 1.5, 0.07]} radius={0.035} smoothness={4}>
        <meshStandardMaterial {...METAL} />
      </RoundedBox>
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[2.38, 1.38]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* soft screen spill */}
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[3.1, 2.1]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.08} toneMapped={false} />
      </mesh>
      {/* stand */}
      <mesh position={[0, -1.0, -0.08]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.14, 0.62, 0.05]} />
        <meshStandardMaterial {...METAL} />
      </mesh>
      <RoundedBox args={[0.9, 0.035, 0.5]} radius={0.015} position={[0, -1.33, 0.02]}>
        <meshStandardMaterial {...METAL} />
      </RoundedBox>
    </group>
  );
}

function Tower({ animate }: { animate: boolean }) {
  const strip = useRef<MeshBasicMaterial>(null);
  useFrame((s) => {
    if (strip.current && animate) strip.current.opacity = 0.65 + Math.sin(s.clock.elapsedTime * 2.2) * 0.3;
  });
  return (
    <group position={[1.55, 0.66, -0.3]} rotation={[0, -0.35, 0]}>
      <RoundedBox args={[0.6, 1.3, 1.05]} radius={0.05} smoothness={4}>
        <meshStandardMaterial {...DARK_METAL} />
      </RoundedBox>
      <mesh position={[0.0, 0, 0.527]}>
        <planeGeometry args={[0.06, 1.05]} />
        <meshBasicMaterial ref={strip} color={LIME} transparent toneMapped={false} />
      </mesh>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0.17, 0.4 - i * 0.12, 0.527]}>
          <planeGeometry args={[0.18, 0.025]} />
          <meshBasicMaterial color="#3a3f4b" />
        </mesh>
      ))}
      <mesh position={[-0.17, -0.5, 0.528]}>
        <circleGeometry args={[0.03, 16]} />
        <meshBasicMaterial color={VIOLET} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Laptop({ animate }: { animate: boolean }) {
  const lid = useRef<Group>(null);
  const screen = useRef<MeshBasicMaterial>(null);
  const texture = useMemo(() => makeCodeTexture("terminal"), []);
  const [open, setOpen] = useState(true);

  useFrame((_, dt) => {
    if (!lid.current) return;
    lid.current.rotation.x = MathUtils.damp(lid.current.rotation.x, open ? -0.3 : Math.PI / 2 - 0.05, 5, dt);
    if (screen.current) screen.current.opacity = MathUtils.damp(screen.current.opacity, open ? 1 : 0, 6, dt);
    if (animate && open) texture.offset.y -= dt * 0.05;
  });

  return (
    <group
      position={[-1.25, 0.02, 0.75]}
      rotation={[0, 0.55, 0]}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        setOpen((o) => !o);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setCursor(open ? "Close" : "Open");
      }}
      onPointerOut={() => setCursor("")}
    >
      <RoundedBox args={[1.15, 0.045, 0.78]} radius={0.02} position={[0, 0.023, 0]}>
        <meshStandardMaterial {...METAL} />
      </RoundedBox>
      <mesh position={[0, 0.047, -0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.98, 0.36]} />
        <meshStandardMaterial color="#14161c" emissive={LIME} emissiveIntensity={0.12} />
      </mesh>
      <group ref={lid} position={[0, 0.045, -0.385]} rotation={[-0.3, 0, 0]}>
        <RoundedBox args={[1.15, 0.76, 0.025]} radius={0.012} position={[0, 0.38, 0]}>
          <meshStandardMaterial {...METAL} />
        </RoundedBox>
        <mesh position={[0, 0.38, 0.014]}>
          <planeGeometry args={[1.06, 0.66]} />
          <meshBasicMaterial ref={screen} map={texture} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Keyboard() {
  return (
    <group position={[0.2, 0.03, 0.75]} rotation={[0, -0.08, 0]}>
      <RoundedBox args={[1.35, 0.04, 0.42]} radius={0.015}>
        <meshStandardMaterial {...DARK_METAL} />
      </RoundedBox>
      <mesh position={[0, 0.021, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.26, 0.34]} />
        <meshStandardMaterial color="#111318" emissive={VIOLET} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}

const GLYPHS = [
  { text: "</>", color: "#e4ff8a", pos: [-2.1, 2.7, 0.2] },
  { text: "{ }", color: "#f1efe9", pos: [2.2, 2.6, -0.2] },
  { text: "=>", color: "#8b5cf6", pos: [2.5, 1.2, 0.9] },
  { text: "λ", color: "#e4ff8a", pos: [-2.6, 1.3, 0.6] },
  { text: "( )", color: "#8b5cf6", pos: [0.4, 3.25, -0.6] },
  { text: "&&", color: "#f1efe9", pos: [-1.0, 3.0, 0.9] },
] as const;

function FloatingGlyphs({ animate }: { animate: boolean }) {
  const items = useMemo(() => GLYPHS.map((g) => ({ ...g, ...makeGlyphTexture(g.text, g.color) })), []);
  const refs = useRef<(Sprite | null)[]>([]);
  useFrame((s) => {
    if (!animate) return;
    const t = s.clock.elapsedTime;
    refs.current.forEach((sp, i) => {
      if (!sp) return;
      sp.position.y = items[i].pos[1] + Math.sin(t * 0.8 + i * 1.3) * 0.14;
      sp.material.rotation = Math.sin(t * 0.4 + i) * 0.12;
    });
  });
  return (
    <>
      {items.map((g, i) => (
        <sprite
          key={g.text}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={g.pos as unknown as [number, number, number]}
          scale={0.5}
        >
          <spriteMaterial map={g.texture} transparent depthWrite={false} opacity={0.85} toneMapped={false} />
        </sprite>
      ))}
    </>
  );
}

function Dust({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<Points>(null);
  const geo = useMemo(() => {
    const pos: number[] = [];
    let seed = 11;
    const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) pos.push((r() - 0.5) * 7, r() * 4.2, (r() - 0.5) * 5);
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame((s) => {
    if (ref.current && animate) ref.current.rotation.y = s.clock.elapsedTime * 0.03;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.025} color="#e4ff8a" transparent opacity={0.7} depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}

function Rig({ children, animate }: { children: React.ReactNode; animate: boolean }) {
  const g = useRef<Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    const idle = animate ? Math.sin(t * 0.25) * 0.12 : 0;
    g.current.rotation.y = MathUtils.damp(g.current.rotation.y, -0.42 + pointer.x * 0.35 + idle, 2.5, dt);
    g.current.rotation.x = MathUtils.damp(g.current.rotation.x, -pointer.y * 0.08, 2.5, dt);
    g.current.position.y = animate ? Math.sin(t * 0.9) * 0.05 : 0;
  });
  return <group ref={g}>{children}</group>;
}

/** Studio lighting from code-built light panels: metal reflections without downloading an HDR. */
function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#050506"]} />
      <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -2]} scale={[8, 1.5, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={4} color={LIME} position={[5, 1.5, 1]} scale={[2, 5, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="rect" intensity={2.5} color={VIOLET} position={[-5, 1.5, -1]} scale={[2, 5, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="ring" intensity={1.5} color="#f4ffd6" position={[0, 2, 5]} scale={2} />
    </Environment>
  );
}

export default function Workstation({ tier, active }: { tier: "low" | "high"; active: boolean }) {
  const [dpr, setDpr] = useState(tier === "high" ? 1.75 : 1);
  const animate = true;
  return (
    <Canvas
      resize={{ offsetSize: true }}
      dpr={[1, dpr]}
      camera={{ position: [0, 2.0, 7.4], fov: 34 }}
      gl={{ antialias: tier === "high", alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 1.05, 0);
        signalReady(gl.domElement);
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <AdaptiveDpr pixelated={false} />
      <Studio />
      <ambientLight intensity={0.15} />
      <spotLight position={[4, 6, 4]} angle={0.5} penumbra={0.8} intensity={60} color="#ecffb0" />
      <pointLight position={[-3, 2, -2]} intensity={20} color={VIOLET} />
      <pointLight position={[0, 1.4, 1.2]} intensity={6} color={LIME} distance={4} />

      <Rig animate={animate}>
        <Pedestal />
        <Monitor animate={animate} />
        <Tower animate={animate} />
        <Laptop animate={animate} />
        <Keyboard />
        <FloatingGlyphs animate={animate} />
      </Rig>
      <Dust count={tier === "high" ? 320 : 120} animate={animate} />
    </Canvas>
  );
}
