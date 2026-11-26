const funnel = [
  [380, 900, "bg-[#d1def7]", "text-[#212121]", "text-[#666]", "Homepage", "Biggest drop-off", "−78% bounce"],
  [510, 558, "bg-[#d1def7]", "text-[#212121]", "text-[#666]", "Editor", "Second biggest", "+92% users editing"],
  [640, 342, "bg-[#1c6eed]", "text-white", "text-white", "Checkout", "Third", "+81% completion"],
];
const steps = [
  [`01  Find`, `Clarity recordings & heatmaps per page`],
  [`02  Prioritise`, "Fix the biggest drop first: home → editor → checkout"],
  [`03  Design`, "Flows, UI and specs, all three stages, by me"],
  [`04  Feedback`, "Regular reviews with the team of 4"],
  [`05  Launch & measure`, "Track bounce, editing and completion"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">{`PROCESS & EVIDENCE`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[56px] top-[124px] w-[1400px]">
        Fewer than 5% of visitors finished checkout
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[24px] top-[210px] w-[1100px]">
        Microsoft Clarity recordings and heatmaps showed where people left. The problem was the whole journey, not one screen, so I redesigned all three stages, starting with the biggest drop.
      </p>
      {funnel.map(([y, w, bg, c1, c2, t, s, r]) => (
        <div key={t}>
          <div className={`absolute ${bg} h-[96px] left-[80px]`} style={{ top: y, width: w }} />
          <p className={`[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[108px] not-italic ${c1} text-[28px] whitespace-nowrap`} style={{ top: y + 18 }}>{t}</p>
          <p className={`[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[108px] not-italic ${c2} text-[20px] whitespace-nowrap`} style={{ top: y + 56 }}>{s}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[1020px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y + 30 }}>{r}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[80px] text-[#7d7d7d] text-[18px] top-[345px] whitespace-nowrap">Where users left, biggest loss first (Clarity)</p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1020px] text-[#7d7d7d] text-[18px] top-[345px] whitespace-nowrap">Result after redesign</p>
      <div className="[word-break:break-word] absolute bg-white content-stretch flex gap-[20px] items-start left-[80px] not-italic overflow-clip top-[800px]">
        {steps.map(([t, d]) => (
          <div key={t} className="bg-[#f4f4f4] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[20px] relative shrink-0 w-[280px]">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[#1c6eed] text-[22px] whitespace-pre">{t}</p>
            <p className="font-['Inter:Medium'] font-medium leading-[1.4] relative shrink-0 text-[#666] text-[18px] w-[240px]">{d}</p>
          </div>
        ))}
        <div className="bg-[#e8f0ff] content-stretch flex flex-col gap-[8px] items-start leading-[1.4] overflow-clip p-[20px] relative shrink-0 w-[280px]">
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1c6eed] text-[22px] whitespace-pre">{`06  Iterate`}</p>
          <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#666] text-[18px] w-[240px]">Added a post-checkout upsell after launch</p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">6</p>
    </div>
  );
}
