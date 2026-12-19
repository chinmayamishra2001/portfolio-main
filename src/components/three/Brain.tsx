"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  Object3D,
  Plane,
  Raycaster,
  Vector2,
  Vector3,
  type Group,
  type InstancedMesh,
  type ShaderMaterial,
} from "three";
import { pointer } from "./textures";
import { signalReady } from "./Scene3D";

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/** Points on a folded, two-hemisphere "brain" surface plus a small cerebellum. */
function buildBrain(count: number) {
  const r = rng(1234);
  const pos: number[] = [];
  const rand: number[] = [];
  while (pos.length / 3 < count) {
    // random direction
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    let x = s * Math.cos(th);
    let y = u;
    let z = s * Math.sin(th);
    const cerebellum = r() < 0.1;
    // gyri: radial folds from layered sines
    const fold = 1 + 0.07 * Math.sin(9 * x + 2) * Math.sin(8 * y) * Math.sin(7 * z + 1) + 0.035 * Math.sin(17 * y + 13 * z);
    const depth = 0.9 + r() * 0.1; // keep points near the surface
    if (cerebellum) {
      x *= 0.55 * depth;
      y = y * 0.3 * depth - 0.62;
      z = z * 0.38 * depth - 0.72;
    } else {
      if (y < -0.62) continue; // flatten the base
      if (Math.abs(x) < 0.05) continue; // longitudinal fissure
      x = (x * 1.22 + Math.sign(x) * 0.06) * fold * depth;
      y = y * 0.92 * fold * depth;
      z = z * 1.38 * fold * depth;
    }
    pos.push(x, y, z);
    rand.push(r());
  }
  return { pos, rand };
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPointerStrength;
  attribute float aRand;
  varying float vGlow;
  varying float vRand;
  void main() {
    vec3 p = position;
    float wobble = sin(uTime * 1.2 + aRand * 30.0) * 0.012;
    p += normalize(p) * wobble;
    float d = distance(p, uPointer);
    float near = smoothstep(0.75, 0.0, d) * uPointerStrength;
    p += normalize(p) * near * 0.08;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.0 + aRand * 50.0);
    gl_PointSize = (2.2 + 3.5 * near + 1.2 * twinkle) * uPixelRatio * (6.0 / -mv.z);
    vGlow = near;
    vRand = aRand;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;
  varying float vGlow;
  varying float vRand;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 c = mix(uColorA, uColorB, vRand);
    c = mix(c, uColorHot, vGlow);
    gl_FragColor = vec4(c, a * (0.55 + 0.45 * vGlow));
  }
`;

function BrainPoints({ count, animate }: { count: number; animate: boolean }) {
  const mat = useRef<ShaderMaterial>(null);
  const group = useRef<Group>(null);
  const { camera, gl } = useThree();
  const { pos, rand } = useMemo(() => buildBrain(count), [count]);

  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("aRand", new Float32BufferAttribute(rand, 1));
    return g;
  }, [pos, rand]);

  // Synapse connections between near neighbours (sampled subset).
  const { lines, pairs, points } = useMemo(() => {
    const r = rng(99);
    const n = pos.length / 3;
    const idx: number[] = [];
    for (let i = 0; i < 700; i++) idx.push(Math.floor(r() * n));
    const p = (i: number) => new Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    const pts = idx.map(p);
    const seg: number[] = [];
    const pr: [number, number][] = [];
    for (let a = 0; a < pts.length; a++) {
      let links = 0;
      for (let b = a + 1; b < pts.length && links < 3; b++) {
        if (pts[a].distanceTo(pts[b]) < 0.32) {
          seg.push(pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z);
          pr.push([a, b]);
          links++;
        }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(seg, 3));
    return { lines: g, pairs: pr, points: pts };
  }, [pos]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointer: { value: new Vector3(99, 99, 99) },
      uPointerStrength: { value: 0 },
      uColorA: { value: new Color("#c8ff2e") },
      uColorB: { value: new Color("#eeffc2") },
      uColorHot: { value: new Color("#b9a2ff") },
    }),
    [gl],
  );

  const pulses = useRef<InstancedMesh>(null);
  const PULSES = 36;
  const dummy = useMemo(() => new Object3D(), []);
  const ray = useMemo(() => new Raycaster(), []);
  const plane = useMemo(() => new Plane(new Vector3(0, 0, 1), 0), []);
  const hit = useMemo(() => new Vector3(), []);
  const ndc = useMemo(() => new Vector2(), []);
  const hovering = useRef(false);

  useEffect(() => {
    const el = gl.domElement;
    const enter = () => (hovering.current = true);
    const leave = () => (hovering.current = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (mat.current) {
      mat.current.uniforms.uTime.value = t;
      // Pointer → world point on the brain's mid plane → brain-local space.
      ndc.set(state.pointer.x, state.pointer.y);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit) && group.current) {
        group.current.worldToLocal(hit);
        mat.current.uniforms.uPointer.value.lerp(hit, 0.2);
      }
      const target = hovering.current ? 1 : 0;
      mat.current.uniforms.uPointerStrength.value = MathUtils.damp(mat.current.uniforms.uPointerStrength.value, target, 4, dt);
    }
    if (group.current) {
      const idle = animate ? t * 0.12 : 0;
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y, idle + pointer.x * 0.6, 2, dt);
      group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -pointer.y * 0.25 + 0.1, 2, dt);
    }
    if (pulses.current && pairs.length) {
      for (let k = 0; k < PULSES; k++) {
        const [a, b] = pairs[(k * 13) % pairs.length];
        const f = animate ? (t * 0.5 + k / PULSES) % 1 : 0.5;
        dummy.position.lerpVectors(points[a], points[b], f);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        pulses.current.setMatrixAt(k, dummy.matrix);
      }
      pulses.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} scale={1.45}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#b4f01f" transparent opacity={0.22} depthWrite={false} blending={AdditiveBlending} />
      </lineSegments>
      <instancedMesh ref={pulses} args={[undefined, undefined, PULSES]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshBasicMaterial color="#f7ffe6" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function Halo({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<Group>(null);
  const geo = useMemo(() => {
    const r = rng(5);
    const p: number[] = [];
    for (let i = 0; i < count; i++) {
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const rad = 2.6 + r() * 1.8;
      const s = Math.sqrt(1 - u * u);
      p.push(s * Math.cos(th) * rad, u * rad * 0.6, s * Math.sin(th) * rad);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(p, 3));
    return g;
  }, [count]);
  useFrame((s) => {
    if (ref.current && animate) ref.current.rotation.y = -s.clock.elapsedTime * 0.04;
  });
  return (
    <group ref={ref}>
      <points geometry={geo}>
        <pointsMaterial size={0.02} color="#8b5cf6" transparent opacity={0.6} depthWrite={false} blending={AdditiveBlending} />
      </points>
    </group>
  );
}

export default function Brain({ tier, active }: { tier: "low" | "high"; active: boolean }) {
  const [dpr, setDpr] = useState(tier === "high" ? 1.75 : 1);
  return (
    <Canvas
      resize={{ offsetSize: true }}
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => signalReady(gl.domElement)}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <AdaptiveDpr pixelated={false} />
      <BrainPoints count={tier === "high" ? 6500 : 3000} animate />
      <Halo count={tier === "high" ? 700 : 300} animate />
    </Canvas>
  );
}
