// Component sheets on the right are exported from Figma as vector SVGs (outlined text, exact geometry).
const imgDateInsight = "/assets/s32-date-insight.svg";
const imgSegmentView = "/assets/s32-segment-view.svg";
const imgWhitelabelLogo = "/assets/s32-whitelabel-logo.svg";

const rules = [
  [300, "01", "Workday status", "The office-attendance widget shows 1, 3 or 5 avatars depending on how much of the team is in the office (0%, under 25%, 25–49%, 50–100%), with colour used only for the most important status."],
  [474, "02", "White-label ready", "The logo slot has expanded and collapsed versions and can carry another brand, so the same components can serve more than one product identity."],
  [618, "03", "Developer handoff", "Spacing classes, type weights and breakpoints are written in the same names developers use in CSS."],
];
const caption = "[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[18px] whitespace-nowrap";
const fira = "[word-break:break-word] absolute font-['Fira_Code:Medium'] font-medium leading-[22px] text-[#fc2ef4] text-[14px] w-[159px]";

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <div className="absolute bg-white h-[1080px] left-[926px] top-0 w-[994px]" />
      <img alt="" className="absolute block left-[965px] top-[941px] w-[656px] h-[64px] max-w-none" src={imgWhitelabelLogo} />
      <p className={`${fira} left-[981px] top-[919px]`}>Expanded</p>
      <p className={`${fira} left-[1269px] top-[919px]`}>Collapsed</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">RULES INSIDE COMPONENTS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[48px] top-[124px] w-[808px]">Business rules live in the system, not in people’s heads</p>
      {rules.map(([y, n, t, d]) => (
        <div key={n}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[80px] not-italic text-[#1c6eed] text-[24px] whitespace-nowrap" style={{ top: y }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[140px] not-italic text-[#212121] text-[26px] whitespace-nowrap" style={{ top: y }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[140px] not-italic text-[#666] text-[20px] w-[760px]" style={{ top: y + 40 }}>{d}</p>
        </div>
      ))}
      <p className={`${caption} left-[979px] top-[875px]`}>White-label logo</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">32</p>
      <p className={`${caption} left-[981px] top-[85px]`}>Workday Status Release</p>
      <img alt="Date and insight card component states" className="absolute block left-[1423px] top-[143px] w-[459px] h-[694px] max-w-none" src={imgDateInsight} />
      <img alt="Segment view component states" className="absolute block left-[970px] top-[144px] w-[414px] h-[295px] max-w-none" src={imgSegmentView} />
    </div>
  );
}
