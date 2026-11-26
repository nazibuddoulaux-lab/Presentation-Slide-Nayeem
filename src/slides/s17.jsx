const rows = [
  [508, "Role", 634, "Senior Product Designer"],
  [600, "Platform", 855, "iOS app"],
  [692, "Design Team", 489, "Team of 4 · I designed it end to end"],
  [784, "Collaboration", 589, "CEO, Dev and Product team"],
];
const stats = [[1100, "98%", "finish onboarding"], [1360, "~53%", "complete the quiz"], [1620, "~92%", "of new users came via referrals"]];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">17</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">{`CASE STUDY 02 · ENGAGEMENT · ONBOARDING, REWARDS & REFERRAL`}</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[66px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.1] mb-0">Turning first-time visitors</p>
        <p className="leading-[1.1]">into people who come back</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[20px] top-[300px] w-[880px]">
        HeartStamp had to help new users reach their first card fast, learn enough about them for Stampy (the AI helper) to personalise, and give them reasons to return and invite others. I designed the onboarding checklist, a personalisation quiz, a rewards hub and the referral loop for the iOS app.
      </p>
      <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] top-[480px] w-[880px]" />
      {rows.map(([y, k, vx, v]) => (
        <div key={k}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[80px] not-italic text-[#a1a1a1] text-[28px] whitespace-nowrap" style={{ top: y }}>{k}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] not-italic text-[#212121] text-[28px] whitespace-nowrap" style={{ top: y, left: vx }}>{v}</p>
          <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[880px]" style={{ top: y + 64 }} />
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Bebas_Neue:Regular'] leading-[1.4] left-[1380px] not-italic text-[#1c6eed] text-[100px] top-[70px] whitespace-nowrap">CASE STUDY 2</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[1100px] not-italic text-[#212121] text-[32px] top-[758px] whitespace-nowrap">Impact</p>
      {stats.map(([x, n, l]) => (
        <div key={n}>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-none text-[#2e2e2e] text-[92px] top-[808px] whitespace-nowrap" style={{ left: x }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.4] text-[#7d7d7d] text-[22px] top-[928px] w-[230px]" style={{ left: x + 4 }}>{l}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.45] left-[80px] not-italic text-[#212121] text-[22px] top-[879.5px] w-[880px]">
        My role: I designed the flows and screens and finished the work. Before starting, I agreed the direction with the two other designers; one designer then prepared the files for developer handoff.
      </p>
    </div>
  );
}
