const imgRectangle15 = "/assets/fig/24695ebe-d077-4611-9eee-f31851cf3fe8.png";
const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
const stats = [["5", "Designers, split by area"], ["1", "Shared design system"]];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute h-[1080px] left-[807px] top-0 w-[1113px]">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-full left-[-0.01%] max-w-none top-0 w-[115.46%]" src={imgRectangle15} />
          </div>
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to left, rgba(255,255,255,0) 42.498%, rgba(255,255,255,0.85) 76.977%, #ffffff 93.531%)" }} />
        </div>
      </div>
      <p className={`${TB} [word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[94px] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap`}>{`PLATFORM & DESIGN SYSTEM`}</p>
      <div className="absolute content-stretch flex flex-col gap-[80px] items-start left-[80px] top-[137px] w-[848px]">
        <div className={`${TB} [word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[0] min-w-full not-italic relative shrink-0 text-[#2e2e2e] text-[70px] w-[min-content]`}>
          <p className="leading-none mb-0">Bringing complex</p>
          <p className="leading-none">AI into one coherent experience</p>
        </div>
        <div className="content-stretch flex gap-[40px] items-start relative shrink-0">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[34px] items-start relative shrink-0 w-[239px]">
            <div className="content-stretch flex gap-[8px] items-start leading-[96px] relative shrink-0 text-[#2e2e2e] text-[100px] whitespace-nowrap">
              <p className={`${TB} font-['Instrument_Serif:Italic'] italic relative shrink-0`}>200</p>
              <p className={`${TB} font-['Stack_Sans_Text:ExtraLight'] font-extralight relative shrink-0`}>+</p>
            </div>
            <p className={`${TB} font-['Manrope:SemiBold'] font-semibold leading-[1.2] min-w-full relative shrink-0 text-[#7d7d7d] text-[24px] w-[min-content]`}>Screens designed by me</p>
          </div>
          {stats.map(([n, l]) => (
            <div key={n} className="content-stretch flex flex-col gap-[34px] items-start relative shrink-0 w-[239px]">
              <div className="content-stretch flex items-start relative shrink-0">
                <p className={`${TB} [word-break:break-word] font-['Instrument_Serif:Italic'] italic leading-[96px] relative shrink-0 text-[#2e2e2e] text-[100px] whitespace-nowrap`}>{n}</p>
              </div>
              <p className={`${TB} [word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.2] min-w-full relative shrink-0 text-[#7d7d7d] text-[24px] w-[min-content]`}>{l}</p>
            </div>
          ))}
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <p className={`${TB} [word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#212121] text-[24px] tracking-[0.24px] w-full`}>
              UBIX brought generative AI, reinforcement learning, drag-and-drop model building and custom apps into one platform. I worked on both product design and visual direction, and built a design system so every part of the platform looks and works the same way.
            </p>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">40</p>
    </div>
  );
}
