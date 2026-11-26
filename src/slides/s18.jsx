const goals = [
  [80, "01", "Reach first value fast", "New users should know what to do first and make a card in minutes.", "Onboarding checklist on home", "98%", "text-[72px]", "finish onboarding"],
  [526, "02", "Learn about the user", "Stampy can only personalise if it knows tone, people and occasions.", "8-question personalisation quiz", "~53%", "text-[72px]", "complete the quiz"],
  [972, "03", "Give reasons to come back", "Occasions are months apart, so the app needs useful nudges in between.", "Rewards hub + occasion notifications", "Next", "text-[56px]", "how many come back after 7 and 30 days"],
  [1418, "04", "Let users bring users", "Happy senders invite the people they send cards to.", "Referral, paid on first order", "~92%", "text-[72px]", "of new users came via referrals"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">18</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">THE GOAL</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">Four jobs for one engagement system</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[80px] not-italic text-[#666] text-[22px] top-[206px] whitespace-nowrap">Each goal got its own piece of the system, and its own number to watch.</p>
      {goals.map(([x, n, t, d, built, num, size, res]) => (
        <div key={n} className="absolute bg-[#f4f4f4] content-stretch flex flex-col gap-[14px] h-[552px] items-start overflow-clip p-[28px] top-[300px] w-[422px]" style={{ left: x }}>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.45] not-italic relative shrink-0 text-[#1c6eed] text-[26px] whitespace-nowrap">{n}</p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#212121] text-[28px] w-[min-content]">{t}</p>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.45] min-w-full not-italic relative shrink-0 text-[#666] text-[19px] w-[min-content]">{d}</p>
          <div className="bg-[#d9d9d9] h-[1.5px] relative shrink-0 w-full" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.45] relative shrink-0 text-[#7d7d7d] text-[15px] whitespace-nowrap">WHAT I BUILT</p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#212121] text-[20px] w-[min-content]">{built}</p>
          <div className="bg-[#d9d9d9] h-[1.5px] relative shrink-0 w-full" />
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.45] relative shrink-0 text-[#7d7d7d] text-[15px] whitespace-nowrap">RESULT</p>
          <p className={`[word-break:break-word] font-['Instrument_Serif:Italic'] italic leading-[1.45] relative shrink-0 text-[#212121] ${size} whitespace-nowrap`}>{num}</p>
          <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.45] min-w-full relative shrink-0 text-[#7d7d7d] text-[18px] w-[min-content]">{res}</p>
        </div>
      ))}
    </div>
  );
}
