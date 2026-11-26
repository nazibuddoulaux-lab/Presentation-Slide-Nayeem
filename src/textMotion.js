// Brings a slide's text in as a wave, top to bottom: each row of text glides up and fades in together.
// Only text moves; backgrounds, images, rules and shapes stay put. Uses the Web Animations API with
// transform + opacity only, so it runs on the compositor and stays smooth on phones too, and the slide's
// own CSS (absolute positions, translate/rotate) is left untouched.

const RISE = 44; // px in slide units (1920-wide), about 2–3% of the slide height
const DURATION = 1100;
const ROW_STEP = 80; // delay between rows
const IN_ROW_STEP = 25; // small offset left → right inside a row
const MAX_DELAY = 950;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"; // long, soft ease-out

// A "text block" is the outermost element that holds text directly (a <p>, a link, a multi-line heading <div>).
function textBlocks(root) {
  const blocks = [];
  const walk = (el) => {
    for (const child of el.children) {
      const ownText = [...child.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const isTextWrapper =
        !ownText &&
        child.children.length &&
        [...child.children].every((c) => c.tagName === "P" || c.tagName === "SPAN") &&
        child.textContent.trim() &&
        !child.querySelector("img");
      // A wrapper with no size of its own (it only groups absolutely positioned text) is looked into instead.
      const hasBox = child.offsetWidth > 0 && child.offsetHeight > 0;
      if (ownText || (isTextWrapper && hasBox)) blocks.push(child);
      else walk(child);
    }
  };
  walk(root);
  return blocks;
}

export function animateText(canvas) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return [];
  const slideTop = canvas.getBoundingClientRect().top;
  const scale = canvas.getBoundingClientRect().width / 1920 || 1;

  const blocks = textBlocks(canvas)
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && r.height > 0)
    .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);

  // Group into rows: blocks whose tops are within 40 slide-px of the row's first block share a row.
  let row = -1;
  let rowTop = -Infinity;
  let inRow = 0;
  const timed = blocks.map((b) => {
    const top = (b.r.top - slideTop) / scale;
    if (top - rowTop > 40) {
      row += 1;
      rowTop = top;
      inRow = 0;
    } else inRow += 1;
    return { ...b, delay: Math.min(row * ROW_STEP + inRow * IN_ROW_STEP, MAX_DELAY) };
  });

  return timed.map(({ el, delay }) =>
    el.animate(
      [
        { opacity: 0, transform: `translate3d(0, ${RISE}px, 0)` },
        { opacity: 1, offset: 0.55 },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      { duration: DURATION, delay, easing: EASE, fill: "backwards" }
    )
  );
}
