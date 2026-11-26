const shows = [
  ["01", "I owned the whole journey", "Homepage, editor, checkout and recovery, designed by me."],
  ["02", "Evidence before design", "Clarity recordings set the order: biggest leak first."],
  ["03", "Business rules in the flow", "Free-shipping ladder, upsell timing, payment limits."],
  ["04", "Failure is designed, not ignored", "Every failed payment has a clear way back."],
  ["05", "Mobile-first", "Web, mobile web and native iOS."],
];
const next = [`—  A/B test the free-shipping thresholds`, `—  Ship the iOS payment-recovery flow`, `—  Track recovery rate and duplicate-charge tickets`];

export default function Slide() {
  return (
    <div className="[word-break:break-word] bg-white relative size-full">
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">16</p>
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">OUTCOME</p>
      <p className="absolute font-['Stack_Sans_Text:ExtraLight'] font-extralight leading-[1.3] left-[80px] text-[#2e2e2e] text-[140px] top-[140px] whitespace-nowrap">+</p>
      <p className="absolute font-['Instrument_Serif:Italic'] italic leading-none left-[160px] text-[#2e2e2e] text-[200px] top-[110px] whitespace-nowrap">81%</p>
      <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[84px] text-[#7d7d7d] text-[26px] top-[340px] whitespace-nowrap">Checkout completion after launch</p>
      <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[80px] not-italic text-[#212121] text-[28px] top-[792px] whitespace-nowrap">What I’d do next</p>
      {next.map((t, i) => (
        <p key={t} className="absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#666] text-[24px] whitespace-pre" style={{ top: 852 + i * 50 }}>{t}</p>
      ))}
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1040px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">WHAT THIS CASE SHOWS</p>
      {shows.map(([n, t, d], i) => {
        const y = 150 + i * 120;
        return (
          <div key={n}>
            <p className="absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[1040px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y }}>{n}</p>
            <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[1100px] not-italic text-[#212121] text-[26px] whitespace-nowrap" style={{ top: y }}>{t}</p>
            <p className="absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[1100px] not-italic text-[#666] text-[22px] w-[720px]" style={{ top: y + 38 }}>{d}</p>
          </div>
        );
      })}
    </div>
  );
}
