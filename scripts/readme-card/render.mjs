import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const W = 828, H = 280;

const chips = [
  { label: "React", color: "#61DAFB", w: 86 },
  { label: "Next.js", color: "#ffffff", w: 100 },
  { label: "TypeScript", color: "#3178C6", w: 118 },
  { label: "Node.js", color: "#3C873A", w: 98 },
  { label: "Python", color: "#3776AB", w: 94 },
  { label: "Vue.js", color: "#42B883", w: 88 },
];

const Chip = ({ x, label, color }) =>
  h("g", { transform: `translate(${x}, 196)` },
    h("rect", { width: chips.find(c => c.label === label).w, height: 34, rx: 8,
      fill: "none", stroke: color, strokeOpacity: 0.55, strokeWidth: 1.2 }),
    h("circle", { cx: 16, cy: 17, r: 4, fill: color }),
    h("text", { x: 28, y: 22, fill: "#e2e8f0", fontSize: 14,
      fontFamily: "Segoe UI, -apple-system, sans-serif" }, label));

const Card = () =>
  h("svg", { xmlns: "http://www.w3.org/2000/svg", width: W, height: H, viewBox: `0 0 ${W} ${H}` },
    h("defs", null,
      h("linearGradient", { id: "border", x1: "0", y1: "0", x2: "1", y2: "1" },
        h("stop", { offset: "0%", stopColor: "#7C3AED" }),
        h("stop", { offset: "50%", stopColor: "#06B6D4" }),
        h("stop", { offset: "100%", stopColor: "#EC4899" })),
      h("linearGradient", { id: "glow", x1: "0", y1: "0", x2: "1", y2: "0" },
        h("stop", { offset: "0%", stopColor: "#7C3AED", stopOpacity: 0.35 }),
        h("stop", { offset: "100%", stopColor: "#06B6D4", stopOpacity: 0 })),
      h("linearGradient", { id: "sheen", x1: "0", y1: "0", x2: "1", y2: "0" },
        h("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: 0 }),
        h("stop", { offset: "50%", stopColor: "#ffffff", stopOpacity: 0.07 }),
        h("stop", { offset: "100%", stopColor: "#ffffff", stopOpacity: 0 })),
      h("clipPath", { id: "clip" },
        h("rect", { width: W, height: H, rx: 16 }))),
    h("style", null, `
      .sheen { animation: sweep 6s ease-in-out infinite; }
      @keyframes sweep { 0%,55% { transform: translateX(-${W + 200}px); } 100% { transform: translateX(${W + 200}px); } }
      .dot { animation: pulse 2.2s ease-in-out infinite; }
      @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.25; } }
      .title { animation: rise 1s ease-out both; }
      @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
    `),
    h("rect", { width: W, height: H, rx: 16, fill: "#0D1117", stroke: "url(#border)", strokeWidth: 2 }),
    h("rect", { width: W, height: H, rx: 16, fill: "url(#glow)" }),
    h("g", { clipPath: "url(#clip)" },
      h("rect", { className: "sheen", x: -300, y: 0, width: 300, height: H, fill: "url(#sheen)" })),
    h("g", { className: "title" },
      h("text", { x: 32, y: 78, fill: "#ffffff", fontSize: 46, fontWeight: 700,
        fontFamily: "Segoe UI, -apple-system, sans-serif" }, "Mxsuzu"),
      h("text", { x: 32, y: 112, fill: "#06B6D4", fontSize: 20, fontWeight: 600,
        fontFamily: "Segoe UI, -apple-system, sans-serif" }, "Full Stack Developer"),
      h("text", { x: 32, y: 142, fill: "#8b949e", fontSize: 15,
        fontFamily: "Segoe UI, -apple-system, sans-serif" },
        "Windows tools · game utilities · web apps — built with React, Node.js & Python"),
      h("g", null,
        h("circle", { className: "dot", cx: 40, cy: 30, r: 5, fill: "#3C873A" }),
        h("text", { x: 54, y: 35, fill: "#7ee2a8", fontSize: 13,
          fontFamily: "Segoe UI, -apple-system, sans-serif" }, "open to collaborate")),
      ...(() => {
        let x = 32;
        return chips.map(c => {
          const el = h(Chip, { x, label: c.label, color: c.color });
          x += c.w + 12;
          return el;
        });
      })()));

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "assets", "profile-card.svg");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, renderToStaticMarkup(h(Card)).replace(/^<svg/, '<?xml version="1.0" encoding="UTF-8"?>\n<svg') + "\n");
console.log("wrote", out);
