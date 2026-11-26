// Turns the utility classes that Figma's design-to-code output uses (a Tailwind-style vocabulary,
// mostly arbitrary values like left-[80px]) into plain CSS, so the slides keep Figma's exact numbers
// without pulling Tailwind into the project. Only the utilities the slides use are supported;
// anything unknown is ignored (most "unknown" tokens are just words inside strings).

const WEIGHTS = {
  thin: 100, extralight: 200, extra_light: 200, light: 300, regular: 400, normal: 400,
  medium: 500, semibold: 600, semi_bold: 600, bold: 700, extrabold: 800, extra_bold: 800, black: 900,
};

const unarb = (v) =>
  v
    .replace(/_/g, " ")
    // var(--token\/name,#fff) -> #fff : the tokens are not defined here, the fallback is the design value
    .replace(/var\(--[^,()]+,\s*([^()]+?)\)/g, "$1");

const isColor = (v) => /^(#|rgb|hsl|transparent|white|black|currentcolor|var\()/i.test(v) || v.startsWith("color:");

const STATIC = {
  absolute: "position:absolute", relative: "position:relative",
  block: "display:block", flex: "display:flex", "inline-grid": "display:inline-grid", contents: "display:contents",
  "flex-col": "flex-direction:column", "flex-none": "flex:none", "shrink-0": "flex-shrink:0",
  "items-center": "align-items:center", "items-start": "align-items:flex-start", "items-end": "align-items:flex-end",
  "justify-center": "justify-content:center", "justify-between": "justify-content:space-between", "justify-end": "justify-content:flex-end",
  "content-stretch": "align-content:stretch", "place-items-start": "place-items:start",
  "col-1": "grid-column:1", "row-1": "grid-row:1",
  "size-full": "width:100%;height:100%", "w-full": "width:100%", "h-full": "height:100%", "h-0": "height:0",
  "min-w-full": "min-width:100%", "min-w-px": "min-width:1px", "max-w-none": "max-width:none",
  "inset-0": "inset:0", "left-0": "left:0", "top-0": "top:0", "top-px": "top:1px",
  "mb-0": "margin-bottom:0", "ml-0": "margin-left:0", "mt-0": "margin-top:0",
  "overflow-clip": "overflow:clip", "overflow-hidden": "overflow:hidden",
  "object-cover": "object-fit:cover", "object-contain": "object-fit:contain",
  "pointer-events-none": "pointer-events:none", "cursor-pointer": "cursor:pointer",
  italic: "font-style:italic", "not-italic": "font-style:normal",
  "font-extralight": "font-weight:200", "font-light": "font-weight:300", "font-normal": "font-weight:400",
  "font-medium": "font-weight:500", "font-semibold": "font-weight:600", "font-bold": "font-weight:700",
  "leading-none": "line-height:1",
  "text-center": "text-align:center", "text-right": "text-align:right", "text-white": "color:#fff",
  "whitespace-nowrap": "white-space:nowrap", "whitespace-pre": "white-space:pre", "whitespace-pre-wrap": "white-space:pre-wrap",
  "bg-white": "background-color:#fff", "bg-black": "background-color:#000", "bg-clip-padding": "background-clip:padding-box",
  border: "border-width:1px", "border-0": "border-width:0", "border-2": "border-width:2px", "border-solid": "border-style:solid", "border-white": "border-color:#fff",
  "-translate-x-1/2": "translate:-50% 0", "-translate-x-full": "translate:-100% 0",
  "-rotate-90": "rotate:-90deg", "rotate-180": "rotate:180deg", "-scale-y-100": "scale:1 -1",
  "bg-gradient-to-t": "background-image:linear-gradient(to top,var(--g-from,transparent),var(--g-to,transparent))",
  "bg-gradient-to-l": "background-image:linear-gradient(to left,var(--g-from,transparent),var(--g-to,transparent))",
};

// Lower number = earlier in the stylesheet, so later groups win ties (e.g. font-semibold beats the
// weight implied by font-['Inter:Medium'], as in Tailwind where utilities are ordered the same way).
const ORDER = { font: 0, base: 1, weight: 2 };

const PREFIX = [
  ["left-", "left"], ["top-", "top"], ["w-", "width"], ["h-", "height"], ["size-", "width,height"],
  ["gap-", "gap"], ["p-", "padding"], ["px-", "padding-left,padding-right"], ["py-", "padding-top,padding-bottom"],
  ["pt-", "padding-top"], ["pb-", "padding-bottom"], ["mb-", "margin-bottom"], ["inset-", "inset"],
  ["leading-", "line-height"], ["tracking-", "letter-spacing"], ["rounded-", "border-radius"],
  ["aspect-", "aspect-ratio"], ["flex-", "flex"], ["grid-cols-", "grid-template-columns"], ["grid-rows-", "grid-template-rows"],
];

function fontRule(spec) {
  // font-['Inter:Semi_Bold'] -> family Inter, weight 600
  const m = spec.match(/^'([^':]+)(?::([^']+))?'$/);
  if (!m) return null;
  const family = m[1].replace(/_/g, " ");
  const style = (m[2] || "Regular").toLowerCase();
  const italic = style.includes("italic");
  const w = WEIGHTS[style.replace(/italic/, "").replace(/^_|_$/g, "") || "regular"] ?? 400;
  const fallback = /mono|code/i.test(family) ? "monospace" : /serif/i.test(family) && !/sans/i.test(family) ? "serif" : "sans-serif";
  return `font-family:"${family}",${fallback};font-weight:${w}${italic ? ";font-style:italic" : ""}`;
}

export function ruleFor(cls) {
  if (STATIC[cls]) return { css: STATIC[cls], order: /^font-(extralight|light|normal|medium|semibold|bold)$/.test(cls) ? ORDER.weight : ORDER.base };

  // [prop:value] arbitrary property
  let m = cls.match(/^\[([a-z-]+):(.+)\]$/);
  if (m) return { css: `${m[1]}:${unarb(m[2])}`, order: ORDER.base };

  m = cls.match(/^(-?)([a-z-]+?)-\[(.+)\]$/);
  if (!m) return null;
  const [, neg, key, raw] = m;
  const v = unarb(raw);
  const val = neg ? `calc(${v} * -1)` : v;

  switch (key) {
    case "font": { const r = fontRule(raw); return r && { css: r, order: ORDER.font }; }
    case "text":
      if (v.startsWith("color:")) return { css: `color:${v.slice(6)}`, order: ORDER.base };
      return { css: isColor(v) ? `color:${v}` : `font-size:${v}`, order: ORDER.base };
    case "bg": return { css: `background-color:${v}`, order: ORDER.base };
    case "border": return { css: isColor(v) ? `border-color:${v}` : `border-width:${v}`, order: ORDER.base };
    case "rotate": return { css: `rotate:${val}`, order: ORDER.base };
    case "drop-shadow": return { css: `filter:drop-shadow(${v})`, order: ORDER.base };
    case "from": return { css: /%$/.test(v) ? `--g-from-pos:${v}` : `--g-from:${v}`, order: ORDER.base };
    case "to": return { css: /%$/.test(v) ? `--g-to-pos:${v}` : `--g-to:${v}`, order: ORDER.base };
  }
  for (const [p, props] of PREFIX) {
    if (`${key}-` === p) return { css: props.split(",").map((pr) => `${pr}:${val}`).join(";"), order: ORDER.base };
  }
  return null;
}

const esc = (cls) =>
  cls.replace(/[^a-zA-Z0-9_-]/g, (c) => "\\" + c).replace(/^(-?)(\d)/, (_, a, d) => `${a}\\3${d} `);

export function cssFor(classes) {
  const rules = [];
  for (const cls of classes) {
    const r = ruleFor(cls);
    if (!r) continue;
    rules.push({ ...r, text: `.${esc(cls)}{${r.css}}` });
    // Figma keeps a word on the line when it overshoots the text box by a fraction of a pixel; browsers
    // wrap it. Give fixed-width text (not boxes) half a pixel of room so lines break where Figma breaks them.
    const w = cls.match(/^w-\[(\d+(?:\.\d+)?)px\]$/);
    if (w) rules.push({ order: ORDER.weight + 1, text: `p.${esc(cls)},a.${esc(cls)},span.${esc(cls)},div.${esc(cls)}:has(> p):not([class*="bg-"]){width:${+w[1] + 0.5}px}` });
  }
  rules.sort((a, b) => a.order - b.order);
  return rules.map((r) => r.text).join("\n");
}

export function classesIn(source) {
  // Every whitespace/quote-separated token is a candidate; non-classes are dropped by ruleFor().
  const out = new Set();
  for (const c of source.split(/[\s"`{}]+/)) {
    if (!c) continue;
    out.add(c);
    // Classes written inside JS strings carry an escaped backslash ("\\/") that is a single one at runtime.
    if (c.includes("\\\\")) out.add(c.replace(/\\\\/g, "\\"));
  }
  return out;
}
