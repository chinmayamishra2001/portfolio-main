"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import type { PreviewKind } from "@/data/projects";

/**
 * Code-drawn, animated cover art (crisp at any size, no image download).
 * One motif per project type. Animations are plain CSS (keyframes `cv-*` in
 * globals.css), pause while off-screen, and settle to a still frame for
 * reduced motion.
 */

const C = { lime: "#c8ff2e", soft: "#e4ff8a", violet: "#8b5cf6", paper: "#f1efe9", sheet: "#111311" };
const W = 1600;
const H = 1000;

/** Deterministic PRNG, so server and client render identical markup. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const anim = (name: string, dur: number, delay = 0, extra = "ease-in-out", iter = "infinite"): CSSProperties => ({
  animation: `${name} ${dur}s ${extra} ${delay}s ${iter} both`,
});

/* ---------------- motifs ---------------- */

function Neural({ id }: { id: string }) {
  const r = rng(7);
  const cx = 620;
  const cy = 470;
  const nodes = Array.from({ length: 34 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    return { x: cx + Math.cos(a) * d * 560, y: cy + Math.sin(a) * d * 360, s: 2.5 + r() * 4.5 };
  });
  const edges: [number, number][] = [];
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => i < j && edges.push([i, j]));
  });
  // a few spokes to the core
  [3, 9, 14, 21, 27, 31].forEach((i) => nodes[i] && edges.push([-1, i]));
  const P = (i: number) => (i === -1 ? { x: cx, y: cy } : nodes[i]);

  return (
    <g>
      {edges.map(([a, b], k) => (
        <path key={k} d={`M${P(a).x} ${P(a).y}L${P(b).x} ${P(b).y}`} stroke={C.lime} strokeOpacity={0.22} strokeWidth={1.4} />
      ))}
      {edges
        .filter((_, k) => k % 3 === 0)
        .map(([a, b], k) => (
          <path
            key={`p${k}`}
            d={`M${P(a).x} ${P(a).y}L${P(b).x} ${P(b).y}`}
            pathLength={100}
            stroke={C.soft}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="7 100"
            style={anim("cv-travel", 2.4 + (k % 4) * 0.5, k * 0.37, "linear")}
          />
        ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          className="cv"
          cx={n.x}
          cy={n.y}
          r={n.s}
          fill={i % 5 === 0 ? C.violet : C.soft}
          style={i % 2 ? anim("cv-pulse", 2.6 + (i % 5) * 0.4, (i % 7) * 0.3) : { opacity: 0.55 }}
        />
      ))}
      {/* core */}
      <circle cx={cx} cy={cy} r={150} fill={`url(#${id}-core)`} />
      <circle className="cv" cx={cx} cy={cy} r={112} fill="none" stroke={C.lime} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 12" style={anim("cv-spin", 40, 0, "linear")} />
      <circle className="cv" cx={cx} cy={cy} r={78} fill="none" stroke={C.soft} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="60 30 8 30" style={anim("cv-spin-rev", 16, 0, "linear")} />
      <circle className="cv" cx={cx} cy={cy} r={30} fill={C.soft} style={anim("cv-pulse", 2.2)} />
    </g>
  );
}

