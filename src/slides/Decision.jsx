// Shared layout for the CS1 "Key decisions and why" slides (9–13), taken from the Figma frames.
export default function Decision({ page, n, title, dTop, decision, why, wTop, shots, children }) {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">{page}</p>
      <div className="absolute bg-[#ededed] h-[1080px] left-[980px] top-0 w-[940px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">KEY DECISIONS AND WHY</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#1c6eed] text-[32px] top-[150px] whitespace-nowrap">{n}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[150px] not-italic text-[#2e2e2e] text-[44px] top-[146px] w-[760px]">{title}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[150px] not-italic text-[#212121] text-[24px] whitespace-nowrap" style={{ top: dTop }}>Decision</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[150px] not-italic text-[#666] text-[24px] w-[760px]" style={{ top: dTop + 40 }}>{decision}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[150px] not-italic text-[#212121] text-[24px] whitespace-nowrap" style={{ top: wTop ?? dTop + 220 }}>Why it mattered</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[150px] not-italic text-[#666] text-[24px] w-[760px]" style={{ top: (wTop ?? dTop + 220) + 40 }}>{why}</p>
      {shots.map((s) => (
        <div key={s.label}>
          <div className="absolute" style={{ left: s.x, top: s.y, width: s.w, height: s.h }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={s.src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] text-[#7d7d7d] text-[18px] whitespace-nowrap" style={{ left: s.lx ?? s.x, top: s.ly ?? s.y - 40 }}>{s.label}</p>
        </div>
      ))}
      {children}
    </div>
  );
}
