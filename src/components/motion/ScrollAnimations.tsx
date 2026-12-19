"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Declarative GSAP scroll animations. Mark elements in markup:
 *   data-reveal="up" | "fade" | "scale" | "clip"   → enter when scrolled into view
 *   data-reveal="lines"                           → heading split into masked lines
 *   data-stagger                                  → on a parent: children with data-reveal stagger together
 *   data-parallax="0.15"                          → scrubbed vertical parallax (fraction of height)
 * Re-runs on every route change and cleans up after itself.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("js-motion");
      return;
    }
    gsap.registerPlugin(ScrollTrigger, SplitText);
    (window as Window & { __motionReady?: boolean }).__motionReady = true;

    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];

    // Wait a frame so the route's template has mounted.
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        els.forEach((el) => {
          const kind = el.dataset.reveal;
          const group = el.parentElement?.closest("[data-stagger]");
          const siblings = group ? gsap.utils.toArray<HTMLElement>(group.querySelectorAll(":scope [data-reveal]")) : [];
          const delay = group ? Math.max(0, siblings.indexOf(el)) * 0.08 : 0;
          const trigger = { trigger: el, start: "top 88%", once: true };

          if (kind === "lines") {
            const split = new SplitText(el, { type: "lines", mask: "lines", linesClass: "split-line" });
            splits.push(split);
            gsap.set(el, { opacity: 1 });
            gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08, delay, scrollTrigger: trigger });
            return;
          }
          const from: gsap.TweenVars =
            kind === "fade"
              ? { opacity: 0 }
              : kind === "scale"
                ? { opacity: 0, scale: 0.94 }
                : kind === "clip"
                  ? { opacity: 1, clipPath: "inset(12% 12% 12% 12% round 24px)" }
                  : { opacity: 0, y: 48 };
          const to: gsap.TweenVars =
            kind === "clip"
              ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.4, ease: "expo.out", delay, scrollTrigger: trigger }
              : { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "expo.out", delay, scrollTrigger: trigger };
          gsap.fromTo(el, from, to);
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || "0.12");
          gsap.fromTo(
            el,
            { yPercent: -amount * 100 },
            {
              yPercent: amount * 100,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, [pathname]);

  return null;
}
