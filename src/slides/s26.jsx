const rows = [
  [625, "Role", 640, `UI/UX & Visual Designer`],
  [717, "Timeline", 890, "2022"],
  [809, "Design Team", 575, "Team of 3 · I drew every icon"],
  [901, "Products", 453, "App · Console · Insight · 5 breakpoints"],
];
const stats = [[1100, "1,100+", "components"], [1360, "30+", "component families"], [1620, "1000+", "icons, hand-drawn by me"]];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">26</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">CASE STUDY 03 · DESIGN SYSTEM · SIEMENS</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[70px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.1] mb-0">One design system for</p>
        <p className="leading-[1.1]">three Siemens products</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[20px] top-[300px] w-[880px]">
        Siemens needed its app, admin console and insight dashboard to look and behave as one product. In a team of three designers, we built one shared system: semantic colour tokens, an 8pt spacing scale tied to CSS classes, a type scale, a responsive grid and 30+ component families. I drew the entire icon set by hand.
      </p>
      <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] top-[597px] w-[880px]" />
      {rows.map(([y, k, vx, v]) => (
        <div key={k}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[80px] not-italic text-[#a1a1a1] text-[28px] whitespace-nowrap" style={{ top: y }}>{k}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] not-italic text-[#212121] text-[28px] whitespace-nowrap" style={{ top: y, left: vx }}>{v}</p>
          <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[880px]" style={{ top: y + 64 }} />
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Bebas_Neue:Regular'] leading-[1.35] left-[1380px] not-italic text-[#1c6eed] text-[100px] top-[70px] whitespace-nowrap">CASE STUDY 3</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[1100px] not-italic text-[#212121] text-[32px] top-[753px] whitespace-nowrap">Scope</p>
      {stats.map(([x, n, l]) => (
        <div key={n}>
          <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-none text-[#2e2e2e] text-[88px] top-[803px] whitespace-nowrap" style={{ left: x }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[22px] top-[913px] w-[220px]" style={{ left: x + 4 }}>{l}</p>
        </div>
      ))}
    </div>
  );
}
