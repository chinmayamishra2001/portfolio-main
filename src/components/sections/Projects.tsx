"use client";

import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { asset } from "@/lib/site";
import { AnimatedCover } from "@/components/ui/AnimatedCover";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Project cover: an animated, code-drawn illustration of the project. If a real
 * screenshot is set on the project, it is shown on top instead.
 */
export function ProjectCover({ project, priority = false, variant = "card", className }: { project: Project; priority?: boolean; variant?: "card" | "hero"; className?: string }) {
  return (
    <div className={clsx("relative overflow-hidden bg-coal-2", className)}>
      <div data-parallax="0.06" className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
        <AnimatedCover kind={project.preview} variant={variant} />
      </div>
      {project.screenshot && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(project.screenshot)}
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
    </div>
  );
}

function Showcase({ project, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(false);
  const flip = index % 2 === 1;
  const href = `/projects/${project.slug}/`;

  return (
    <article
      className="group grid items-center gap-8 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      aria-labelledby={`p-${project.slug}`}
    >
      <Link
        href={href}
        data-cursor="View"
        tabIndex={-1}
        aria-hidden
        className={clsx("relative block lg:col-span-7", flip && "lg:order-2")}
      >
        <div data-reveal="clip" className="relative">
          <ProjectCover project={project} className="aspect-[16/10] rounded-3xl" />
          <div className="absolute bottom-[6%] right-[5%] w-[58%] min-w-[230px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
            <div className="rounded-2xl bg-ink/40 p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <ProjectPreview kind={project.preview} active={active} />
            </div>
          </div>
          <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-paper backdrop-blur">
            {project.category}
          </span>
        </div>
      </Link>

      <div className={clsx("lg:col-span-5", flip && "lg:order-1")} data-stagger>
        <p data-reveal="fade" className="eyebrow">
          <span className="text-electric">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-dim">/ {String(projects.length).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          {project.year}
        </p>
        <h3 id={`p-${project.slug}`} data-reveal="up" className="mt-5 font-display text-[clamp(2rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-paper">
          <Link href={href} className="transition-colors hover:text-electric-soft">
            {project.title}
          </Link>
        </h3>
        <p data-reveal="up" className="mt-5 max-w-md leading-relaxed text-mute">
          {project.short}
        </p>
        <ul data-reveal="up" className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-paper/70" aria-label="Technology stack">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div data-reveal="up" className="mt-8 flex flex-wrap items-center gap-5">
          <Link href={href} className="btn btn-ghost">
            View case study <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-mute hover:text-paper">
              Source code ↗
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-dim" title="Built for an employer; the code is not public.">
              <Lock className="h-3.5 w-3.5" aria-hidden /> Private repository
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading
          index="03"
          kicker="Selected work"
          id="projects-title"
          title="Projects that"
          accent="ship."
          intro="Enterprise automation and AI systems. Open any project for the problem, solution, architecture and stack."
        />
        <div className="border-b border-line">
          {projects.map((p, i) => (
            <Showcase key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
