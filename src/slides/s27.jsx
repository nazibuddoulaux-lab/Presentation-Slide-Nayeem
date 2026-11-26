const imgImageShotColourTokens = "/assets/fig/eff0a2d7-9e39-41b4-82f4-af1718f6f60a.png";
const imgImageShotSpacingScaleCssClasses = "/assets/fig/c4b18ff6-951b-4f2b-9f38-60b61a389d36.png";
const imgImageShotTypeScale = "/assets/fig/8a9fa757-eb57-472f-b2e3-030e1653d68a.png";

const cols = [
  [80, "Colour", "Role-based names like cta/default, cta/hover, border/interactive, background/grey, positive, negative, info. A brand change touches the token, not 1,000 components.", imgImageShotColourTokens, 600, "Colour tokens"],
  [680, "Spacing", "An 8pt scale (4px only as an exception). Each step maps to a CSS class (.m-sm / .p-sm) and grows per breakpoint, so designers and developers speak the same language.", imgImageShotSpacingScaleCssClasses, 600, "Spacing scale → CSS classes"],
  [1280, "Type", "One variable font (Inter) and a scale from Label to Largest. Every size divides by 4, and weights are mapped to CSS values for handoff.", imgImageShotTypeScale, 601, "Type scale"],
];

export default function Slide() {
  return (
    <div className="bg-[#ececec] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">27</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">FOUNDATIONS AS TOKENS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.12] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] w-[1700px]">Name things by their job, not their look</p>
      {cols.map(([x, t, d, src, h, label]) => (
        <div key={t}>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] not-italic text-[#1c6eed] text-[28px] top-[230px] whitespace-nowrap" style={{ left: x }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] not-italic text-[#666] text-[20px] top-[276px] w-[540px]" style={{ left: x }}>{d}</p>
          <div className="absolute top-[480px] w-[540px]" style={{ left: x, height: h }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[18px] top-[440px] whitespace-nowrap" style={{ left: x }}>{label}</p>
        </div>
      ))}
    </div>
  );
}
