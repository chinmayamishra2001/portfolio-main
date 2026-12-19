"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Intro: a counter and the name, then a curtain lifts. Shown once per session,
 * waits for the page and the hero 3D (event "portfolio:scene-ready"), never longer than 3.5s.
 */
export function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("intro-seen") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInstant(true); // skipped intro: remove without an exit animation
      setShow(false);
      return;
    }
    let scene = false;
    let loaded = document.readyState === "complete";
    const t0 = performance.now();
    const onScene = () => (scene = true);
    const onLoad = () => (loaded = true);
    window.addEventListener("portfolio:scene-ready", onScene);
    window.addEventListener("load", onLoad);
    let raf = 0;
    const tick = () => {
      const elapsed = performance.now() - t0;
      const target = (loaded ? 55 : 30) + (scene ? 45 : 0);
      setPct((p) => Math.min(100, p + Math.max(0.5, (target - p) * 0.07)));
      if ((loaded && scene && elapsed > 1100) || elapsed > 3500) {
        setPct(100);
        sessionStorage.setItem("intro-seen", "1");
        setTimeout(() => setShow(false), 300);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("portfolio:scene-ready", onScene);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          // Hidden from first paint (before hydration) for reduced motion and returning visitors.
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 motion-reduce:hidden md:p-10 [.intro-seen_&]:hidden"
          exit={instant ? { opacity: 0, transition: { duration: 0 } } : { clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            <span>Portfolio</span>
            <span>Odisha, India</span>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[12vw] font-bold uppercase leading-none tracking-tight text-paper md:text-[8vw]"
            >
              Chinmaya<span className="text-electric">.</span>
            </motion.p>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px w-1/2 bg-line">
              <div className="h-full bg-electric transition-[width] duration-150" style={{ width: `${pct}%` }} />
            </div>
            <span className="font-display text-6xl font-bold tabular-nums text-paper md:text-8xl">
              {Math.round(pct).toString().padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
