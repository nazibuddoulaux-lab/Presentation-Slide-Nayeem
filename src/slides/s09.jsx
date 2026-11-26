const imgImageCheckoutPrepareToOrder = "/assets/fig/13d73dcc-2099-4fc1-8426-7b1727476293.png";
const imgImageCheckoutCart = "/assets/fig/508e6aa3-d997-4bf5-be98-57cd9b374139.png";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">9</p>
      <div className="absolute bg-[#ededed] h-[1080px] left-[980px] top-0 w-[940px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">KEY DECISIONS AND WHY</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#1c6eed] text-[32px] top-[150px] whitespace-nowrap">01</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[150px] not-italic text-[#2e2e2e] text-[44px] top-[146px] w-[760px]">One screen to prepare the order</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[150px] not-italic text-[#212121] text-[24px] top-[237px] whitespace-nowrap">Decision</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[150px] not-italic text-[#666] text-[24px] top-[277px] w-[760px]">
        Replaced the Recipients, Gifts and Envelope steps with a single “Prepare to order” screen: quantity with bulk savings, envelope colour and flap style. A simple cart follows, mixing printed and digital cards.
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[150px] not-italic text-[#212121] text-[24px] top-[457px] whitespace-nowrap">Why it mattered</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[150px] not-italic text-[#666] text-[24px] top-[497px] w-[760px]">
        Buyers made far fewer choices before seeing a price, and saw their savings and total early instead of at the end.
      </p>
      <div className="absolute h-[420px] left-[1154.69px] top-[100px] w-[590.625px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageCheckoutPrepareToOrder} />
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1155px] text-[#7d7d7d] text-[18px] top-[60px] whitespace-nowrap">New · Prepare to order</p>
      <div className="absolute h-[420px] left-[1154.69px] top-[590px] w-[590.625px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageCheckoutCart} />
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1154.69px] text-[#7d7d7d] text-[18px] top-[550px] whitespace-nowrap">New · Cart</p>
    </div>
  );
}
