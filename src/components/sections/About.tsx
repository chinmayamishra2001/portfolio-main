import { profile } from "@/data/profile";
import { platforms } from "@/data/skills";
import { asset } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Facts taken directly from the resume. */
const facts = [
  { value: "4", label: "Automation products in production" },
  { value: "6+", label: "Enterprise platforms integrated" },
  { value: "2024", label: "RPA Developer since July" },
  { value: "B.Tech", label: "Computer Science, 2019–2023" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading index="01" kicker="About" id="about-title" title="Logic meets" accent="intelligence." />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Portrait: background-removed photo composed over a branded backdrop */}
          <figure className="lg:col-span-5">
            <div data-reveal="clip" className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-coal">
              <div aria-hidden className="absolute inset-0">
                {/* grid + glow */}
                <div className="hairline-grid absolute inset-0 opacity-60" />
                <div className="absolute left-1/2 top-[34%] h-[85%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(200_255_46/0.45),rgb(139_92_246/0.12)_55%,transparent)]" />
                {/* monogram */}
                <span className="absolute -right-[4%] top-[2%] select-none font-display text-[clamp(9rem,22vw,17rem)] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgb(200_255_46/0.35)]">
                  CM
                </span>
                {/* orbit rings */}
                <svg viewBox="0 0 400 400" className="absolute left-1/2 top-[36%] w-[118%] -translate-x-1/2 -translate-y-1/2">
                  <g className="origin-center [animation:cv-spin_60s_linear_infinite] [transform-box:fill-box]">
                    <circle cx="200" cy="200" r="190" fill="none" stroke="#c8ff2e" strokeOpacity="0.35" strokeDasharray="2 9" />
                    <circle cx="390" cy="200" r="4" fill="#e4ff8a" />
                    <circle cx="10" cy="200" r="3" fill="#8b5cf6" />
                  </g>
                  <g className="origin-center [animation:cv-spin-rev_38s_linear_infinite] [transform-box:fill-box]">
                    <circle cx="200" cy="200" r="150" fill="none" stroke="#e4ff8a" strokeOpacity="0.28" strokeDasharray="70 24 6 24" />
                    <circle cx="200" cy="50" r="5" fill="#c8ff2e" />
                  </g>
                </svg>
                {/* floating chips */}
                {[
                  { t: "</>", c: "left-[7%] top-[18%]", d: "0s" },
                  { t: "AI", c: "right-[8%] top-[40%]", d: "1.2s" },
                  { t: "RPA", c: "left-[5%] top-[50%]", d: "2.1s" },
                  { t: "{ }", c: "right-[14%] top-[12%]", d: "0.6s" },
                ].map((g) => (
                  <span
                    key={g.t}
                    style={{ animationDelay: g.d }}
                    className={`absolute ${g.c} rounded-full border border-electric/40 bg-ink/60 px-3 py-1 font-mono text-[11px] font-medium text-electric-soft backdrop-blur [animation:float-y_5s_ease-in-out_infinite]`}
                  >
                    {g.t}
                  </span>
                ))}
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(profile.photoPath)}
                alt={`Portrait of ${profile.name}`}
                width={profile.photoSize.width}
                height={profile.photoSize.height}
                loading="lazy"
                decoding="async"
                className="portrait-cutout absolute bottom-0 left-0 w-full max-w-none origin-bottom brightness-[0.72] contrast-[1.15] saturate-[0.85] drop-shadow-[0_0_28px_rgb(200_255_46/0.22)] transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:brightness-[0.85]"
              />
              {/* dark grade: shadow rising from the bottom + warm key light from the top */}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_4%,rgb(5_5_6/0.75)_28%,transparent_62%)]" />
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgb(200_255_46/0.14),transparent_55%)] mix-blend-screen" />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-ink/80 px-4 py-3 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-paper">{profile.name}</p>
                  <p className="truncate text-xs text-mute">RPA Developer · Sterling Oil Exploration &amp; Energy Production Co. Ltd</p>
                </div>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-electric-soft">Est. 2023</span>
              </div>
            </div>
          </figure>

          <div className="lg:col-span-7 lg:pl-8">
            <p data-reveal="lines" className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-paper">
              {profile.intro}
            </p>

            <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2" data-stagger>
              <div data-reveal="up">
                <h3 className="eyebrow mb-4 text-electric-soft">Experience</h3>
                <p className="leading-relaxed text-mute">{profile.introLong}</p>
                <p className="mt-4 leading-relaxed text-mute">
                  Before that I administered Cisco unified communications as a Support Engineer and trained as a
                  full-stack developer, which is why I care as much about reliability as about features.
                </p>
              </div>
              <div data-reveal="up">
                <h3 className="eyebrow mb-4 text-electric-soft">Career objective</h3>
                <p className="leading-relaxed text-mute">{profile.objective}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Platforms I have integrated">
                  {platforms.map((p) => (
                    <li key={p} className="rounded-full border border-line px-3 py-1 text-xs text-paper/80">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 border-t border-line md:grid-cols-4" data-stagger>
              {facts.map((f) => (
                <div key={f.label} data-reveal="up" className="border-b border-line py-6 pr-4 md:border-b-0 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-5">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-bold tracking-tight text-paper md:text-5xl">{f.value}</span>
                    <span className="mt-2 block text-xs leading-snug text-mute">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
