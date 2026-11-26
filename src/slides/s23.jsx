const rules = [
  [80, 325, "Pay on real value", "Referral credits are earned only when the invited friend places their first order, not when they sign up. Fake accounts earn nothing."],
  [980, 325, "Reward real actions", "Setup credits come from adding contacts, addresses and a first card: things a fake account has no reason to do."],
  [80, 485, "Time-boxed offers", "The survey reward ends in 5 days, so it can’t be used again and again."],
  [980, 485, "Everything is visible", "Progress (“3 of 6”) and history (“Earned 1 time, last on 16 Sept”) make the rules clear and easy to trust."],
];

export default function Slide() {
  return (
    <div className="[word-break:break-word] bg-[#f4f4f4] relative size-full">
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">23</p>
      <p className="absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">FAIR RULES</p>
      <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">Generous on purpose, with abuse made pointless</p>
      <p className="absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1600px]">
        The CEO chose not to add caps or expiry dates, to keep rewards simple and growth-friendly. So the protection had to come from the design of each reward itself.
      </p>
      {rules.map(([x, y, t, d]) => (
        <div key={t}>
          <p className="absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic text-[#1c6eed] text-[28px] whitespace-nowrap" style={{ left: x, top: y }}>{t}</p>
          <p className="absolute font-['Inter:Medium'] font-medium leading-[1.5] not-italic text-[#666] text-[21px] w-[780px]" style={{ left: x, top: y + 46 }}>{d}</p>
        </div>
      ))}
      <div className="absolute bg-white content-stretch flex flex-col gap-[10px] items-start left-[80px] not-italic overflow-clip px-[28px] py-[24px] top-[854px] w-[1760px]">
        <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.4] relative shrink-0 text-[#212121] text-[24px] whitespace-nowrap">What I’d add at Skitto’s scale</p>
        <p className="font-['Inter:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#666] text-[20px] w-[1704px]">
          A monthly referral limit, one reward per phone number or device, and a short wait before credits can be spent. Simple rules that stop misuse without getting in the way of honest users.
        </p>
      </div>
    </div>
  );
}
