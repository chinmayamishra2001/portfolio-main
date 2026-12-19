"use client";

import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { Bot, Check, FileText, ShieldCheck, TriangleAlert } from "lucide-react";
import type { PreviewKind } from "@/data/projects";

/**
 * Animated, illustrative UI previews (not screenshots). `active` speeds things up on hover.
 * Replace with real screenshots by rendering an <img> instead, once you have them.
 */
export function ProjectPreview({ kind, active = false, large = false }: { kind: PreviewKind; active?: boolean; large?: boolean }) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-xl border border-line bg-gradient-to-br from-coal-2 to-ink",
        large ? "aspect-[16/9]" : "aspect-[16/10]",
      )}
    >
      <div className="hairline-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-line bg-ink/60 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/70" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-yellow-400/70" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-green-400/70" aria-hidden />
        <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-mute/70">Illustrative preview</span>
      </div>
      <div className="absolute inset-0 top-8 p-4" aria-hidden>
        {/* re-keying on hover replays the conversation */}
        {kind === "chat" && <Chat key={String(active)} active={active} />}
        {kind === "whatsapp" && <WhatsApp key={String(active)} active={active} />}
        {kind === "invoice" && <Invoice active={active} />}
        {kind === "dashboard" && <Dashboard active={active} />}
        {kind === "pipeline" && <Pipeline active={active} />}
        {kind === "document" && <Documents active={active} />}
      </div>
    </div>
  );
}

const loop = (reduce: boolean | null, duration: number, delay = 0) =>
  reduce ? { duration: 0 } : { duration, delay, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" as const };

function Bubble({ me, children, i, active }: { me?: boolean; children: React.ReactNode; i: number; active: boolean }) {
  return (
    <motion.div
      className={clsx(
        "max-w-[78%] rounded-2xl px-3 py-2 text-[11px] leading-snug",
        me ? "ml-auto rounded-br-sm bg-electric/85 text-ink" : "rounded-bl-sm border border-line bg-coal-2 text-paper/80",
      )}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 + i * (active ? 0.5 : 0.7) }}
    >
      {children}
    </motion.div>
  );
}

function Chat({ active }: { active: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-electric to-violet">
          <Bot className="h-3.5 w-3.5" />
        </span>
        VIRA
      </div>
      <Bubble me i={0} active={active}>How many leave days can I carry forward?</Bubble>
      <Bubble i={1} active={active}>Per HR Policy §4.2, up to 10 days carry into next year. Want me to check your balance?</Bubble>
      <Bubble me i={2} active={active}>Yes please</Bubble>
      <Bubble i={3} active={active}>You have 7 days available ✓</Bubble>
    </div>
  );
}

function WhatsApp({ active }: { active: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-lg bg-[#0b141a]/70 p-2">
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#25d366]">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
        IT Self-Service
      </div>
      <Bubble me i={0} active={active}>Reset my MFA</Bubble>
      <Bubble i={1} active={active}>Verifying your identity… enter the code sent to your email.</Bubble>
      <Bubble me i={2} active={active}>482913</Bubble>
      <Bubble i={3} active={active}>✓ Verified. MFA reset via Microsoft Graph. Ticket logged.</Bubble>
    </div>
  );
}

function Invoice({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const rows = [
    ["Vendor", "Acme Supplies", true],
    ["PO match", "PO-10482", true],
    ["Line totals", "12 / 12", true],
    ["Tax", "Mismatch 0.4%", false],
  ] as const;
  return (
    <div className="grid h-full grid-cols-5 gap-3">
      <div className="relative col-span-2 overflow-hidden rounded-lg border border-line bg-white/5 p-2">
        <FileText className="mb-2 h-4 w-4 text-electric-soft" />
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="mb-1.5 h-1.5 rounded bg-white/10" style={{ width: `${90 - (i % 3) * 20}%` }} />
        ))}
        <motion.div
          className="absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-electric-soft/30 to-transparent"
          animate={{ top: ["-10%", "100%"] }}
          transition={loop(reduce, active ? 1.2 : 2.4)}
        />
      </div>
      <div className="col-span-3 space-y-1.5">
        {rows.map(([k, v, ok], i) => (
          <motion.div
            key={k}
            className="flex items-center justify-between rounded-md border border-line bg-coal-2/80 px-2 py-1.5 text-[10px]"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.25 }}
          >
            <span className="text-mute">{k}</span>
            <span className={clsx("flex items-center gap-1", ok ? "text-emerald-300" : "text-amber-300")}>
              {v}
              {ok ? <Check className="h-3 w-3" /> : <TriangleAlert className="h-3 w-3" />}
            </span>
          </motion.div>
        ))}
        <div className="pt-1 text-[10px] text-mute">→ 3 passed · 1 sent to review</div>
      </div>
    </div>
  );
}

function Dashboard({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const bars = [40, 65, 52, 80, 70, 92, 85];
  return (
    <div className="grid h-full grid-cols-3 grid-rows-[auto_1fr] gap-2">
      {[
        ["Flows", "Live"],
        ["Queue", "Synced"],
        ["Status", "OK"],
      ].map(([k, v]) => (
        <div key={k} className="rounded-lg border border-line bg-coal-2/80 p-2">
          <div className="text-[9px] uppercase tracking-wider text-mute">{k}</div>
          <div className="font-display text-base font-bold text-white">{v}</div>
        </div>
      ))}
      <div className="col-span-3 flex items-end gap-1.5 rounded-lg border border-line bg-coal-2/60 p-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-electric to-violet"
            animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }}
            transition={loop(reduce, active ? 1.4 : 2.6, i * 0.12)}
          />
        ))}
      </div>
    </div>
  );
}

function Pipeline({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const steps = ["Trigger", "UiPath", "API", "Azure AD", "Done"];
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <div className="relative flex items-center justify-between">
        <div className="absolute inset-x-4 top-1/2 h-px bg-line" />
        <motion.div
          className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-electric-soft shadow-[0_0_12px_#e4ff8a]"
          animate={{ left: ["4%", "94%"] }}
          transition={loop(reduce, active ? 1.6 : 3)}
        />
        {steps.map((s) => (
          <div key={s} className="relative z-10 rounded-lg border border-line bg-coal-2 px-2 py-1.5 text-[10px] text-paper/80">
            {s}
          </div>
        ))}
      </div>
      <div className="space-y-1 font-mono text-[10px] text-mute">
        <div><span className="text-emerald-300">✓</span> joiner: account provisioned</div>
        <div><span className="text-emerald-300">✓</span> darwinbox → freshservice sync</div>
        <div><span className="text-electric-soft">»</span> travel: reconciling fares…</div>
      </div>
    </div>
  );
}

function Documents({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const bins = ["Invoice", "Contract", "ID proof"];
  return (
    <div className="flex h-full items-center gap-4">
      <div className="relative h-full w-1/3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute left-0 top-2 flex h-16 w-12 items-center justify-center rounded-md border border-line bg-white/10"
            animate={{ x: [0, 90, 90], y: [0, i * 30 - 20, i * 30 - 20], opacity: [1, 1, 0] }}
            transition={loop(reduce, active ? 1.5 : 2.6, i * 0.5)}
          >
            <FileText className="h-4 w-4 text-electric-soft" />
          </motion.div>
        ))}
      </div>
      <div className="flex-1 space-y-2">
        {bins.map((b, i) => (
          <div key={b} className="flex items-center justify-between rounded-md border border-line bg-coal-2/80 px-2 py-1.5 text-[10px]">
            <span className="text-paper/80">{b}</span>
            <span className="font-mono text-violet">{[0.97, 0.91, 0.88][i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
