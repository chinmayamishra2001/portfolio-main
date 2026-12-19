"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { detectTier, type Tier } from "@/lib/device";
import { asset } from "@/lib/site";

type Props = {
  /** Lazily imported scene; receives the device tier and whether it is on screen. */
  children: (tier: Exclude<Tier, "static">, active: boolean) => ReactNode;
  /** Pre-rendered still used for "static" devices and while the scene loads. */
  poster: string;
  posterAlt: string;
  className?: string;
  /** Mount the canvas only once the wrapper is within this distance of the viewport. */
  rootMargin?: string;
  onReady?: () => void;
};

/**
 * Lazy, capability-aware 3D slot:
 *  - shows the poster immediately (no layout shift, fast LCP),
 *  - mounts the WebGL scene only when near the viewport and the device can handle it,
 *  - pauses rendering (active=false) when scrolled away.
 */
export function Scene3D({ children, poster, posterAlt, className, rootMargin = "300px", onReady }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = detectTier();
    setTier(t);
    if (t === "static") onReady?.();
  }, [onReady]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io1 = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin });
    const io2 = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io1.observe(el);
    io2.observe(el);
    return () => {
      io1.disconnect();
      io2.disconnect();
    };
  }, [rootMargin]);

  useEffect(() => {
    // The canvas signals readiness by dispatching this event on the wrapper.
    const el = ref.current;
    const ready = () => {
      setLoaded(true);
      onReady?.();
    };
    el?.addEventListener("scene-ready", ready);
    return () => el?.removeEventListener("scene-ready", ready);
  }, [onReady]);

  const showCanvas = tier !== null && tier !== "static" && near;

  return (
    <div ref={ref} className={className} data-tier={tier ?? "pending"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(poster)}
        alt={posterAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-700"
        style={{ opacity: loaded ? 0 : 1 }}
        decoding="async"
      />
      {showCanvas && (
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: loaded ? 1 : 0 }}>
          <Suspense fallback={null}>{children(tier, active)}</Suspense>
        </div>
      )}
    </div>
  );
}

/** Call from inside a Canvas' onCreated to tell Scene3D the first frame is up. */
export const signalReady = (canvas: HTMLCanvasElement) =>
  requestAnimationFrame(() =>
    canvas.closest("[data-tier]")?.dispatchEvent(new Event("scene-ready")),
  );
