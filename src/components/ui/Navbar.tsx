"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { asset, navItems } from "@/lib/site";
import { profile } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      window.__lenis?.stop();
      setTimeout(() => firstLink.current?.focus(), 50);
    } else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled && !open ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent",
        hidden && !open && "-translate-y-full",
      )}
    >
      <motion.div aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-electric" style={{ scaleX: progress }} />
      <nav aria-label="Primary" className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong font-display text-[13px] font-bold tracking-tight transition group-hover:border-electric group-hover:bg-electric">
            CM
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-paper sm:block">
            Chinmaya Mishra<span className="text-electric">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map(({ id, label }, i) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={clsx(
                  "group relative flex items-baseline gap-1.5 py-2 text-[13px] transition-colors",
                  active === id ? "text-paper" : "text-mute hover:text-paper",
                )}
              >
                <span className="font-mono text-[10px] text-dim group-hover:text-electric">0{i + 1}</span>
                {label}
                <span
                  aria-hidden
                  className={clsx(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-electric transition-transform duration-500",
                    active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={asset(profile.resumePath)} download className="btn btn-ghost hidden !h-10 !px-4 !text-[11px] md:inline-flex">
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-line-strong lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className={clsx("absolute h-px w-4 bg-paper transition-transform duration-300", open ? "rotate-45" : "-translate-y-[3px]")} />
            <span className={clsx("absolute h-px w-4 bg-paper transition-transform duration-300", open ? "-rotate-45" : "translate-y-[3px]")} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="space-y-1">
              {navItems.map(({ id, label }, i) => (
                <li key={id} className="overflow-hidden">
                  <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={`/#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-1 font-display text-[2.6rem] font-bold uppercase leading-tight text-paper"
                    >
                      <span className="font-mono text-xs font-normal text-electric">0{i + 1}</span>
                      {label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <a href={asset(profile.resumePath)} download className="btn btn-primary">
                <ArrowDownToLine className="h-4 w-4" aria-hidden /> Download Resume
              </a>
              <a href={`mailto:${profile.email}`} className="text-sm text-mute">
                {profile.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
