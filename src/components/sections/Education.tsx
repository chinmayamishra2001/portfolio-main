import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export function Education() {
  const e = profile.education;
  return (
    <section id="education" aria-labelledby="education-title" className="pb-[clamp(6rem,12vw,11rem)]">
      <div className="container-x">
        <div data-reveal="scale" className="relative overflow-hidden rounded-[2rem] border border-line bg-coal p-8 md:p-14">
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-electric/15 blur-[90px]" />
          <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="eyebrow mb-8">
                <span className="text-electric">(06)</span>
                <span className="h-px w-10 bg-line-strong" aria-hidden />
                Education
              </p>
              <h2 id="education-title" className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.045em] text-paper">
                B.Tech<span className="text-electric">.</span>
              </h2>
              <p className="mt-6 font-display text-xl font-semibold uppercase tracking-tight text-paper md:text-2xl">
                Computer Science <span className="serif-accent normal-case text-electric-soft">&amp;</span> Engineering
              </p>
              <p className="mt-2 text-mute">
                {e.school}, {e.city}
              </p>
            </div>
            <div className="flex items-center gap-5 md:col-span-4 md:justify-end">
              <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line bg-coal-2 text-electric-soft">
                <GraduationCap className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-dim">Graduated</p>
                <p className="font-display text-3xl font-bold text-paper">{e.period}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
