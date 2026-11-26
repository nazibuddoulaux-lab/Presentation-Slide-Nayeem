const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const chips = ["Secondary research", "With data scientists", "Every user level"];
const themes = [
  ["bg-[#f4f4f4]", "01", "Behavior", "Users needed a clearer path from raw data to meaningful insights, often across workflows requiring technical expertise."],
  ["bg-[#e7e7e7]", "02", "Thinking", "Business users, data scientists, and executives approached analytics differently, each with distinct goals and levels of technical knowledge."],
  ["bg-[#dadada]", "03", "Opinions", "The platform needed to feel easier to use without limiting the flexibility and analytical power that advanced users depended on."],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>RESEARCH</p>
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[74px] top-[137px] w-[854px]">
        <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-none not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-full`}>Learning from the people who knew the users best</p>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          <p className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-[min-content]`}>
            With no existing product to learn from, we worked with the data science team to study every user level: how they work, how they think about data, and what they told us they needed.
          </p>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
            {chips.map((c) => (
              <div key={c} className="bg-white border border-[#cdcdcd] border-solid content-stretch flex items-center justify-center px-[20px] py-[16px] relative rounded-[999px] shrink-0">
                <p className={`${TB} [word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[#4c4c4c] text-[20px] tracking-[0.2px] whitespace-nowrap`}>{c}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[1026px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>WHAT WE LEARNED</p>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.2] left-[1022px] not-italic text-[#2e2e2e] text-[40px] top-[129px] w-[818px]`}>Three research themes that informed the design</p>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[1026px] top-[238px] w-[814px]">
        {themes.map(([bg, n, t, d]) => (
          <div key={n} className={`${bg} content-stretch flex gap-[32px] items-center justify-end px-[40px] py-[32px] relative shrink-0 w-full`}>
            <p className={`${TB} [word-break:break-word] font-['Inter:Medium'] font-medium leading-none not-italic relative shrink-0 text-[#1c6cee] text-[32px] whitespace-nowrap`}>{n}</p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
                <p className={`${TB} font-['Inter:Medium'] font-medium leading-none relative shrink-0 text-[#1c6cee] text-[24px] w-full`}>{t}</p>
                <p className={`${TB} font-['Inter:Regular'] font-normal leading-[1.5] relative shrink-0 text-[18px] text-[rgba(46,46,46,0.6)] w-full`}>{d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">38</p>
    </div>
  );
}
