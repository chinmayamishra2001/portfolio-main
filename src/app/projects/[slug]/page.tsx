import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectCover } from "@/components/sections/Projects";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.short, alternates: { canonical: "./" }, openGraph: { title: p.title, description: p.short } };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="pt-[72px]">
      {/* Cover */}
      <header className="relative">
        <ProjectCover project={project} priority variant="hero" className="h-[78svh] min-h-[520px] w-full" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-12 md:pb-16">
          <Link href="/#projects" className="mb-10 flex w-fit items-center gap-2 text-sm text-paper/80 hover:text-paper">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
          </Link>
          <p className="eyebrow">
            <span className="text-electric-soft">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            {project.category} · {project.year}
          </p>
          <h1 data-reveal="lines" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,8vw,7.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-paper">
            {project.title}
          </h1>
        </div>
      </header>

      <div className="container-x">
        {/* Overview + meta */}
        <section className="grid gap-12 border-b border-line py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="eyebrow mb-6">Overview</h2>
            <p data-reveal="up" className="font-display text-[clamp(1.4rem,2.4vw,2.2rem)] font-semibold leading-[1.18] tracking-[-0.015em] text-paper">
              {project.overview}
            </p>
          </div>
          <dl className="grid content-start gap-6 text-sm lg:col-span-4 lg:col-start-9">
            <div className="border-t border-line pt-4">
              <dt className="eyebrow">Technology stack</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-paper/85">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            <div className="border-t border-line pt-4">
              <dt className="eyebrow">Source</dt>
              <dd className="mt-3">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-underline text-paper">
                    View repository ↗
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-mute">
                    <Lock className="h-3.5 w-3.5" aria-hidden /> Private repository (built for an employer)
                  </span>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-underline ml-4 text-paper">
                    Live demo ↗
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </section>

        {/* Problem / Solution */}
        <section className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line my-20 md:grid-cols-2" data-stagger>
          {[
            { h: "Problem", t: project.problem, n: "01" },
            { h: "Solution", t: project.solution, n: "02" },
          ].map((b) => (
            <div key={b.h} data-reveal="up" className="bg-coal p-8 md:p-12">
              <p className="font-mono text-xs text-electric">{b.n}</p>
              <h2 className="mt-8 font-display text-4xl font-bold uppercase tracking-tight text-paper">{b.h}</h2>
              <p className="mt-4 leading-relaxed text-mute">{b.t}</p>
            </div>
          ))}
        </section>

        {/* Preview */}
        <section aria-label="Interface preview" className="mx-auto max-w-4xl" data-reveal="scale">
          <ProjectPreview kind={project.preview} active large />
        </section>

        {/* Architecture */}
        <section aria-labelledby="arch" className="py-24">
          <h2 id="arch" data-reveal="lines" className="mb-12 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold uppercase leading-none tracking-[-0.03em] text-paper">
            Architecture <span className="serif-accent normal-case text-electric-soft">overview</span>
          </h2>
          <ol className="grid gap-3 md:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none" data-stagger>
            {project.architecture.map((step, n) => (
              <li key={step.label} data-reveal="up" className="relative rounded-2xl border border-line bg-coal p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-electric">{String(n + 1).padStart(2, "0")}</span>
                  {n < project.architecture.length - 1 && <span className="hidden font-mono text-dim lg:block" aria-hidden>→</span>}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-tight text-paper">{step.label}</h3>
                <p className="mt-2 text-sm text-mute">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section aria-labelledby="features" className="grid gap-10 border-t border-line py-20 lg:grid-cols-12">
          <h2 id="features" className="font-display text-4xl font-bold uppercase tracking-tight text-paper lg:col-span-4">
            Key features
          </h2>
          <ul className="lg:col-span-8" data-stagger>
            {project.features.map((f, n) => (
              <li key={f} data-reveal="up" className="flex gap-6 border-b border-line py-5 text-lg text-paper/90">
                <span className="font-mono text-xs leading-7 text-electric">{String(n + 1).padStart(2, "0")}</span>
                {f}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Next project */}
      <nav aria-label="Next project" className="border-t border-line">
        <Link href={`/projects/${next.slug}/`} data-cursor="Next" className="group container-x flex flex-col gap-4 py-20 md:py-28">
          <span className="eyebrow">Next project</span>
          <span className="flex items-end justify-between gap-6">
            <span className="font-display text-[clamp(2.4rem,7vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-paper transition-colors group-hover:text-electric-soft">
              {next.title}
            </span>
            <ArrowUpRight className="h-12 w-12 flex-none text-electric transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" aria-hidden />
          </span>
        </Link>
      </nav>
    </article>
  );
}
