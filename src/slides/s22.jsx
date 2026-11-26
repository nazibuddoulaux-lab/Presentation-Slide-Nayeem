const imgImageRewardsDefault = "/assets/fig/a4fa819c-25bb-4fef-939e-4565e3989a4e.png";
const imgImageRewardsActivity2SetupYourHsExpanded = "/assets/fig/60259470-194e-4677-97ae-4dc2a3d09515.png";

const items = [
  [380, "01", "Take a short survey", "50 Heart Credits · about 2 minutes · ends in 5 days"],
  [510, "02", "Set up your HeartStamp", "6 small steps · progress shown as “3 of 6” · first card free"],
  [640, "03", "Refer a friend", "200 Heart Credits · paid when the friend places their first order · history shown"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">22</p>
      <div className="absolute bg-[#ededed] h-[1080px] left-[980px] top-0 w-[940px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">REWARDS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[44px] top-[124px] w-[840px]">“Get Free Stuff”: one place for every reward</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[260px] w-[820px]">
        Heart Credits and free cards sit at the top. Below are three activities, each with a clear reward and progress you can see:
      </p>
      {items.map(([y, n, t, d]) => (
        <div key={n}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[80px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[140px] not-italic text-[#212121] text-[26px] whitespace-nowrap" style={{ top: y }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[140px] not-italic text-[#666] text-[20px] w-[760px]" style={{ top: y + 40 }}>{d}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#212121] text-[20px] top-[800px] w-[820px]">
        Every reward is tied to something useful for the user or the business: feedback, a ready-to-use account, or a new paying customer.
      </p>
      <div className="absolute h-[685px] left-[1133px] top-[89px] w-[287px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageRewardsDefault} />
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] left-[1133px] text-[#7d7d7d] text-[16px] top-[61px] w-[287px]">Rewards · default</p>
      <div className="absolute h-[929px] left-[1480px] top-[89px] w-[287px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageRewardsActivity2SetupYourHsExpanded} />
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] left-[1480px] text-[#7d7d7d] text-[16px] top-[61px] w-[287px]">Set up your HeartStamp · expanded</p>
    </div>
  );
}
