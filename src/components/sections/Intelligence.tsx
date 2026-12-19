"use client";

import dynamic from "next/dynamic";
import { Scene3D } from "@/components/three/Scene3D";

const Brain = dynamic(() => import("@/components/three/Brain"), { ssr: false });

const stages = [
  { k: "Perceive", d: "Documents, emails, tickets and events are read and understood with IDP and language models." },
  { k: "Reason", d: "LLMs, retrieval (RAG) and agents decide what should happen, grounded in company data." },
  { k: "Act", d: "Bots and APIs carry it out across ERP, identity and service platforms, with a person in the loop where it matters." },
];

export function Intelligence() {
  return (
    <section
      id="intelligence"
      aria-labelledby="intelligence-title"
      className="relative overflow-hidden border-y border-line bg-[radial-gradient(ellipse_at_center,#170f33_0%,#050506_65%)] py-24 md:py-32"
    >
      <div aria-hidden className="hairline-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />

      <div className="container-x relative">
        <p className="eyebrow justify-center text-center" data-reveal="fade" style={{ display: "flex" }}>
          <span className="text-electric">(04)</span> AI Lab
        </p>
        <h2
          id="intelligence-title"
          data-reveal="lines"
          className="mx-auto mt-6 max-w-5xl text-center font-display text-[clamp(2.4rem,7vw,6.6rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]"
        >
          Beyond automation. <span className="serif-accent normal-case text-electric-soft">Into intelligence.</span>
        </h2>
      </div>

      {/* The brain: interactive, lazy, paused off-screen */}
      <Scene3D
        className="relative mx-auto -mt-6 aspect-square w-full max-w-[880px] md:-mt-16 md:aspect-[16/11]"
        poster="/images/posters/brain.webp"
        posterAlt="A glowing 3D digital brain made of thousands of points with connections between them"
      >
        {(tier, active) => <Brain tier={tier} active={active} />}
      </Scene3D>
      <p className="relative -mt-4 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
        Hover the brain · move to rotate
      </p>

      <ol className="container-x relative mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3" data-stagger>
        {stages.map((s, i) => (
          <li key={s.k} data-reveal="up" className="bg-ink/80 p-8 backdrop-blur">
            <p className="font-mono text-xs text-electric">0{i + 1}</p>
            <h3 className="mt-6 font-display text-3xl font-bold uppercase tracking-tight text-paper">{s.k}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
