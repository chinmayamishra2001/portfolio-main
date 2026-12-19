"use client";

import { Brain, Building2, Cable, Code2, LayoutTemplate, Workflow, type LucideIcon } from "lucide-react";
import type { PointerEvent } from "react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS: Record<SkillCategory["icon"], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  workflow: Workflow,
  brain: Brain,
  cable: Cable,
  building: Building2,
};

/** Spotlight that follows the pointer inside a card (CSS variables, no re-render). */
const track = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function SkillCard({ cat }: { cat: SkillCategory }) {
  const Icon = ICONS[cat.icon];
  return (
    <li
      data-reveal="up"
      onPointerMove={track}
      className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-line bg-coal p-7 transition-colors duration-500 hover:border-electric/40 md:p-8"
    >
      {/* spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgb(200 255 46 / 0.16), transparent 60%)" }}
      />
      <div className="relative flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-coal-2 text-electric-soft transition duration-500 group-hover:rotate-[-8deg] group-hover:border-electric group-hover:bg-electric group-hover:text-ink">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="font-mono text-xs text-dim">{cat.index}</span>
      </div>
      <h3 className="relative mt-10 font-display text-3xl font-bold uppercase tracking-tight text-paper">{cat.title}</h3>
      <p className="relative mt-2 text-sm text-mute">{cat.blurb}</p>
      <ul className="relative mt-auto space-y-0 pt-8" aria-label={`${cat.title} skills`}>
        {cat.skills.map((s, i) => (
          <li
            key={s}
            className="flex items-center justify-between border-t border-line py-2.5 text-[15px] text-paper/85 transition-all duration-500 group-hover:text-paper"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <span className="transition-transform duration-500 group-hover:translate-x-1.5">{s}</span>
            <span className="h-1 w-1 rounded-full bg-dim transition-colors duration-500 group-hover:bg-electric" aria-hidden />
          </li>
        ))}
      </ul>
    </li>
  );
}

export function Skills() {
  const all = skillCategories.flatMap((c) => c.skills);
  return (
    <section id="skills" aria-labelledby="skills-title" className="section overflow-hidden bg-coal/40">
      <div className="container-x">
        <SectionHeading
          index="02"
          kicker="Skills"
          id="skills-title"
          title="The"
          accent="toolkit."
          intro="From the interface to the ERP: the languages, platforms and AI tooling I use to ship automation end to end."
        />
      </div>

      {/* outlined marquee */}
      <div aria-hidden className="relative mb-16 flex overflow-hidden whitespace-nowrap border-y border-line py-6 md:mb-20">
        <div className="flex shrink-0 animate-marquee gap-10 pr-10">
          {[...all, ...all].map((s, i) => (
            <span
              key={i}
              className="font-display text-5xl font-bold uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgb(241_239_233/0.25)] md:text-7xl"
            >
              {s} <span className="text-electric [-webkit-text-stroke:0]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {skillCategories.map((cat) => (
            <SkillCard key={cat.id} cat={cat} />
          ))}
        </ul>
      </div>
    </section>
  );
}
