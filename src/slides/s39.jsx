// The UBIX API diagram (81:4270) is exported from Figma as one SVG: grid, connectors, logos and labels.
const imgDiagram = "/assets/s39-ubix-api-diagram.svg";
const imgLine18 = "/assets/fig/c9441a6b-4349-45a6-b898-6e5608b59d86.svg";

const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const rules = [
  [677, "w-[848px]", 780, "01", "Make complex workflows easier to navigate.", "Guide users through tasks step by step, helping them move forward without feeling overwhelmed by technical complexity."],
  [927, "", 780, "03", `Reveal complexity when it's needed.`, "Keep the initial experience focused and approachable, while making advanced options available when users need greater control."],
  [800, "w-[848px]", 775, "02", "Let companies shape their own dashboards.", "Give teams the flexibility to customize dashboard views around the information, metrics, and priorities most relevant to their needs."],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>STRATEGY</p>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[568px] whitespace-nowrap`}>FROM INSIGHT TO PRINCIPLE</p>
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[80px] top-[137px] w-[848px]">
        <div className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-full`}>
          <p className="leading-none mb-0">No playbook, so we</p>
          <p className="leading-none">wrote our own</p>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <p className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-full`}>
              This was a new kind of product. There was nothing similar on the market to benchmark against, so every open problem was worked out in sessions with the data science team. The research insights became our strategy.
            </p>
          </div>
          <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-full`}>
            How we worked: design proposed, data scientists challenged, and we kept improving it until the solution was both simple and technically correct.
          </p>
        </div>
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.2] left-[80px] not-italic text-[#2e2e2e] text-[40px] top-[609px] w-[818px]`}>Three rules behind every decision</p>
      {[776, 905].map((y) => (
        <div key={y} className="absolute h-0 left-[80px] w-[848px]" style={{ top: y }}>
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine18} />
          </div>
        </div>
      ))}
      {rules.map(([y, w, iw, n, t, d]) => (
        <div key={n} className={`absolute content-stretch flex gap-[32px] items-center left-[80px] ${w}`} style={{ top: y }}>
          <p className={`${TB} [word-break:break-word] font-['Inter:Medium'] font-medium leading-none not-italic relative shrink-0 text-[#1c6cee] text-[32px] whitespace-nowrap`}>{n}</p>
          <div className="content-stretch flex flex-col items-start relative shrink-0" style={{ width: iw }}>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
              <p className={`${TB} font-['Inter:Medium'] font-medium leading-none relative shrink-0 text-[#1c6cee] text-[24px] w-full`}>{t}</p>
              <p className={`${TB} font-['Inter:Regular'] font-normal leading-[1.5] relative shrink-0 text-[18px] text-[rgba(46,46,46,0.6)] w-full`}>{d}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bg-[#f0f0f0] h-[1080px] left-[1026px] top-0 w-[894px]" />
      <img alt="UBIX API architecture: data sources connect through the UBIX API to AI, machine learning, model training and apps" className="absolute block left-[996.1px] top-[25.4863px] w-[924px] h-[993px] max-w-none" src={imgDiagram} />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">39</p>
    </div>
  );
}