function Shield({ id }: { id: string }) {
  const cx = 560;
  const cy = 440;
  return (
    <g>
      <circle className="cv" cx={cx} cy={cy} r={320} fill="none" stroke={C.paper} strokeOpacity={0.12} strokeDasharray="2 14" strokeWidth={2} style={anim("cv-spin", 90, 0, "linear")} />
      <g className="cv" style={anim("cv-spin-rev", 30, 0, "linear")}>
        <circle cx={cx} cy={cy} r={240} fill="none" stroke={C.lime} strokeOpacity={0.35} strokeDasharray="90 40 10 40" strokeWidth={2} />
        {[0, 90, 200, 290].map((a) => (
          <circle key={a} cx={cx + Math.cos((a * Math.PI) / 180) * 240} cy={cy + Math.sin((a * Math.PI) / 180) * 240} r={7} fill={C.soft} />
        ))}
      </g>
      {/* radar sweep */}
      <g className="cv" style={{ ...anim("cv-spin", 5, 0, "linear"), transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box" }}>
        <path d={`M${cx} ${cy}L${cx + 300} ${cy}A300 300 0 0 0 ${cx + 300 * Math.cos(-0.9)} ${cy + 300 * Math.sin(-0.9)}Z`} fill={`url(#${id}-sweep)`} opacity={0.55} />
      </g>
      <circle cx={cx} cy={cy} r={165} fill={C.sheet} stroke={C.lime} strokeOpacity={0.25} />
      {/* shield + keyhole */}
      <path
        d={`M${cx} ${cy - 110}L${cx + 92} ${cy - 74}V${cy + 4}C${cx + 92} ${cy + 66} ${cx + 50} ${cy + 104} ${cx} ${cy + 124}C${cx - 50} ${cy + 104} ${cx - 92} ${cy + 66} ${cx - 92} ${cy + 4}V${cy - 74}Z`}
        fill={C.lime}
        fillOpacity={0.12}
        stroke={C.soft}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy - 8} r={20} fill={C.soft} />
      <path d={`M${cx - 10} ${cy + 4}L${cx + 10} ${cy + 4}L${cx + 15} ${cy + 52}L${cx - 15} ${cy + 52}Z`} fill={C.soft} />
      {/* one-time code being entered */}
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <rect x={cx - 207 + i * 72} y={cy + 230} width={54} height={66} rx={12} fill={C.sheet} stroke={C.paper} strokeOpacity={0.18} />
          <circle className="cv" cx={cx - 180 + i * 72} cy={cy + 263} r={9} fill={C.soft} style={anim("cv-type", 6, i * 0.45)} />
        </g>
      ))}
      {/* chat bubbles rising */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="cv" style={anim("cv-rise", 8, i * 2, "ease-out")}>
          <rect x={1000 + (i % 2) * 150} y={470} width={250} height={64} rx={32} fill={i % 2 ? C.sheet : C.lime} fillOpacity={i % 2 ? 1 : 0.9} stroke={C.paper} strokeOpacity={0.15} />
          <rect x={1030 + (i % 2) * 150} y={493} width={120} height={8} rx={4} fill={i % 2 ? C.paper : "#0e1206"} opacity={0.6} />
          <rect x={1030 + (i % 2) * 150} y={509} width={70} height={8} rx={4} fill={i % 2 ? C.paper : "#0e1206"} opacity={0.4} />
        </g>
      ))}
    </g>
  );
}

function Invoice({ id }: { id: string }) {
  const x = 380;
  const y = 170;
  const w = 460;
  const h = 620;
  const rows = [0, 1, 2, 3, 4];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={20} fill={C.sheet} stroke={C.paper} strokeOpacity={0.1} transform={`rotate(-9 ${x + w / 2} ${y + h / 2})`} />
      <rect x={x} y={y} width={w} height={h} rx={20} fill={C.sheet} stroke={C.paper} strokeOpacity={0.12} transform={`rotate(5 ${x + w / 2} ${y + h / 2})`} />
      <g>
        <rect x={x} y={y} width={w} height={h} rx={20} fill="#151714" stroke={C.lime} strokeOpacity={0.35} strokeWidth={1.5} />
        <rect x={x + 40} y={y + 44} width={150} height={22} rx={6} fill={C.soft} opacity={0.85} />
        <rect x={x + w - 160} y={y + 44} width={120} height={12} rx={6} fill={C.paper} opacity={0.25} />
        <rect x={x + w - 130} y={y + 66} width={90} height={12} rx={6} fill={C.paper} opacity={0.18} />
        <rect x={x + 40} y={y + 120} width={w - 80} height={1.5} fill={C.paper} opacity={0.12} />
        {rows.map((i) => (
          <g key={i}>
            <rect x={x + 40} y={y + 160 + i * 66} width={150 + ((i * 47) % 90)} height={12} rx={6} fill={C.paper} opacity={0.3} />
            <rect x={x + 40} y={y + 182 + i * 66} width={90} height={9} rx={4.5} fill={C.paper} opacity={0.14} />
            <rect x={x + w - 150} y={y + 166 + i * 66} width={70} height={12} rx={6} fill={C.paper} opacity={0.3} />
            <circle cx={x + w - 52} cy={y + 172 + i * 66} r={14} fill="none" stroke={C.lime} strokeOpacity={0.3} strokeWidth={2} />
            <path
              d={`M${x + w - 59} ${y + 172 + i * 66}l5 5l10 -11`}
              fill="none"
              stroke={C.soft}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray="100"
              style={anim("cv-check", 7, 0.5 + i * 0.7)}
            />
          </g>
        ))}
        <rect x={x + 40} y={y + h - 100} width={w - 80} height={60} rx={14} fill={C.lime} fillOpacity={0.12} stroke={C.lime} strokeOpacity={0.4} />
        <rect x={x + 64} y={y + h - 76} width={90} height={12} rx={6} fill={C.soft} opacity={0.6} />
        <rect x={x + w - 190} y={y + h - 80} width={126} height={20} rx={6} fill={C.soft} />
        {/* scan beam */}
        <g clipPath={`url(#${id}-sheet)`}>
          <g style={anim("cv-scan", 3.2, 0, "ease-in-out", "infinite alternate")}>
            <rect x={x} y={y - 140} width={w} height={140} fill={`url(#${id}-beam)`} />
            <rect x={x} y={y - 3} width={w} height={4} fill={C.soft} />
          </g>
        </g>
      </g>
      {/* pipeline nodes to the right */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={1040 + i * 150} cy={240} r={44} fill={C.sheet} stroke={C.lime} strokeOpacity={0.5} strokeWidth={2} />
          <circle className="cv" cx={1040 + i * 150} cy={240} r={14} fill={i === 2 ? C.violet : C.soft} style={anim("cv-pulse", 2.4, i * 0.6)} />
          {i < 2 && (
            <path d={`M${1084 + i * 150} 240H${1146 + i * 150}`} stroke={C.soft} strokeWidth={3} strokeLinecap="round" pathLength={100} strokeDasharray="30 100" style={anim("cv-travel", 1.6, i * 0.8, "linear")} />
          )}
        </g>
      ))}
      <defs>
        <clipPath id={`${id}-sheet`}>
          <rect x={x} y={y} width={w} height={h} rx={20} />
        </clipPath>
      </defs>
    </g>
  );
}

