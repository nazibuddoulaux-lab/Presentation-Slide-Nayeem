// The three website pages are exported from Figma at 3x (each is a full page design with thousands of layers),
// clipped to their frames exactly as on the slide.
const imgImage320 = "/assets/fig/aa3619fa-3cd4-4dfc-9bdc-684b79820f5a.png";
const imgWhyUbix = "/assets/s43-why-ubix.png";
const imgPartners = "/assets/s43-partners.png";
const imgPlatformOverview = "/assets/s43-platform-overview.png";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-[#272727] h-[1080px] left-0 top-0 w-[959px]" />
      <div className="absolute h-[973px] left-[57px] top-[55px] w-[902px]">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[100.03%] left-0 max-w-none top-[-0.01%] w-[203.1%]" src={imgImage320} />
          </div>
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(-89.99999999999994deg, rgb(39, 39, 39) 0%, rgba(39, 39, 39, 0) 26.94%)" }} />
        </div>
      </div>
      <div className="absolute bg-[#f0f0f0] h-[1080px] left-[961px] top-0 w-[959px]" />
      <img alt="UBIX website: Why UBIX page" className="absolute block left-[1608px] top-[20px] w-[293px] h-[1055px] max-w-none" src={imgWhyUbix} />
      <img alt="UBIX website: Partners page" className="absolute block left-[1295px] top-[20px] w-[292.398px] h-[898.514px] max-w-none" src={imgPartners} />
      <img alt="UBIX website: Platform overview page" className="absolute block left-[981px] top-[20px] w-[292px] h-[1060px] max-w-none" src={imgPlatformOverview} />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">43</p>
    </div>
  );
}
