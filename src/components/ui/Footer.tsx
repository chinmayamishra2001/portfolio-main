import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { navItems } from "@/lib/site";
import { LocalTime } from "./LocalTime";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x grid gap-12 pb-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-4">Get in touch</p>
          <a href={`mailto:${profile.email}`} className="link-underline font-display text-2xl font-semibold text-paper md:text-3xl">
            {profile.email}
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">{profile.title}. Based in {profile.location}.</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-4">Sitemap</p>
          <ul className="space-y-2 text-sm">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <Link href={`/#${id}`} className="link-underline text-mute hover:text-paper">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-mute hover:text-paper">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="link-underline text-mute hover:text-paper">
                GitHub ↗
              </a>
            </li>
          </ul>
          <p className="mt-6 font-mono text-xs text-dim">
            Local time · <LocalTime />
          </p>
        </div>
      </div>

      <p
        aria-hidden
        className="select-none whitespace-nowrap text-center font-display text-[15.5vw] font-bold uppercase leading-[0.8] tracking-tighter text-paper/[0.06]"
      >
        Chinmaya Mishra
      </p>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-xs text-dim">
        <span>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. Designed &amp; built with Next.js, Three.js &amp; GSAP.
        </span>
        <Link href="/#top" className="inline-flex items-center gap-2 text-mute hover:text-paper">
          Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
