"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  // Timeline line draws itself as you scroll.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: track.current, start: "top 70%", end: "bottom 60%", scrub: true } },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading index="05" kicker="Experience" id="experience-title" title="Where I've been" accent="building." />

        <div ref={track} className="relative">
          <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[calc(33.333%-0.5px)]" />
          <div ref={line} aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-electric md:left-[calc(33.333%-0.5px)]" />

          <ol>
            {experience.map((job) => (
              <li key={job.role + job.company} className="relative grid gap-6 pb-20 pl-10 last:pb-0 md:grid-cols-3 md:gap-0 md:pl-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-electric bg-ink md:left-[calc(33.333%-7.5px)]"
                />
                <div className="md:pr-12 md:text-right" data-reveal="up">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-electric-soft">{job.period}</p>
                  {job.current && (
                    <span className="mt-3 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                      Current
                    </span>
                  )}
                </div>
                <div className="md:col-span-2 md:pl-12" data-reveal="up">
                  <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-bold uppercase leading-none tracking-tight text-paper">
                    {job.role}
                  </h3>
                  <p className="mt-3 text-paper/80">
                    {job.company} <span className="text-dim">· {job.location}</span>
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                    {job.focus.map((f) => (
                      <li key={f} className="rounded-full border border-line px-3 py-1 text-xs text-paper/75">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 max-w-2xl space-y-3 text-[15px] leading-relaxed text-mute">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[0.65em] h-px w-3 flex-none bg-electric" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
