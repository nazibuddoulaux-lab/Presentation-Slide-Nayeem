const stats = [[80, "6", "designers led at once"], [380, "8", "developers led at Joseph"], [680, "6", "product teams across B2B and B2C"]];
// [company, team, what I did, linked case-study slide]
const rows = [
  ["Joseph", "6 designers · 8 developers · User Success team", "Led the design and development team and the user success team"],
  ["Vox 360", "3 designers", "Briefed projects, gave feedback, checked work before handover, worked with devs"],
  ["Ubix Labs", "5 designers · 3 reporting to me", "Designed and drove the work under the design manager; worked with the dev team", 36],
  ["HeartStamp", "Team of 4 · 1 designer working with me", "Owned funnel, editor and checkout; reviewed with product and engineering", 4],
  ["Lumentra Labs", "Principal Designer · 3 people in my team", "Set the design direction across products and brands"],
  ["Siemens", `External designer · 1.5-year contract `, "Contract designer inside the client team; helped build the system, drew the icons", 26],
];
const head = "[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.4] text-[#7d7d7d] text-[18px] top-[420px]";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.45] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">45</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">LEADING DESIGN DELIVERY</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] w-[1700px]">I’ve led designers and developers, not just designed</p>
      {stats.map(([x, n, l]) => (
        <div key={x}>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-[1.4] text-[#2e2e2e] text-[110px] top-[210px] whitespace-nowrap" style={{ left: x }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.4] text-[#7d7d7d] text-[20px] top-[340px] w-[260px]" style={{ left: x + 4 }}>{l}</p>
        </div>
      ))}
      <p className={`${head} left-[80px] whitespace-nowrap`}>Company</p>
      <p className={`${head} left-[380px] w-[560px]`}>Team</p>
      <p className={`${head} left-[980px] w-[860px]`}>What I did</p>
      {rows.map(([c, t, d, to], i) => {
        const y = 476 + i * 72;
        const Name = to ? "a" : "p";
        return (
          <div key={c}>
            <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[1760px]" style={{ top: y }} />
            <Name {...(to ? { href: `#${to}`, title: `Go to the ${c} case study` } : {})} className="slide-link [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#212121] text-[24px] whitespace-nowrap" style={{ top: y + 16 }}>{c}</Name>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[380px] not-italic text-[#212121] text-[21px] w-[560px]" style={{ top: y + 16 }}>{t}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[980px] not-italic text-[#666] text-[21px] w-[860px]" style={{ top: y + 16 }}>{d}</p>
          </div>
        );
      })}
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#1c6eed] text-[22px] top-[922px] whitespace-nowrap">How I run a team</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[330px] not-italic text-[#212121] text-[21px] top-[922px] w-[1510px] whitespace-pre-wrap">{`Clear briefs  ·  regular reviews and written feedback  ·  I check everything before handover  ·  close work with developers  ·  honest progress updates`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.45] left-[80px] not-italic text-[#1c6eed] text-[21px] top-[972px] w-[1760px]">
        I’ve been on both sides: a contract designer for Siemens and many freelance clients, and the lead who briefs, reviews and onboards other designers. I know what an outside designer needs to deliver on time.
      </p>
    </div>
  );
}
