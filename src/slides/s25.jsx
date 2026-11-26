const stats = [[150, "98%", "finish onboarding"], [380, "~53%", "complete the 8-question quiz"], [610, "~92%", "of new users came via referrals"]];
const next = [
  [150, "01", "How many users come back after 7 and 30 days, comparing those who finished onboarding with those who didn’t"],
  [260, "02", "How many earned credits are actually spent"],
  [370, "03", "Referral → first order conversion, and order value of referred users"],
  [480, "04", "Quiz completion by question, to shorten or reorder the slowest steps"],
];

export default function Slide() {
  return (
    <div className="[word-break:break-word] bg-[#f4f4f4] relative size-full">
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">25</p>
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">OUTCOME</p>
      {stats.map(([y, n, l]) => (
        <div key={n}>
          <p className="absolute font-['Instrument_Serif:Italic'] italic leading-none left-[80px] text-[#2e2e2e] text-[140px] whitespace-nowrap" style={{ top: y }}>{n}</p>
          <p className="absolute font-['Manrope:SemiBold'] font-semibold leading-[1.4] left-[84px] text-[#7d7d7d] text-[24px] whitespace-nowrap" style={{ top: y + 150 }}>{l}</p>
        </div>
      ))}
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1040px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">WHAT I’D MEASURE NEXT</p>
      {next.map(([y, n, t]) => (
        <div key={n}>
          <p className="absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[1040px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y }}>{n}</p>
          <p className="absolute font-['Inter:Medium'] font-medium leading-[1.45] left-[1100px] not-italic text-[#212121] text-[24px] w-[740px]" style={{ top: y }}>{t}</p>
        </div>
      ))}
      <div className="absolute bg-white content-stretch flex flex-col gap-[8px] items-start left-[1040px] not-italic overflow-clip px-[28px] py-[24px] top-[640px] w-[800px]">
        <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.4] relative shrink-0 text-[#212121] text-[24px] whitespace-nowrap">Why this matters for Skitto</p>
        <p className="font-['Inter:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#666] text-[20px] w-[744px]">
          The same pattern fits Skitto’s rewards, referrals and sustainability journeys: rewards tied to real value, visible progress, and simple rules people trust.
        </p>
      </div>
    </div>
  );
}
