const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const MIN = "min-w-full relative shrink-0 w-[min-content]";
const NOWRAP = "relative shrink-0 whitespace-nowrap";
const FULL = "relative shrink-0 w-full";
const users = [
  { t: "Business user", s: "Analysts and operations managers", rowFull: false, valCls: "content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#2e2e2e] w-[393px]",
    vals: [["Answers from data, without writing code.", FULL], ["Technical jargon and screens built for experts.", FULL], ["Guided flows and plain-language results.", FULL]] },
  { t: "Data scientist", s: "Builds and tunes the models", rowFull: true, valCls: "content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative text-[#2e2e2e]",
    vals: [["Full control to build, test and publish models fast.", MIN], ["Simplified screens that hide the controls they rely on.", NOWRAP], ["Advanced tools that stay one click away.", MIN]] },
  { t: "Executive", s: "CEO, CMO and decision-makers", rowFull: true, valCls: "content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative text-[#2e2e2e]",
    vals: [["The key insight and its business impact, in seconds.", NOWRAP], ["Dense dashboards made for analysts.", MIN], ["Summary views and shareable reports.", MIN]] },
];
const chips = ["No code", "No manual", "No training"];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>THE PROBLEM</p>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[1026px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>WHO WE DESIGNED FOR</p>
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[74px] top-[137px] w-[854px]">
        <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-none not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-full`}>Redefining the Enterprise AI Experience</p>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          <p className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] min-w-full not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-[min-content]`}>
            How do you make enterprise AI feel easy? AI tools are powerful but hard to use, so most business users stay away. UBIX put generative AI, reinforcement learning, drag-and-drop model building and custom apps into one platform. With so much in one place, users could easily feel lost. The challenge: one experience that works for everyone, from non-technical users to data scientists and executives.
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
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-none left-[1022px] not-italic text-[#2e2e2e] text-[40px] top-[129px] w-[818px]`}>One platform, three very different users</p>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[1026px] top-[198px] w-[814px]">
        {users.map((u) => (
          <div key={u.t} className="bg-[#f4f4f4] content-stretch flex flex-col items-start px-[40px] py-[32px] relative shrink-0 w-full">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-none not-italic relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[296px]">
                <p className={`${TB} font-['Inter:Medium'] font-medium relative shrink-0 text-[#1c6cee] text-[24px] w-full`}>{u.t}</p>
                <p className={`${TB} font-['Inter:Regular'] font-normal relative shrink-0 text-[18px] text-[rgba(46,46,46,0.6)] w-full`}>{u.s}</p>
              </div>
              <div className={`content-stretch flex font-['Inter:Regular'] font-normal gap-[24px] items-center relative shrink-0 text-[18px] ${u.rowFull ? "w-full" : ""}`}>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[rgba(46,46,46,0.6)] w-[94px]">
                  <p className={`${TB} relative shrink-0 w-full`}>Wants</p>
                  <p className={`${TB} relative shrink-0 w-full`}>Blocked by</p>
                  <p className={`${TB} relative shrink-0 w-full`}>Needs</p>
                </div>
                <div className={u.valCls}>
                  {u.vals.map(([v, c]) => <p key={v} className={`${TB} ${c}`}>{v}</p>)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[1026px] not-italic text-[#212121] text-[24px] top-[949px] tracking-[0.24px] w-[814px]`}>
        <span className="leading-[1.4]">{`The `}</span>
        <span className="leading-[1.4]">Headache</span>
        <span className="leading-[1.4]">{`: `}</span>
        <span className="font-['Inter:Regular'] font-normal leading-[1.4]">Simplify too much and data scientists leave. Show everything and business users never start.</span>
      </p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">37</p>
    </div>
  );
}
