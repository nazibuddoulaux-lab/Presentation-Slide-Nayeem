import Rule from "./Rule.jsx";

const imgRectangle15 = "/assets/fig/63e14802-1a76-41cd-bfee-7cb4e5271d0d.png";
const imgLine18 = "/assets/fig/97f53400-a3b3-49f1-aa43-09ca32208c87.svg";
const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[80px] top-[80px] w-[848px]">
        <p className={`${TB} [word-break:break-word] font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[2.4px] w-full`}>KEY SOLUTIONS : WEBSITE</p>
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
          <div className="bg-[#dbe9ff] content-stretch flex items-center justify-center px-[20px] py-[16px] relative rounded-[999px] shrink-0">
            <p className={`${TB} [word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[#1c6cee] text-[20px] tracking-[0.2px] whitespace-nowrap`}>Designed end to end by me</p>
          </div>
          <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
            <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-none not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-full`}>Designing the website</p>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <p className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-full`}>
                  I led the website from start to finish: mapping the user journey, wireframes, final UI and responsive layouts. I also drew custom icons and illustrations for it, so the website and the product look like one brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[511px] w-[848px]`}>KEY DECISIONS</p>
      {[667, 796].map((y) => (
        <div key={y} className="absolute h-0 left-[80px] w-[848px]" style={{ top: y }}>
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine18} />
          </div>
        </div>
      ))}
      <Rule top={568} n="01" title="Structure before visuals" body="Mapped the user journey and established the page structure before moving into high-fidelity design." />
      <Rule top={818} n="03" w={false} title="One consistent look on every screen size" body="Responsive layouts with custom icons and illustrations, so the site looks right on every screen size." />
      <Rule top={691} n="02" iw={775} titleCls="whitespace-nowrap" bodyCls="min-w-full w-[min-content]" title="Make complex AI easier to understand" body="Clear structure and simple visuals to explain what UBIX can do." />
      <div className="absolute h-[1080px] left-[1026px] top-0 w-[894px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle15} />
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">42</p>
    </div>
  );
}
