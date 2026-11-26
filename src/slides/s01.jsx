const imgEllipse1 = "/assets/fig/201c66ff-5002-4b1b-9d37-9ed2cced5c84.svg";
const imgEllipse2 = "/assets/fig/c4633ef3-fafd-4252-873f-b12f76fb7b2c.svg";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:Medium'] font-medium leading-[94px] left-[79px] text-[#7d7d7d] text-[24px] top-[983px] whitespace-nowrap">
        <a href="https://nazib.cc" target="_blank" rel="noreferrer">nazib.cc</a>
      </p>
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:Medium'] font-medium leading-[94px] left-[213px] text-[#7d7d7d] text-[24px] top-[983px] whitespace-nowrap">
        <a href="mailto:nazibuddoula.me@gmail.com">nazibuddoula.me@gmail.com</a>
      </p>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Home_Video:Regular'] leading-[0] left-[74px] not-italic text-[#2e2e2e] text-[134px] top-[488px] whitespace-nowrap">
        <p className="leading-[120px] mb-0">Nazibuddoula</p>
        <p className="leading-[120px]">Nayeem</p>
      </div>
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[94px] left-[78px] text-[#7d7d7d] text-[40px] top-[762px] whitespace-nowrap">{`Senior Product & Brand Designer`}</p>
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[94px] left-[78px] text-[#7d7d7d] text-[40px] top-[814px] whitespace-nowrap">
        Journeys people actually finish
      </p>
      <a className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute block font-['Manrope:SemiBold'] font-semibold leading-[0] left-[78px] text-[#7d7d7d] text-[40px] top-[331px] whitespace-nowrap" href="https://nazib.cc" target="_blank" rel="noreferrer">
        <p className="cursor-pointer leading-[94px]">nazib.cc</p>
      </a>
      <div className="absolute content-stretch flex gap-[19px] items-center left-[82px] top-[80px]">
        <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Manrope:Medium'] font-medium leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[2.4px] whitespace-pre">{`PORTFOLIO 2026  ·  FOR SKITTO, DIGITAL EXPERIENCE LEAD`}</p>
        <div className="relative shrink-0 size-[5px]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
        </div>
        <a href="#2" className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Manrope:Medium'] font-medium leading-[94px] relative shrink-0 text-[#7d7d7d] text-[24px] tracking-[2.4px] whitespace-nowrap">
          SELECTED WORK
        </a>
      </div>
      <p className="-translate-x-full [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Anton:Regular'] leading-[94px] left-[1911px] not-italic text-[#7d7d7d] text-[24px] text-right top-[10px] whitespace-nowrap">
        {/* single glyph: Figma's 2.4px tracking adds no trailing space, CSS letter-spacing would */}
        1
      </p>
      <div className="absolute left-[190px] size-[5px] top-[991px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
      </div>
    </div>
  );
}
