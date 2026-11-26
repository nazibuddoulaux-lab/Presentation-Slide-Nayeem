const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const label = `${TB} [word-break:break-word] font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] relative shrink-0 text-[#7d7d7d] text-[18px] tracking-[1.8px] whitespace-nowrap`;
const value = `${TB} [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic text-[#212121] text-[24px] tracking-[0.24px] whitespace-nowrap`;
const labels = [
  [79, 573, true, "EMAIL"], [80, 682, false, "WEBSITE"], [508, 681, true, "BEHANCE"], [786, 681, false, "DRIBBBLE"],
  [786, 573, false, "INSTAGRAM"], [508, 573, true, "LINKEDIN"], [1129, 573, true, "BASED IN"],
];
// Pill buttons along the bottom (added in Figma): jump to a case study's cover, or back to the first slide.
const buttons = [
  [1023, "#4", "Case Study 1"],
  [1257, "#17", "Case Study 2"],
  [1494, "#26", "Case Study 3"],
  [1732, "#1", "Top"],
];
const links = [
  [78, 611, "mailto:nazibuddoula.me@gmail.com", "nazibuddoula.me@gmail.com"],
  [79, 719, "https://nazib.cc", "nazib.cc"],
  [508, 719, "https://www.behance.net/naazibuddouc88f", "/naazibuddouc88f"],
  [786, 719, "https://dribbble.com/nz_nayeem", "/nz_nayeem"],
  [786, 611, "https://www.instagram.com/nayeemnazibuddoula", "/nayeemnazibuddoula"],
  [508, 611, "https://www.linkedin.com/in/nazibnayeem/", "in/nazibnayeem/"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute content-stretch flex items-center left-[80px] top-[80px]">
        <p className={`${TB} [word-break:break-word] font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[2.4px] whitespace-nowrap`}>LET’S TALK</p>
      </div>
      {labels.map(([x, y, h14, t]) => (
        <div key={t} className={`absolute content-stretch flex items-center ${h14 ? "h-[14px]" : ""}`} style={{ left: x, top: y }}>
          <p className={label}>{t}</p>
        </div>
      ))}
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-none left-[77px] not-italic text-[#2e2e2e] text-[110px] top-[314px] w-[848px]`}>Thank you.</p>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[79px] not-italic text-[#777] text-[20px] top-[434px] tracking-[0.2px] w-[848px]`}>
        I’d love to help shape Skitto’s journeys, rewards and design system. Happy to walk through any of these projects.
      </p>
      {links.map(([x, y, href, t]) => (
        <a key={t} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`slide-link ${value}`} style={{ left: x, top: y }}>{t}</a>
      ))}
      <p className={`${TB} [word-break:break-word] absolute font-['Manrope:Medium'] font-medium leading-[94px] left-[79px] text-[#7d7d7d] text-[24px] top-[983px] whitespace-nowrap`}>{`Nayeem - Product & Brand Designer`}</p>
      <div className="absolute content-stretch flex items-center left-[1129px] top-[611px]">
        <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] whitespace-nowrap`}>{`Khilkhet, Dhaka `}</p>
      </div>
      {buttons.map(([x, href, t]) => (
        <a key={t} href={href} className="slide-button absolute border-2 border-[#b3b3b3] border-solid content-stretch flex items-center justify-center px-[30px] py-[20px] rounded-[100px] top-[961px]" style={{ left: x }}>
          <span className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] whitespace-nowrap`}>{t}</span>
        </a>
      ))}
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.45] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">46</p>
    </div>
  );
}
