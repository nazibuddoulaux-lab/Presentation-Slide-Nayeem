const oldSteps = ["Ready to mail?", "Recipients", "Gifts", "Envelope", "Review addresses", "Cart + special deal", "Shipping", "Payment", "Confirmation"];
const newSteps = ["Prepare to order", "Cart", "Address", "Shipping", "Payment", "Confirmation + upsell"];
const rows = [
  ["Decisions before paying", "Recipients, gifts, envelope, fonts", "Quantity + envelope on one screen"],
  ["Add-ons", "Inside checkout, before Pay", "After payment, as a thank-you gift"],
  ["Order total", "Shown late", "Order summary visible on every step"],
  ["Shipping", "Cost and date unclear until the end", "Dates per option + free-shipping progress"],
  ["Payment", "Type card every time", "Saved cards + express pay, billing = shipping"],
  ["After purchase", "Generic confirmation", "Order details, tracking, shareable digital links"],
];
const arrow = "[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.3] not-italic relative shrink-0 text-[#7d7d7d] text-[20px] whitespace-nowrap";

function Chain({ items, bg, color, top }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[10px] items-center left-[80px] overflow-clip" style={{ top }}>
      {items.map((t, i) => (
        <span key={t} className="contents">
          {i > 0 && <p className={arrow}>→</p>}
          <div className={`${bg} content-stretch flex items-start overflow-clip px-[18px] py-[12px] relative rounded-[999px] shrink-0`}>
            <p className={`[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.3] not-italic relative shrink-0 ${color} text-[20px] whitespace-nowrap`}>{t}</p>
          </div>
        </span>
      ))}
    </div>
  );
}

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">7</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.3] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">OLD VS NEW</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[56px] top-[124px] w-[1500px]">
        From 9 screens to 6, with nothing between the buyer and “Pay”
      </p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[80px] text-[#7d7d7d] text-[22px] top-[294px] whitespace-nowrap">OLD · up to 9 screens</p>
      <Chain items={oldSteps} bg="bg-[#ededed]" color="text-[#212121]" top={330} />
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[80px] text-[#7d7d7d] text-[22px] top-[434px] whitespace-nowrap">NEW · 6 screens</p>
      <Chain items={newSteps} bg="bg-[#1c6eed]" color="text-white" top={470} />
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[560px] text-[#7d7d7d] text-[22px] top-[580px] whitespace-nowrap">Old checkout</p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.3] left-[1200px] text-[#7d7d7d] text-[22px] top-[580px] whitespace-nowrap">New checkout</p>
      {rows.map(([a, b, c], i) => {
        const y = 628 + i * 62;
        return (
          <div key={a}>
            <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[1760px]" style={{ top: y }} />
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[80px] not-italic text-[#212121] text-[22px] whitespace-nowrap" style={{ top: y + 14 }}>{a}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.3] left-[560px] not-italic text-[#787878] text-[22px] whitespace-nowrap" style={{ top: y + 14 }}>{b}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.3] left-[1200px] not-italic text-[#1c6eed] text-[22px] whitespace-nowrap" style={{ top: y + 14 }}>{c}</p>
          </div>
        );
      })}
    </div>
  );
}
