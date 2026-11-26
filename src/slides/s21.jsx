const imgImageInstructionPage = "/assets/fig/c210eefd-f08b-4132-9c37-b563e1530585.png";
const imgImageStep1Selected = "/assets/fig/630a661a-6415-489c-8df7-68feda30253c.png";
const imgImageStep5Selected = "/assets/fig/5e543c9f-e703-4ba1-983e-b46f0bc8859b.png";
const imgImageStep8Selected = "/assets/fig/d0b4dfb7-47a8-4253-a342-a615c9a5784d.png";
const imgImageConfirmationPage = "/assets/fig/0cd071f2-8977-4b66-91b9-e4697239af00.png";

const screens = [
  [80, 688, imgImageInstructionPage, "Why it’s worth 2 minutes"],
  [440.5, 688, imgImageStep1Selected, "Pick what feels like you"],
  [801, 688, imgImageStep5Selected, "How you send cards"],
  [1161.5, 688, imgImageStep8Selected, "Last question"],
  [1522, 685, imgImageConfirmationPage, "Your reward"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">21</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">PERSONALISATION QUIZ</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">Eight taps so Stampy stops guessing</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1300px]">
        8 questions, about 2 minutes, mostly tapping pictures. The reward is clear from the start: a free digital 3D card, cards written in your tone from day one, and a “card personality” to keep. You can always skip.
      </p>
      <div className="absolute bg-[#e8f0ff] content-stretch flex items-start left-[1440px] overflow-clip px-[24px] py-[14px] top-[200px]">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] whitespace-nowrap">~53% complete all 8 questions</p>
      </div>
      {screens.map(([x, h, src, label]) => (
        <div key={label}>
          <div className="absolute top-[352px] w-[318px]" style={{ left: x, height: h }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] text-[#7d7d7d] text-[16px] top-[324px] w-[318px]" style={{ left: x }}>{label}</p>
        </div>
      ))}
    </div>
  );
}
