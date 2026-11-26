import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animateText } from "./textMotion.js";
import Gate from "./Gate.jsx";

// Every slide is a 1920×1080 Figma frame rebuilt in code (src/slides/sNN.jsx). The deck scales the
// whole frame to fit the screen, so layout, type and spacing stay exactly as designed at any size.
const modules = import.meta.glob("./slides/s[0-9][0-9].jsx", { eager: true });
const SLIDES = Object.keys(modules)
  .sort()
  .map((k) => modules[k].default);
const TOTAL = SLIDES.length;
const W = 1920;
const H = 1080;

const SECTIONS = [
  { from: 1, label: "Intro" },
  { from: 4, label: "Case study 1 · Checkout" },
  { from: 17, label: "Case study 2 · Engagement" },
  { from: 26, label: "Case study 3 · Design system" },
  { from: 36, label: "Case study 4 · UBIX" },
  { from: 45, label: "Outro" },
];
const sectionOf = (n) => [...SECTIONS].reverse().find((s) => n >= s.from).label;

const clamp = (n) => Math.min(TOTAL, Math.max(1, n));
const fromHash = () => clamp(parseInt(window.location.hash.replace(/\D/g, ""), 10) || 1);

function useScale(ref) {
  const [box, setBox] = useState({ scale: 1, w: W, h: H });
  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const cs = getComputedStyle(el);
      const width = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const height = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const scale = Math.min(width / W, height / H);
      setBox({ scale, w: W * scale, h: H * scale });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return box;
}

