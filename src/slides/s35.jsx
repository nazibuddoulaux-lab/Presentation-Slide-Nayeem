const tiers = [
  [80, "bg-[#f4f4f4]", "text-[#212121]", "Primitive", "Raw values", "purple.600 · space.16 · font.size.16"],
  [440, "bg-[#e8f0ff]", "text-[#1c6eed]", "Semantic", "Meaning", "cta.default · text.error · surface.card"],
  [800, "bg-[#f4f4f4]", "text-[#212121]", "Component", "Usage", "button.primary.bg · input.error.border"],
];
const bangla = [
  ["font.body.en", "Inter 16 / 24", "font-['Inter:Medium'] font-medium", "Get 10 GB for 30 days"],
  ["font.body.bn", "Hind Siliguri 16 / 26", "font-['Hind_Siliguri:Medium']", "৩০ দিনের জন্য ১০ জিবি নিন"],
  ["line-height.bn", "+10–15% vs English", "font-['Hind_Siliguri:Medium']", "Room for যুক্তাক্ষর and vowel signs"],
  ["number.format", "Locale based", "font-['Hind_Siliguri:Medium']", "১০ জিবি · 10 GB"],
];
const runIt = [
  `—  One owner, clear contribution rules: propose → review → add → announce`,
  `—  Regular releases with a short note on what changed, for Product and IT`,
  `—  Agencies and contract designers build only from the shared library`,
  `—  Accessibility checks built in: contrast, touch size, Bangla readability`,
  `—  Track use: how many screens are built from the system`,
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">35</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">WHAT I’D BRING TO SKITTO</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.18] left-[80px] not-italic text-[#2e2e2e] text-[44px] top-[124px] w-[1600px]">
        One token system for app, web, Cockpit, retailer app and stores, in Bangla and English
      </p>
      {tiers.map(([x, bg, c, t, s, d]) => (
        <div key={t} className={`[word-break:break-word] absolute ${bg} content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[24px] top-[290px] w-[330px]`} style={{ left: x }}>
          <p className={`font-['Inter:Semi_Bold'] font-semibold leading-[1.35] not-italic relative shrink-0 ${c} text-[26px] whitespace-nowrap`}>{t}</p>
          <p className="font-['Manrope:SemiBold'] font-semibold leading-[1.35] relative shrink-0 text-[#7d7d7d] text-[18px] whitespace-nowrap">{s}</p>
          <p className="font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[#666] text-[18px] w-[282px]">{d}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[20px] top-[480px] w-[1040px]">
        Change a brand colour or add a theme once, at the right layer, and every channel updates.
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#212121] text-[28px] top-[570px] whitespace-nowrap">Bangla is a token, not an afterthought</p>
      {bangla.map(([tok, spec, font, sample], i) => {
        const y = 630 + i * 62;
        return (
          <div key={tok}>
            {i > 0 && <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[1040px]" style={{ top: y - 14 }} />}
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[80px] text-[#1c6eed] text-[20px] whitespace-nowrap" style={{ top: y }}>{tok}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[360px] not-italic text-[#666] text-[20px] whitespace-nowrap" style={{ top: y }}>{spec}</p>
            <p className={`[word-break:break-word] absolute ${font} leading-[1.35] left-[700px] not-italic text-[#212121] text-[20px] whitespace-nowrap`} style={{ top: y }}>{sample}</p>
          </div>
        );
      })}
      <div className="[word-break:break-word] absolute bg-[#f4f4f4] content-stretch flex flex-col gap-[14px] items-start left-[1200px] not-italic overflow-clip p-[28px] top-[290px] w-[640px]">
        <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.35] relative shrink-0 text-[#212121] text-[26px] whitespace-nowrap">How I’d run it</p>
        {runIt.map((t) => (
          <p key={t} className="font-['Inter:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#666] text-[20px] w-[584px] whitespace-pre-wrap">{t}</p>
        ))}
      </div>
      <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] top-[900px] w-[1760px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[80px] not-italic text-[#1c6eed] text-[22px] top-[930px] whitespace-nowrap">Not just Siemens:</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.45] left-[290px] not-italic text-[#212121] text-[22px] top-[930px] w-[1550px]">
        Recently I’ve also built and run design systems for Ubix Labs (enterprise AI, B2B) and HeartStamp (B2C, web and iOS), and I use Claude to speed up system work like tokens and component documentation.
      </p>
    </div>
  );
}
