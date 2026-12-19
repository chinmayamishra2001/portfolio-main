import { CanvasTexture, LinearFilter, RepeatWrapping, SRGBColorSpace } from "three";

/** Shared pointer in normalised device coords (-1..1), tracked on window so overlays don't block it. */
export const pointer = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true },
  );
}

const SANS = "'Segoe UI', system-ui, -apple-system, Roboto, sans-serif";
const MONO = "Consolas, 'Cascadia Code', Menlo, monospace";

function finish(canvas: HTMLCanvasElement) {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearFilter;
  tex.generateMipmaps = false;
  tex.anisotropy = 4;
  return tex;
}

/** A glowing text glyph, e.g. "</>", for floating symbol sprites. */
export function makeGlyphTexture(text: string, color: string) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${text.length > 2 ? 84 : 120}px ${MONO}`;
  ctx.shadowColor = color;
  ctx.shadowBlur = 28;
  ctx.fillStyle = color;
  ctx.fillText(text, size / 2, size / 2);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText(text, size / 2, size / 2);
  return { texture: finish(c), aspect: 1 };
}

/** A pill-shaped label ("chip") with a coloured dot, for tech icons and the skill orbit. */
export function makeChipTexture(label: string, color: string) {
  const h = 96;
  const pad = 34;
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = `600 40px ${SANS}`;
  const w = Math.ceil(measure.measureText(label).width + pad * 2 + 34);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const r = h / 2 - 6;
  ctx.beginPath();
  ctx.roundRect(4, 6, w - 8, h - 12, r);
  ctx.fillStyle = "rgba(12, 16, 6, 0.82)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(pad + 6, h / 2, 9, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.font = `600 40px ${SANS}`;
  ctx.fillStyle = "#fbfff0";
  ctx.textBaseline = "middle";
  ctx.fillText(label, pad + 30, h / 2 + 2);
  return { texture: finish(c), aspect: w / h };
}

type Token = [string, string];
const C = { kw: "#a78bfa", fn: "#d6ff5c", str: "#9fe3c4", num: "#f0b37e", cm: "#4b4f5e", tx: "#d9dbe3" };

const CODE: Token[][] = [
  [["# agentic automation pipeline", C.cm]],
  [["from ", C.kw], ["langchain.agents ", C.tx], ["import ", C.kw], ["create_agent", C.fn]],
  [["from ", C.kw], ["erp ", C.tx], ["import ", C.kw], ["EpicorClient", C.fn]],
  [],
  [["async def ", C.kw], ["process_invoice", C.fn], ["(doc):", C.tx]],
  [["    data = ", C.tx], ["await ", C.kw], ["extract", C.fn], ["(doc)", C.tx]],
  [["    checks = ", C.tx], ["validate", C.fn], ["(data, po)", C.tx]],
  [["    if ", C.kw], ["checks.score > ", C.tx], ["0.92", C.num], [":", C.tx]],
  [["        await ", C.kw], ["erp.", C.tx], ["post", C.fn], ["(data)", C.tx]],
  [["    else", C.kw], [":", C.tx]],
  [["        ", C.tx], ["notify", C.fn], ["(", C.tx], ['"review"', C.str], [")", C.tx]],
  [],
  [["agent = ", C.tx], ["create_agent", C.fn], ["(", C.tx]],
  [["    llm, tools=[", C.tx], ["graph_api", C.fn], [", ", C.tx], ["rpa_bot", C.fn], ["]", C.tx]],
  [[")", C.tx]],
  [],
  [["// node.js webhook", C.cm]],
  [["app.", C.tx], ["post", C.fn], ["(", C.tx], ["'/flow'", C.str], [", ", C.tx], ["async ", C.kw], ["(req) => {", C.tx]],
  [["  const ", C.kw], ["run = ", C.tx], ["await ", C.kw], ["bot.", C.tx], ["start", C.fn], ["(req.body)", C.tx]],
  [["  return ", C.kw], ["{ status: ", C.tx], ["'ok'", C.str], [", run }", C.tx]],
  [["})", C.tx]],
  [],
  [["SELECT ", C.kw], ["vendor, ", C.tx], ["SUM", C.fn], ["(amount)", C.tx]],
  [["FROM ", C.kw], ["invoices ", C.tx], ["GROUP BY ", C.kw], ["vendor;", C.tx]],
];

/** A scrolling code screen. Set `texture.offset.y` each frame to scroll. */
export function makeCodeTexture(variant: "monitor" | "terminal" = "monitor") {
  const w = 512;
  const h = 1024;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = variant === "monitor" ? "#07080c" : "#050609";
  ctx.fillRect(0, 0, w, h);
  ctx.font = `20px ${MONO}`;
  ctx.textBaseline = "top";
  const lineH = 30;
  const lines =
    variant === "monitor"
      ? CODE
      : ([
          [["$ ", C.str], ["uipath run ", C.tx], ["HR_Orchestrator", C.fn]],
          [["✓ ", C.str], ["Azure AD synced", C.tx]],
          [["✓ ", C.str], ["Darwinbox records: ", C.tx], ["128", C.num]],
          [["✓ ", C.str], ["Freshservice tickets closed", C.tx]],
          [["$ ", C.str], ["python ", C.tx], ["agent.py", C.fn]],
          [["» ", C.kw], ["planning 4 steps...", C.tx]],
          [["» ", C.kw], ["calling ", C.tx], ["graph_api", C.fn]],
          [["✓ ", C.str], ["done in ", C.tx], ["1.8s", C.num]],
        ] as Token[][]);
  let y = 18;
  let n = 1;
  while (y < h) {
    for (const line of lines) {
      if (y >= h) break;
      ctx.fillStyle = "#2a2d38";
      ctx.fillText(String(n).padStart(2, " "), 14, y);
      let x = 56;
      for (const [text, color] of line) {
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        x += ctx.measureText(text).width;
      }
      y += lineH;
      n++;
    }
  }
  const tex = finish(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(1, 0.55);
  return tex;
}
