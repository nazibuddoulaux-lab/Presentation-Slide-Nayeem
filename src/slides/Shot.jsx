// An image from the Figma frame with its small grey caption above it.
export default function Shot({ x, y, w, h, src, label, lx, ly, cls = "font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[18px] whitespace-nowrap", lw }) {
  return (
    <>
      <div className="absolute" style={{ left: x, top: y, width: w, height: h }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
      </div>
      {label != null && (
        <p className={`[word-break:break-word] absolute ${cls}`} style={{ left: lx ?? x, top: ly ?? y - 40, width: lw }}>{label}</p>
      )}
    </>
  );
}
