const W = "bg-white border border-[#d9d9d9] border-solid";
const rows = [
  ["Body text", "dark/default on white", W, "text-[#2e2e2e]", "13.58 : 1", "text-[#1a8c4d]", "Pass"],
  ["Secondary text", "Dark/Muted on white", W, "text-[#767676]", "4.54 : 1", "text-[#1a8c4d]", "Pass"],
  ["Primary button", "white on cta/default", "bg-[#2e818e]", "text-white", "4.52 : 1", "text-[#1a8c4d]", "Pass"],
  ["Button hover", "white on cta/hover", "bg-[#0d6771]", "text-white", "6.57 : 1", "text-[#1a8c4d]", "Pass"],
  ["Error", "negative on white", W, "text-[#ea1b00]", "4.51 : 1", "text-[#1a8c4d]", "Pass"],
  ["Success", "positive on white", W, "text-[#1d8832]", "4.55 : 1", "text-[#1a8c4d]", "Pass"],
  ["Info", "info on white", W, "text-[#c37e0f]", "3.33 : 1", "text-[#bf7300]", "Large text / icons only"],
  ["Disabled button", "white on cta/disabled", "bg-[#adadad]", "text-white", "2.24 : 1", "text-[#7d7d7d]", "Not required (disabled)"],
];
const head = "[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[18px] top-[330px] whitespace-nowrap";
const strong = "[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] not-italic text-[22px] whitespace-nowrap";

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">ACCESSIBILITY</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">I re-checked every key colour pair against WCAG</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1600px]">
        Contrast ratio for text, measured on the real token colours. WCAG AA needs 4.5:1 for normal text and 3:1 for large text and icons. Disabled buttons don’t need to pass.
      </p>
      <p className={`${head} left-[80px]`}>Use</p>
      <p className={`${head} left-[420px]`}>Token pair</p>
      <p className={`${head} left-[860px]`}>Sample</p>
      <p className={`${head} left-[1180px]`}>Ratio</p>
      <p className={`${head} left-[1400px]`}>Normal text (AA)</p>
      {rows.map(([use, pair, box, color, ratio, rc, result], i) => {
        const y = 366 + i * 72;
        return (
          <div key={use}>
            <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[1760px]" style={{ top: y }} />
            <p className={`${strong} left-[80px] text-[#212121]`} style={{ top: y + 14 }}>{use}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[420px] not-italic text-[#666] text-[20px] whitespace-nowrap" style={{ top: y + 14 }}>{pair}</p>
            <div className={`absolute ${box} content-stretch flex items-start left-[860px] overflow-clip px-[14px] py-[6px]`} style={{ top: y + 10 }}>
              <p className={`[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.35] not-italic relative shrink-0 ${color} text-[20px] whitespace-nowrap`}>Aa Sample</p>
            </div>
            <p className={`${strong} left-[1180px] text-[#212121]`} style={{ top: y + 14 }}>{ratio}</p>
            <p className={`${strong} left-[1400px] ${rc}`} style={{ top: y + 14 }}>{result}</p>
          </div>
        );
      })}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#212121] text-[20px] top-[980px] w-[1700px]">
        What I’d change today: keep “info” for icons and large text only, or darken it until it passes 4.5:1 for body text.
      </p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">34</p>
    </div>
  );
}
