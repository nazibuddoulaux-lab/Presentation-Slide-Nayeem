const imgImagePhoneDeclinedRecoverySheet = "/assets/fig/7089da97-1d28-42e8-8d73-efebb7e918ef.png";
const imgImagePhoneDeclinedCardMarked = "/assets/fig/1704a938-5542-4846-8f5e-d4e67792bd2e.png";
const imgImagePhoneBankNotAnswering = "/assets/fig/776d1f81-405c-43d0-983e-324dee3db9fd.png";
const imgImagePhonePaidConfirmingOrder = "/assets/fig/144da87a-3e2f-4d87-8a9e-e9243fb87878.png";

const rules = ["Keep the cart", "Say why, in plain words", "Never charge twice", "Always offer a next step"];
const rows = [
  ["Card declined by the bank", "Retry, another saved card, or Apple Pay"],
  ["Card details wrong or expired", "Mistakes shown on the field before anything is sent"],
  ["Bank check (3-D Secure) not finished", "“Verify again” or another payment method"],
  ["Apple Pay failed or cancelled", "Try again or pay with a saved card"],
  ["No answer from the bank", "A waiting screen that says “don’t pay again”"],
  ["Charged, order not confirmed", "Order number, email update, auto-refund"],
  ["Third decline in a row", "Card payments paused, other methods offered"],
];
const phones = [
  [1050, imgImagePhoneDeclinedRecoverySheet, "Declined: recovery sheet"],
  [1265, imgImagePhoneDeclinedCardMarked, "Declined card marked"],
  [1480, imgImagePhoneBankNotAnswering, "Bank not answering"],
  [1695, imgImagePhonePaidConfirmingOrder, "Paid, confirming order"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">WHEN PAYMENT FAILS · iOS APP</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.12] left-[80px] not-italic text-[#2e2e2e] text-[44px] top-[124px] w-[920px]">Every failed payment has a way back</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[189px] w-[860px]">
        After launch I mapped every way a payment can fail and designed a recovery for each one in the iOS app: 10 screens in total.
      </p>
      <div className="absolute bg-[#e8f0ff] content-stretch flex items-start left-[80px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[275px]">
        <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[1.35] relative shrink-0 text-[#1c6eed] text-[18px] whitespace-nowrap">Post-launch iteration · designed, not yet live</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#212121] text-[24px] top-[360px] whitespace-nowrap">Four rules in every state</p>
      <div className="absolute content-stretch flex gap-[10px] items-start left-[80px] overflow-clip top-[400px]">
        {rules.map((r) => (
          <div key={r} className="bg-[#f4f4f4] content-stretch flex items-start overflow-clip px-[16px] py-[10px] relative rounded-[999px] shrink-0">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.35] not-italic relative shrink-0 text-[#212121] text-[18px] whitespace-nowrap">{r}</p>
          </div>
        ))}
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[80px] text-[#7d7d7d] text-[18px] top-[490px] w-[380px]">What went wrong</p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[480px] text-[#7d7d7d] text-[18px] top-[490px] w-[460px]">How the buyer recovers</p>
      {rows.map(([a, b], i) => {
        // Row 2's text wraps to a second line (as in Figma, where it ran into the next divider), so that row is
        // one line taller (20px × 1.35) and the rows below it move down with it.
        const y = 538 + i * 62 + (i > 1 ? 27 : 0);
        return (
          <div key={a}>
            <div className="absolute bg-[#d9d9d9] h-[1.5px] left-[80px] w-[860px]" style={{ top: y }} />
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[80px] not-italic text-[#212121] text-[20px] w-[380px]" style={{ top: y + 14 }}>{a}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[480px] not-italic text-[#666] text-[20px] w-[460px]" style={{ top: y + 14 }}>{b}</p>
          </div>
        );
      })}
      <div className="absolute bg-[#d9d9d9] h-[1080px] left-[1020px] top-0 w-[900px]" />
      {phones.map(([x, src, label]) => (
        <div key={label}>
          <div className="absolute h-[422px] top-[231px] w-[195px]" style={{ left: x }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[16px] top-[197px] w-[195px]" style={{ left: x }}>{label}</p>
        </div>
      ))}
      <div className="[word-break:break-word] absolute bg-white content-stretch flex flex-col gap-[10px] items-start leading-[1.35] left-[1050px] not-italic overflow-clip px-[28px] py-[24px] top-[703px] w-[840px]">
        <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#212121] text-[22px] whitespace-nowrap">How I’ll know it works</p>
        <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#666] text-[18px] w-[724px] whitespace-pre-wrap">{`—  Recovery rate: failed payments that still end in a paid order`}</p>
        <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#666] text-[18px] w-[724px] whitespace-pre-wrap">{`—  Duplicate-charge complaints and “was I charged?” tickets`}</p>
        <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#666] text-[18px] w-[724px] whitespace-pre-wrap">{`—  Drop-off on the recovery sheet itself`}</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">14</p>
    </div>
  );
}