function Dashboard({ id }: { id: string }) {
  const bars = [0.42, 0.7, 0.55, 0.9, 0.62, 0.8, 0.48, 0.95, 0.72];
  const px = 140;
  const py = 160;
  const pw = 940;
  const ph = 600;
  const line = "M180 470 C260 420 300 450 360 400 S470 330 540 360 S650 260 720 290 S850 210 920 240 S1010 180 1040 200";
  return (
    <g>
      <rect x={px} y={py} width={pw} height={ph} rx={28} fill={C.sheet} stroke={C.paper} strokeOpacity={0.14} strokeWidth={2} />
      <rect x={px + 380} y={py + ph} width={180} height={50} fill={C.sheet} stroke={C.paper} strokeOpacity={0.1} />
      <rect x={px + 300} y={py + ph + 50} width={340} height={14} rx={7} fill={C.paper} opacity={0.12} />
      {/* KPI tiles */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={px + 40 + i * 205} y={py + 36} width={185} height={78} rx={14} fill="#171a14" stroke={C.paper} strokeOpacity={0.08} />
          <circle className="cv" cx={px + 66 + i * 205} cy={py + 62} r={7} fill={i === 1 ? C.violet : C.soft} style={anim("cv-blink", 2, i * 0.5)} />
          <rect x={px + 84 + i * 205} y={py + 56} width={80} height={10} rx={5} fill={C.paper} opacity={0.3} />
          <rect x={px + 60 + i * 205} y={py + 80} width={110} height={18} rx={6} fill={C.soft} opacity={0.75} />
        </g>
      ))}
      {/* line chart */}
      <path d={`${line} L1040 ${py + ph - 40} L180 ${py + ph - 40}Z`} fill={`url(#${id}-area)`} opacity={0.6} />
      <path d={line} fill="none" stroke={C.soft} strokeWidth={4} strokeLinecap="round" pathLength={100} strokeDasharray="100" style={anim("cv-drawloop", 6)} />
      {/* bars */}
      {bars.map((b, i) => (
        <rect
          key={i}
          className="cv"
          x={190 + i * 96}
          y={py + ph - 40 - b * 200}
          width={56}
          height={b * 200}
          rx={8}
          fill={i % 3 === 2 ? C.violet : C.lime}
          fillOpacity={0.85}
          style={{ ...anim("cv-grow", 3.2, i * 0.18), transformOrigin: "bottom" }}
        />
      ))}
      {/* gauge */}
      <circle cx={1300} cy={330} r={140} fill="none" stroke={C.paper} strokeOpacity={0.1} strokeWidth={22} />
      <circle
        cx={1300}
        cy={330}
        r={140}
        fill="none"
        stroke={C.lime}
        strokeWidth={22}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        transform="rotate(-90 1300 330)"
        style={anim("cv-gauge", 5, 0, "ease-in-out", "infinite alternate")}
      />
      <circle className="cv" cx={1300} cy={330} r={96} fill="none" stroke={C.soft} strokeOpacity={0.4} strokeDasharray="2 10" strokeWidth={3} style={anim("cv-spin", 30, 0, "linear")} />
      <rect x={1250} y={312} width={100} height={22} rx={6} fill={C.soft} />
      <rect x={1268} y={344} width={64} height={10} rx={5} fill={C.paper} opacity={0.3} />
    </g>
  );
}

