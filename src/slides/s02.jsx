const cards = [
  { x: 80, t: 108, to: 4, label: "CASE STUDY 1", title: `HeartStamp checkout & payment recovery`, sub: "End-to-end journey · failed payments · mobile", stats: [["+81%", "checkout completion"], ["−78%", "homepage bounce"], ["+92%", "users editing cards"]], slides: "Slides 4–16" },
  { x: 525, t: 553, to: 17, label: "CASE STUDY 2", title: `HeartStamp onboarding, rewards & referral`, sub: "Gamification · rewards · referrals · personal home", stats: [["98%", "finish onboarding"], ["~53%", "finish the quiz"], ["~92%", "new users via referrals"]], slides: "Slides 17–25" },
  { x: 970, t: 998, to: 26, label: "CASE STUDY 3", title: "Siemens design system", sub: "Design tokens · components · accessibility", stats: [["1,100+", "components"], ["1000+", "icons drawn by me"], ["3", "products, one system"]], slides: "Slides 26–35" },
  { x: 1415, t: 1443, to: 36, label: "CASE STUDY 4", title: "UBIX: an AI product with no playbook", sub: "New concept · research with experts · 3 user types", stats: [["11.5%", "faster insight generation"], ["200+", "screens designed by me"], ["14", "months on the project"]], slides: "Slides 36–44" },
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">
        SELECTED WORK
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] w-[1700px]">
        Four case studies, four things Skitto asks for
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1379px]">
        10+ years in product and brand design, 7 of them in SaaS, working remotely with teams around the world. I design journeys from first research to launch, and I keep improving them after.
      </p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">
        2
      </p>
      {cards.map((c) => (
        <a key={c.to} href={`#${c.to}`} className="slide-card absolute h-[660px] top-[340px] w-[425px]" style={{ left: c.x }} aria-label={`${c.label}: ${c.title}`}>
          <div className="absolute bg-[#f4f4f4] inset-0" />
          <p className="[word-break:break-word] absolute font-['Bebas_Neue:Regular'] leading-[1.35] left-[28px] not-italic text-[#1c6eed] text-[36px] top-[28px] whitespace-nowrap">{c.label}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[28px] not-italic text-[#212121] text-[24px] top-[80px] w-[369px]">{c.title}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[28px] not-italic text-[#7d7d7d] text-[16px] top-[160px] w-[369px]">{c.sub}</p>
          {c.stats.map(([n, l], i) => (
            <div key={n}>
              <p className="[word-break:break-word] absolute font-['Instrument_Serif:Italic'] italic leading-[1.35] left-[28px] text-[#2e2e2e] text-[56px] whitespace-nowrap" style={{ top: 240 + i * 112 }}>{n}</p>
              <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[28px] text-[#7d7d7d] text-[16px] w-[369px]" style={{ top: 318 + i * 112 }}>{l}</p>
            </div>
          ))}
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[28px] text-[#7d7d7d] text-[15px] top-[620px] whitespace-nowrap">{c.slides}</p>
        </a>
      ))}
    </div>
  );
}
