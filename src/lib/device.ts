/**
 * Decides how much 3D a device should get.
 *  - "static": no WebGL, Save-Data on, or reduced motion → show a pre-rendered poster image.
 *  - "low":    touch devices / ≤4 CPU cores / ≤4 GB RAM → 3D at pixel ratio 1 with fewer particles.
 *  - "high":   everything else.
 */
export type Tier = "static" | "low" | "high";

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function detectTier(): Tier {
  if (typeof window === "undefined") return "static";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (nav.connection?.saveData) return "static";
  if (!hasWebGL()) return "static";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const weakCpu = (nav.hardwareConcurrency ?? 8) <= 4;
  const weakMem = (nav.deviceMemory ?? 8) <= 4;
  return coarse || weakCpu || weakMem ? "low" : "high";
}
