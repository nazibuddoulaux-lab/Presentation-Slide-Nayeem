const steps = [
  ["01", "Find", "Session recordings, heatmaps, analytics and user feedback.", `Clarity showed <5% of HeartStamp visitors finished checkout.`],
  ["02", "Prioritise", "Fix the biggest problem first, agreed with product and engineering.", "Home → editor → checkout, in order of loss."],
  ["03", `Design & test`, "Journeys, prototypes and clear specs, reviewed with the team before build.", "Recovery states for every way a payment can fail."],
  ["04", "Build together", "Daily work with developers; a shared system keeps quality high.", "Tokens and components named the way devs use them."],
  ["05", `Launch & measure`, "Agree the numbers before launch and watch them after.", "+81% checkout completion, 98% onboarding."],
  ["06", "Iterate", "Small improvements after launch, based on what the numbers show.", "Post-checkout upsell added after launch."],
];
const X = [80, 376.67, 673.33, 970, 1266.67, 1563.33];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">
        HOW I WORK
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] w-[1700px]">
        Evidence first, ship small, keep improving
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1600px]">
        I work in short sprints. First we make sure we understand the problem, then we pick a solution, ship it and learn from it.
      </p>
      {steps.map(([n, t, d, e], i) => {
        const x = X[i];
        const tx = x + 24;
        return (
          <div key={n}>
            <div className="absolute bg-white h-[560px] top-[340px] w-[276.667px]" style={{ left: x }} />
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] not-italic text-[#1c6eed] text-[28px] top-[370px] whitespace-nowrap" style={{ left: tx }}>{n}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic text-[#212121] text-[26px] top-[420px] w-[228.667px]" style={{ left: tx }}>{t}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] not-italic text-[#666] text-[18px] top-[490px] w-[228.667px]" style={{ left: tx }}>{d}</p>
            <div className="absolute bg-[#d9d9d9] h-[1.5px] top-[700px] w-[228.667px]" style={{ left: tx }} />
            <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.4] text-[#7d7d7d] text-[15px] top-[720px] whitespace-nowrap" style={{ left: tx }}>Example</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] not-italic text-[#212121] text-[17px] top-[750px] w-[228.667px]" style={{ left: tx }}>{e}</p>
          </div>
        );
      })}
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">
        3
      </p>
    </div>
  );
}