export default function App() {
  const [current, setCurrent] = useState(fromHash);
  const [grid, setGrid] = useState(false);
  const [locked, setLocked] = useState(true); // the NDA screen is up until "Open the deck" is pressed
  const [idle, setIdle] = useState(false);
  const viewport = useRef(null);
  const { scale, w, h } = useScale(viewport);

  const go = useCallback((n) => {
    const next = clamp(n);
    setCurrent(next);
    if (fromHash() !== next || !window.location.hash) history.replaceState(null, "", `#${next}`);
  }, []);

  // Hash links inside slides (e.g. "Case Study 1" → #4) and browser back/forward.
  useEffect(() => {
    const onHash = () => {
      const n = fromHash();
      setCurrent(n);
      setGrid(false);
    };
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) history.replaceState(null, "", "#1");
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Push a history entry when a link inside a slide is clicked, so Back returns to where you were.
  const onSlideClick = (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    e.preventDefault();
    const n = clamp(parseInt(a.getAttribute("href").slice(1), 10));
    history.pushState(null, "", `#${n}`);
    go(n);
  };
  useEffect(() => {
    const onPop = () => go(fromHash());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [go]);

  useEffect(() => {
    document.title = `${current} / ${TOTAL} · ${sectionOf(current)} · Nazibuddoula Nayeem`;
  }, [current]);

  // Keyboard.
  useEffect(() => {
    const onKey = (e) => {
      if (locked || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (grid && k === "Escape") return setGrid(false);
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(k)) {
        if (k === "Enter" && e.target.closest?.("a,button")) return;
        e.preventDefault();
        go(current + 1);
      } else if (["ArrowUp", "PageUp", "Backspace"].includes(k)) {
        e.preventDefault();
        go(current - 1);
      } else if (k === "Home") go(1);
      else if (k === "End") go(TOTAL);
      else if (k === "g" || k === "G" || k === "Escape") setGrid((g) => !g);
      else if (k === "f" || k === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go, grid, locked]);

  // Vertical navigation: swipe up / scroll down for the next slide, swipe down / scroll up for the previous one.
  const touch = useRef(null);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  };
  const onTouchEnd = (e) => {
    if (!touch.current || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx) * 1.2) go(current + (dy < 0 ? 1 : -1));
  };
  const wheelLock = useRef(0);
  const onWheel = (e) => {
    const d = e.deltaY;
    if (Math.abs(d) < 30 || Date.now() < wheelLock.current) return;
    wheelLock.current = Date.now() + 650;
    go(current + (d > 0 ? 1 : -1));
  };

  // Controls fade out while presenting and come back on any pointer movement.
  useEffect(() => {
    let t;
    const wake = () => {
      setIdle(false);
      clearTimeout(t);
      t = setTimeout(() => setIdle(true), 2600);
    };
    wake();
    window.addEventListener("pointermove", wake);
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      clearTimeout(t);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  // Text on the slide that just came in animates in; the slide itself switches without a transition.
  useLayoutEffect(() => {
    const canvas = viewport.current?.querySelector(`.canvas[data-slide="${current}"]`);
    if (!canvas || locked) return;
    const animations = animateText(canvas);
    return () => animations.forEach((a) => a.cancel());
  }, [current, locked]);

  // Keep the previous slide mounted for the transition, and the next ones warm so images are ready.
  const mounted = new Set([current - 1, current, current + 1, current + 2].filter((n) => n >= 1 && n <= TOTAL));

  return (
    <div className={`deck ${idle ? "is-idle" : ""}`}>
      {locked && <Gate onOpen={() => setLocked(false)} />}
      <div className="viewport" inert={locked ? "" : undefined} ref={viewport} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onWheel={onWheel}>
        <div className="frame" style={{ width: w, height: h }}>
          {SLIDES.map((Slide, i) => {
            const n = i + 1;
            if (!mounted.has(n)) return null;
            const state = n === current ? "is-current" : n < current ? "is-before" : "is-after";
            return (
              <section
                key={n}
                className={`slide ${state}`}
                aria-hidden={n !== current}
                aria-label={`Slide ${n} of ${TOTAL}`}
                inert={n !== current ? "" : undefined}
                onClick={onSlideClick}
              >
                <div className="canvas" data-slide={n} style={{ transform: `scale(${scale})` }}>
                  <Slide />
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <nav className="controls" aria-label="Slide navigation" inert={locked ? "" : undefined}>
        <button type="button" onClick={() => go(current - 1)} disabled={current === 1} aria-label="Previous slide">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
        </button>
        <button type="button" className="count" onClick={() => setGrid(true)} aria-label="Show all slides">
          <span>{current}</span>
          <span className="sep">/</span>
          <span>{TOTAL}</span>
        </button>
        <button type="button" onClick={() => go(current + 1)} disabled={current === TOTAL} aria-label="Next slide">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
        </button>
      </nav>
      <div className="progress" aria-hidden="true">
        <div style={{ width: `${(current / TOTAL) * 100}%` }} />
      </div>
      <p className="rotate-hint" aria-hidden="true">Turn your phone sideways for a bigger view</p>

      {grid && <Overview current={current} onPick={(n) => { history.pushState(null, "", `#${n}`); go(n); setGrid(false); }} onClose={() => setGrid(false)} />}
    </div>
  );
}

// Thumbnails of every slide, grouped by section. Opened with G / Esc or by tapping the counter.
function Overview({ current, onPick, onClose }) {
  const ref = useRef(null);
  const [thumbW, setThumbW] = useState(320);
  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const width = el.querySelector(".thumb")?.getBoundingClientRect().width;
      if (width) setThumbW(width);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.querySelector(".thumb.is-current")?.scrollIntoView({ block: "center" });
    return () => ro.disconnect();
  }, []);
  return (
    <div className="overview" ref={ref} role="dialog" aria-label="All slides">
      <div className="overview-head">
        <p>All slides</p>
        <button type="button" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {SECTIONS.map((s, si) => {
        const to = (SECTIONS[si + 1]?.from ?? TOTAL + 1) - 1;
        return (
          <section key={s.label}>
            <h2>{s.label}</h2>
            <div className="thumbs">
              {SLIDES.slice(s.from - 1, to).map((Slide, i) => {
                const n = s.from + i;
                return (
                  <button type="button" key={n} className={`thumb ${n === current ? "is-current" : ""}`} onClick={() => onPick(n)} aria-label={`Go to slide ${n}`}>
                    <div className="thumb-canvas" style={{ transform: `scale(${thumbW / W})` }} inert="">
                      <Slide />
                    </div>
                    <span>{n}</span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
