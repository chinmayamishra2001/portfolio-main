"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";
import { Scene3D } from "@/components/three/Scene3D";
import { LocalTime } from "@/components/ui/LocalTime";

const Workstation = dynamic(() => import("@/components/three/Workstation"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

/** Masked line that slides up on load. */
function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em] pr-[0.06em]">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const onReady = useCallback(() => window.dispatchEvent(new Event("portfolio:scene-ready")), []);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px]">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[8%] h-[60vw] w-[60vw] max-h-[900px] max-w-[900px] rounded-full bg-electric/[0.13] blur-[120px]" />
        <div className="absolute -left-[15%] bottom-[-20%] h-[45vw] w-[45vw] rounded-full bg-violet/[0.08] blur-[120px]" />
        <div className="hairline-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]" />
      </div>

      <div className="container-x relative grid flex-1 items-center gap-6 py-10 lg:grid-cols-12 lg:gap-4">
        <div className="relative z-10 order-2 [container-type:inline-size] lg:order-1 lg:col-span-7">
          <motion.p {...fade(0.15)} className="eyebrow mb-8 flex-wrap">
            <span className="h-2 w-2 rounded-full bg-electric shadow-[0_0_12px_#c8ff2e]" aria-hidden />
            {profile.roles[0]}
            <span className="text-dim" aria-hidden>
              /
            </span>
            {profile.roles[1]}
          </motion.p>

          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,16cqw,8rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em]">
            <Line delay={0.25}>{profile.firstName}</Line>
            <Line delay={0.35} className="text-electric-gradient">
              {profile.lastName}
              <span className="text-electric">.</span>
            </Line>
          </h1>

          <motion.p
            {...fade(0.6)}
            className="mt-8 max-w-2xl font-display text-[clamp(1.25rem,2.2vw,2.05rem)] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-paper"
          >
            I build intelligent systems that make work{" "}
            <span className="serif-accent normal-case text-electric-soft">smarter.</span>
          </motion.p>

          <motion.p {...fade(0.75)} className="mt-6 max-w-lg text-[15px] leading-relaxed text-mute md:text-base">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.9)} className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn btn-primary">
              View Projects <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={asset(profile.resumePath)} download className="btn btn-ghost">
              <ArrowDownToLine className="h-4 w-4" aria-hidden /> Download Resume
            </a>
            <Link href="/#contact" className="group ml-1 inline-flex items-center gap-2 text-sm font-medium text-paper">
              <span className="link-underline">Contact Me</span>
              <ArrowUpRight className="h-4 w-4 text-electric transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease }}
          className="relative order-1 lg:order-2 lg:col-span-5"
        >
          <Scene3D
            className="relative mx-auto aspect-square w-full max-w-[560px] lg:max-w-none lg:translate-x-[6%] lg:scale-[1.12]"
            poster="/images/posters/workstation.webp"
            posterAlt="A metallic 3D workstation with a monitor showing code, a laptop and a tower on a lit pedestal"
            rootMargin="0px"
            onReady={onReady}
          >
            {(tier, active) => <Workstation tier={tier} active={active} />}
          </Scene3D>
          <p className="mt-2 hidden text-center font-mono text-[10px] uppercase tracking-[0.2em] text-dim lg:block">
            Move the mouse · click the laptop
          </p>
        </motion.div>
      </div>

      {/* bottom meta row */}
      <motion.div {...fade(1.1)} className="container-x relative z-10 grid grid-cols-2 gap-4 border-t border-line py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute md:grid-cols-4">
        <span className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Open to opportunities
        </span>
        <span>Berhampur, Odisha</span>
        <LocalTime className="hidden md:block" />
        <Link href="/#about" className="justify-self-end text-paper hover:text-electric">
          Scroll ↓
        </Link>
      </motion.div>
    </section>
  );
}