function Docs({ id }: { id: string }) {
  const beam = 760;
  return (
    <g>
      {/* sheets flowing into the beam */}
      <g clipPath={`url(#${id}-left)`}>
        {[0, 1, 2].map((i) => (
          <g key={i} style={anim("cv-flow", 9, i * 3, "linear")}>
            <g transform={`translate(-480 ${250 + (i % 2) * 90}) rotate(${i % 2 ? 6 : -5})`}>
              <rect width={220} height={290} rx={16} fill="#151714" stroke={C.paper} strokeOpacity={0.15} />
              <rect x={24} y={28} width={90} height={14} rx={7} fill={C.soft} opacity={0.75} />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <rect key={k} x={24} y={70 + k * 30} width={110 + ((k * 37 + i * 20) % 60)} height={9} rx={4.5} fill={C.paper} opacity={0.22} />
              ))}
            </g>
          </g>
        ))}
      </g>
      {/* beam */}
      <rect x={beam - 90} y={-600} width={180} height={H + 1200} fill={`url(#${id}-vbeam)`} style={anim("cv-blink", 3)} />
      <rect x={beam - 2} y={-600} width={4} height={H + 1200} fill={C.soft} />
      {/* extracted data particles */}
      <g clipPath={`url(#${id}-right)`}>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={beam} y={200 + ((i * 53) % 560)} width={12} height={12} rx={3} fill={i % 3 ? C.soft : C.violet} style={anim("cv-flow-r", 3.5, i * 0.42, "linear")} />
        ))}
      </g>
      {/* structured output */}
      <rect x={880} y={190} width={540} height={560} rx={26} fill={C.sheet} stroke={C.lime} strokeOpacity={0.3} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <g key={k} style={anim("cv-row", 7, 0.4 + k * 0.5)}>
          <rect x={920} y={240 + k * 80} width={130} height={36} rx={10} fill={C.lime} fillOpacity={0.16} stroke={C.lime} strokeOpacity={0.4} />
          <rect x={940} y={253 + k * 80} width={80} height={10} rx={5} fill={C.soft} opacity={0.85} />
          <rect x={1070} y={250 + k * 80} width={180 + ((k * 61) % 120)} height={16} rx={8} fill={C.paper} opacity={0.32} />
        </g>
      ))}
      <defs>
        <clipPath id={`${id}-left`}>
          <rect x={-1200} y={-600} width={beam + 1200} height={H + 1200} />
        </clipPath>
        <clipPath id={`${id}-right`}>
          <rect x={beam} y={-600} width={880 - beam} height={H + 1200} />
        </clipPath>
      </defs>
    </g>
  );
}

const MOTIF: Record<PreviewKind, { focus: [number, number]; render: (id: string) => ReactNode }> = {
  chat: { focus: [620, 470], render: (id) => <Neural id={id} /> },
  whatsapp: { focus: [560, 440], render: (id) => <Shield id={id} /> },
  invoice: { focus: [610, 480], render: (id) => <Invoice id={id} /> },
  dashboard: { focus: [610, 460], render: (id) => <Dashboard id={id} /> },
  document: { focus: [760, 470], render: (id) => <Docs id={id} /> },
  pipeline: { focus: [610, 480], render: (id) => <Invoice id={id} /> },
};

export function AnimatedCover({ kind, variant = "card" }: { kind: PreviewKind; variant?: "card" | "hero" }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = `cv${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const motif = MOTIF[kind];
  // On the case-study hero the title sits bottom-left, so the art moves up and right.
  const shift = variant === "hero" ? "translate(520 -90) scale(0.92)" : undefined;
  const [fx, fy] = motif.focus;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.setAttribute("data-run", String(e.isIntersecting)), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="cover-anim absolute inset-0 h-full w-full"
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx={fx} cy={fy} r={720} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.lime} stopOpacity={0.32} />
          <stop offset="0.45" stopColor={C.violet} stopOpacity={0.08} />
          <stop offset="1" stopColor={C.violet} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor={C.soft} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.lime} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-sweep`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.lime} stopOpacity={0} />
          <stop offset="1" stopColor={C.soft} stopOpacity={0.7} />
        </linearGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.lime} stopOpacity={0} />
          <stop offset="1" stopColor={C.lime} stopOpacity={0.35} />
        </linearGradient>
        <linearGradient id={`${id}-vbeam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.lime} stopOpacity={0} />
          <stop offset="0.5" stopColor={C.lime} stopOpacity={0.35} />
          <stop offset="1" stopColor={C.lime} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.lime} stopOpacity={0.35} />
          <stop offset="1" stopColor={C.lime} stopOpacity={0} />
        </linearGradient>
        <pattern id={`${id}-grid`} width={80} height={80} patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke={C.paper} strokeOpacity={0.05} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="#08090a" />
      <rect width={W} height={H} fill={`url(#${id}-grid)`} />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />
      <g transform={shift} opacity={variant === "hero" ? 0.7 : 1}>
        {motif.render(id)}
      </g>
    </svg>
  );
}
