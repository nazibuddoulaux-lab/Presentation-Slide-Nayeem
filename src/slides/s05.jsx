const imgImageOldCheckout = "/assets/fig/027fea48-84b6-4996-b5f8-138e7e7e8c5b.png";
const imgImageOldCheckout1 = "/assets/fig/000fc5bf-aaba-4f08-92c9-3174169d5143.png";
const imgImageOldCheckout2 = "/assets/fig/67297b1a-ff7d-4b57-87d2-682f72851332.png";
const imgImageOldCheckout3 = "/assets/fig/6f4fef2d-095f-46ea-b05a-7602984fd632.png";

const points = [
  [330, "01", "Up to 9 screens between finishing a card and seeing a confirmation."],
  [426, "02", "Recipients, gifts and envelope options came before the price, so buyers spent effort before knowing the total."],
  [522, "03", "Add-ons (“Special deal”, “You might also like”) sat inside checkout, right before paying."],
  [618, "04", "Shipping cost and delivery date only became clear near the end."],
  [714, "05", "Card details were typed by hand; no saved cards or express payment."],
];
const shots = [
  [977, 201, imgImageOldCheckout, "Old · Ready to mail?"],
  [1437, 201, imgImageOldCheckout1, "Old · Recipients"],
  [977, 611, imgImageOldCheckout2, "Old · Customise envelope"],
  [1437, 611, imgImageOldCheckout3, "Old · Checkout with special deal"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-[#e5e5e5] h-[1079px] left-[913px] top-px w-[1007px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">5</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">THE PROBLEM</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[64px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.1] mb-0">A long, distracting</p>
        <p className="leading-[1.1]">road to “Pay”</p>
      </div>
      {points.map(([y, n, t]) => (
        <div key={n}>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#1c6eed] text-[24px] whitespace-nowrap" style={{ top: y }}>{n}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] left-[140px] not-italic text-[#212121] text-[24px] w-[700px]" style={{ top: y }}>{t}</p>
        </div>
      ))}
      {shots.map(([x, y, src, label]) => (
        <div key={label}>
          <div className="absolute h-[298.667px] w-[420px]" style={{ left: x, top: y }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] text-[#7d7d7d] text-[18px] whitespace-nowrap" style={{ left: x, top: y - 30 }}>{label}</p>
        </div>
      ))}
      <div className="[word-break:break-word] absolute bg-[#e8f0ff] content-stretch flex flex-col gap-[8px] items-start left-[80px] overflow-clip px-[24px] py-[20px] top-[810px]">
        <p className="font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1c6eed] text-[18px] tracking-[0.72px] whitespace-nowrap">HOW WE FOUND IT</p>
        <p className="font-['Inter:Medium'] font-medium leading-[1.45] not-italic relative shrink-0 text-[#212121] text-[22px] w-[732px]">
          We used Microsoft Clarity session recordings and heatmaps to see which page each user left from, and what they did just before leaving.
        </p>
      </div>
    </div>
  );
}
