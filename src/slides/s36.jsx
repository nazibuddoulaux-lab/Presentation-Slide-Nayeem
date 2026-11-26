const imgEllipse2 = "/assets/fig/4be9c03b-c2bf-485e-b73a-def1ea4f55b7.svg";
const imgLine13 = "/assets/fig/7a48f0ad-38ca-4189-a01e-84178f8c18e0.svg";
const imgLine1 = "/assets/fig/f55a5f84-7ebf-431a-b295-a0037a30c53c.svg";
const imgChevronForward = "/assets/fig/401e716e-73f8-4a4d-9f1b-e22002dc38ed.svg";

const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word]";
const rows = [
  [573, "Role", 61, "Product Designer and Visual Lead", 478],
  [665, "Timeline", 120, "14 Months", 225],
  [757, "Design Team", 183, "5 Members", 160],
  [849, "Collaboration", 190, "CEO, CMO, Dev and Data Science team", 560],
];
const semi = `${TB} absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.1] not-italic text-[#2e2e2e] text-[26px] whitespace-nowrap`;
const blue = `${TB} absolute font-['Inter:Medium'] font-medium leading-[normal] not-italic text-[#1c6cee] text-[20px] whitespace-nowrap`;
const small = `${TB} absolute font-['Inter:Medium'] font-medium leading-[1.3] not-italic text-[#777] text-[16px] tracking-[0.16px] whitespace-nowrap`;

function Line({ x, y, w, src }) {
  return (
    <div className="absolute h-0" style={{ left: x, top: y, width: w }}>
      <div className="absolute inset-[-1px_0_0_0]">
        <img alt="" className="block max-w-none size-full" src={src} />
      </div>
    </div>
  );
}
function Chevron({ x, y }) {
  return (
    <div className="absolute size-[24px]" style={{ left: x, top: y }}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronForward} />
    </div>
  );
}
const at = (x, y) => ({ left: x, top: y });

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <div className="absolute content-stretch flex gap-[12px] items-center left-[80px] top-[80px]">
        <p className={`${TB} font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[4.8px] whitespace-nowrap`}>CASE STUDY 04 - PRODUCT DESIGN</p>
        <div className="relative shrink-0 size-[5px]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        </div>
        <p className={`${TB} font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[4.8px] whitespace-nowrap`}>ENTERPRISE AI ANALYTICS</p>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[40px] items-end left-[80px] not-italic top-[137px] w-[848px]">
        <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['Inter:Semi_Bold'] font-semibold leading-none relative shrink-0 text-[#2e2e2e] text-[70px] w-full">{`Designed a new AI platform & its design system from scratch`}</p>
        <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] font-['Inter:Medium'] font-medium leading-[1.4] relative shrink-0 text-[#777] text-[20px] tracking-[0.2px] w-full">
          UBIX wanted to put generative AI, reinforcement learning, drag-and-drop model building and custom apps into one platform that business users could actually use. There was no similar product to learn from. Over 14 months, I worked with the team to design the platform and a design system that worked for analysts, data scientists and executives alike.
        </p>
      </div>
      <p className={`${TB} absolute font-['Bebas_Neue:Regular'] leading-none left-[1434px] not-italic text-[#1c6cee] text-[100px] top-[80px] whitespace-nowrap`}>Case Study 4</p>
      {rows.map(([y, k, kw, v, vw]) => (
        <div key={k}>
          <p className={`${TB} absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[80px] not-italic text-[#a0a0a0] text-[28px] tracking-[0.28px]`} style={{ top: y, width: kw }}>{k}</p>
          <p className={`-translate-x-full ${TB} absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[928px] not-italic text-[#212121] text-[28px] text-right tracking-[0.28px]`} style={{ top: y, width: vw }}>{v}</p>
        </div>
      ))}
      <p className={`${TB} absolute font-['Manrope:Medium'] font-medium leading-[94px] left-[79px] text-[#7d7d7d] text-[24px] top-[983px] whitespace-nowrap`}>Enterprise AI Analytics Platform</p>
      {[629, 721, 813, 905, 537].map((y) => <Line key={y} x={80} y={y} w={848} src={imgLine13} />)}
      <p className={`${TB} absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[1024px] not-italic text-[#777] text-[20px] top-[648px] tracking-[0.2px] whitespace-nowrap`}>Insight generation</p>
      <p className={semi} style={at(1024, 613)}>11.5% faster</p>
      <p className={semi} style={at(1024, 768)}>18 Weeks</p>
      <p className={semi} style={at(1024, 858)}>2.4 Years</p>
      <p className={semi} style={at(1024, 947)}>6 Weeks</p>
      <p className={semi} style={at(1179, 768)}>4 Days</p>
      <p className={semi} style={at(1177, 858)}>15 Days</p>
      <p className={semi} style={at(1172, 947)}>2 Days</p>
      <p className={blue} style={at(1024, 574)}>Industrial Analytics</p>
      <p className={`${TB} absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[1024px] not-italic text-[#212121] text-[32px] top-[525px] whitespace-nowrap`}>Impact</p>
      <p className={blue} style={at(1024, 737)}>Life sciences</p>
      <p className={blue} style={at(1024, 827)}>Financial Service</p>
      <p className={blue} style={at(1024, 916)}>Aerospace</p>
      <p className={small} style={at(1297, 865)}>24 data models published</p>
      {[689, 807, 899].map((y) => <Line key={y} x={1026} y={y} w={502} src={imgLine1} />)}
      <p className={small} style={at(1290, 775)}>gene mutation</p>
      <p className={small} style={at(1280, 954)}>faster time to analytics</p>
      <p className={`${TB} absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[1023px] not-italic text-[#6f7dca] text-[16px] top-[988px] tracking-[0.16px] whitespace-nowrap`}>$500M+ reported annual savings</p>
      <Chevron x={1151} y={769} />
      <Chevron x={1148} y={859} />
      <Chevron x={1141} y={948} />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">36</p>
    </div>
  );
}
