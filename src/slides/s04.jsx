const rows = [
  [568, "Role", 634, "Senior Product Designer"],
  [660, "Timeline", 711, "Jul 2026 – Present"],
  [752, "Design Team", 489, "Team of 4 · I designed it end to end"],
  [844, "Collaboration", 589, "CEO, Dev and Product team"],
];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">4</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">{`CASE STUDY 01 · CHECKOUT & PAYMENTS · B2C E-COMMERCE`}</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[70px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.1] mb-0">Rebuilt checkout so more</p>
        <p className="leading-[1.1]">people finish their order</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#787878] text-[20px] top-[300px] w-[880px]">
        HeartStamp lets people create personalised printed and digital cards. The old checkout asked buyers to make many decisions and showed add-ons before they could pay, so people dropped off right before paying. I redesigned the path from the editor to the confirmation page, on desktop and mobile.
      </p>
      <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] top-[540px] w-[880px]" />
      {rows.map(([y, k, vx, v]) => (
        <div key={k}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#a1a1a1] text-[28px] whitespace-nowrap" style={{ top: y }}>{k}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] not-italic text-[#212121] text-[28px] whitespace-nowrap" style={{ top: y, left: vx }}>{v}</p>
          <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[880px]" style={{ top: y + 64 }} />
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Bebas_Neue:Regular'] leading-[1.3] left-[1380px] not-italic text-[#1c6eed] text-[100px] top-[70px] whitespace-nowrap">CASE STUDY 1</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[1100px] not-italic text-[#212121] text-[32px] top-[616px] whitespace-nowrap">Impact</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Text:ExtraLight'] font-extralight leading-[1.3] left-[1100px] text-[#2e2e2e] text-[140px] top-[690px] whitespace-nowrap">+</p>
      <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-none left-[1180px] text-[#2e2e2e] text-[180px] top-[670px] whitespace-nowrap">81%</p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1104px] text-[#7d7d7d] text-[24px] top-[880px] whitespace-nowrap">Checkout completion after launch</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.45] left-[80px] not-italic text-[#212121] text-[22px] top-[940px] w-[880px]">
        My role: sole designer on the whole purchase journey (homepage funnel, editor and checkout), taking regular feedback from the team.
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1104px] text-[#7d7d7d] text-[20px] top-[940px] whitespace-nowrap">Also from the same redesign</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[1104px] not-italic text-[#212121] text-[22px] top-[975px] whitespace-pre">{`−78% homepage bounce   ·   +92% users editing their card`}</p>
    </div>
  );
}
