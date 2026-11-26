import { useEffect, useRef, useState } from "react";

// Confidentiality screen shown before the deck on every visit, built from the Figma frame
// "01 · Intro · Cover" (node 106:146513) at its exact 1920×1080 coordinates and scaled to the screen.
// It counts "1 ..." to "5 ...", one step per second, then shows the button that opens the deck.
const COUNT = 5;
const W = 1920;
const H = 1080;
const imgWarning = "/assets/nda-warning.png";

// Same fit as the slides; on tall (portrait) screens it fits the 968px-wide text column instead of the whole
// frame, so the message stays readable on a phone.
function useGateScale() {
  const get = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return vw / vh < 1.2 ? Math.min((vw - 32) / 968, vh / 1000) : Math.min(vw / W, vh / H);
  };
  const [scale, setScale] = useState(get);
  useEffect(() => {
    const on = () => setScale(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return scale;
}

export default function Gate({ onOpen }) {
  const [n, setN] = useState(1);
  const button = useRef(null);
  const scale = useGateScale();
  const ready = n >= COUNT;

  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setN((v) => v + 1), 1000);
    return () => clearTimeout(t);
  }, [n, ready]);

  // Once the count is done, Enter or Space opens the deck too (without forcing a focus ring on touch screens).
  useEffect(() => {
    if (!ready) return;
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, onOpen]);

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-label="Confidentiality notice">
      <div className="gate-canvas" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div className="bg-black relative size-full">
          <div className="absolute content-stretch flex flex-col gap-[36px] items-center left-[476px] top-[183px] w-[968px]">
            <div className="h-[181px] relative shrink-0 w-[200px]">
              <img alt="Warning" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWarning} />
            </div>
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.34] min-w-full relative shrink-0 text-[40px] text-center text-white w-[min-content]">
              These are NDA-protected projects and must remain strictly confidential. Under no circumstances should they be shared with anyone or made publicly accessible.
            </p>
          </div>
          <p className="-translate-x-1/2 [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.34] left-[960px] text-[40px] text-center text-white top-[676px] w-[968px]" aria-live="polite">
            {`${n} ...`}
          </p>
          {/* Not in the Figma frame: the button the deck opens with, in the deck's pill-button style. */}
          <button
            ref={button}
            type="button"
            className={`gate-open absolute border-2 border-solid content-stretch flex items-center justify-center left-[960px] px-[30px] py-[20px] rounded-[100px] top-[770px] ${ready ? "is-ready" : ""}`}
            onClick={onOpen}
            disabled={!ready}
            aria-hidden={!ready}
          >
            <span className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['Manrope:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[24px] whitespace-nowrap">Open the deck</span>
          </button>
        </div>
      </div>
    </div>
  );
}
