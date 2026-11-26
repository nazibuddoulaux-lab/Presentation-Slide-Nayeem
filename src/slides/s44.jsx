const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const M = "font-['Sometype_Mono:Medium'] font-medium";
const A = "font-['Arvo:Regular'] not-italic";
// "END OF UBIX LABS CASE STUDY" set on a circle (Figma "CircularText 1"): [left, top, box, rotation°, glyph, font]
const glyphs = [
  [96.95, 246.81, 0.753, -167, "E", M], [70.58, 237.4, 0.838, -154.15, "N", A], [46.96, 222.38, 0.882, -141.31, "D", A],
  [27.26, 202.5, 0.882, -128.46, " ", A], [12.47, 178.76, 0.837, -115.62, "O", A], [3.34, 152.35, 0.751, -102.77, "F", A],
  [0.31, 124.59, 0.628, -89.92, " ", M], [3.55, 96.74, 0.752, -77.08, "U", A], [12.89, 70.31, 0.838, -64.23, "B", A],
  [27.86, 46.64, 0.882, -51.38, "I", A], [47.71, 26.92, 0.882, -38.54, "X", A], [71.45, 12.12, 0.838, -25.69, " ", A],
  [97.89, 3, 0.751, -12.85, "L", M], [125.7, 0, 0.627, 0, "A", M], [153.5, 3.14, 0.751, 12.85, "B", M],
  [179.9, 12.4, 0.838, 25.69, "S", A], [203.56, 27.31, 0.882, 38.54, " ", A], [223.31, 47.13, 0.882, 51.38, "C", A],
  [238.16, 70.88, 0.838, 64.23, "A", A], [247.37, 97.35, 0.752, 77.08, "S", A], [250.47, 125.22, 0.628, 89.92, "E", A],
  [247.3, 152.97, 0.751, 102.77, " ", A], [238.04, 179.33, 0.837, 115.62, "S", A], [223.13, 202.99, 0.882, 128.46, "T", A],
  [203.33, 222.77, 0.882, 141.31, "U", A], [179.64, 237.67, 0.838, 154.15, "D", A], [153.22, 246.95, 0.753, 167, "Y", M],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>OUTCOME</p>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#1c6cee] text-[24px] top-[609px] whitespace-nowrap`}>WHAT I LEARNED</p>
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[80px] top-[137px] w-[848px]">
        <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-none not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-full`}>Making enterprise AI easier to use</p>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-full`}>
              <p className="leading-[1.4] mb-[10px]">UBIX brought multiple AI capabilities into one no-code platform. As Product Designer and Visual Lead, I helped make these complex capabilities easier to understand and use while giving enterprise teams the flexibility they needed.</p>
              <p className="leading-[1.4]">From the platform’s design system to its website, I worked to create a consistent experience that made UBIX’s potential easier to see. Oracle also looked at investing in the platform.</p>
            </div>
          </div>
        </div>
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#212121] text-[24px] top-[666px] tracking-[0.24px] w-[818px]`}>
        <span className="leading-[1.4]">{`Experts are the best research partners. `}</span>
        <span className="font-['Inter:Regular'] font-normal leading-[1.4]">With no product to compare to, the data science team was our shortcut to understanding users.</span>
      </p>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#212121] text-[24px] top-[757px] tracking-[0.24px] w-[814px]`}>
        <span className="leading-[1.4]">A design system works when the team builds it.</span>
        <span className="font-['Inter:Regular'] font-normal leading-[1.4]">{` Co-creating it kept 200+ screens consistent.`}</span>
      </p>
      <div className="absolute left-[1503.22px] size-[250.779px] top-[115px]" aria-label="End of UBIX Labs case study">
        {glyphs.map(([l, t, s, r, g, f], i) => (
          <div key={i} className="-translate-x-1/2 absolute flex items-center justify-center" style={{ left: l, top: t, width: s, height: s }}>
            <div className="flex-none" style={{ transform: `rotate(${r}deg)` }}>
              {/* centred on its anchor point, the way Figma lays out circular text */}
              <p className={`[word-break:break-word] ${f} leading-[0px] relative size-[0.627px] text-[#80b7d9] text-[37.617px] text-center whitespace-pre`} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>{g}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">44</p>
    </div>
  );
}
