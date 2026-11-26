const imgImageMobileAddressSummaryFolded = "/assets/fig/d9179141-814a-45a1-85b0-564b78cea7a7.png";
const imgImageMobileShipping = "/assets/fig/e54f2292-f7b9-4b0a-92e7-4820e55b5b83.png";
const imgImageMobilePaymentExpressPay = "/assets/fig/156d764b-f45f-4856-b73a-b905d5612b64.png";
const imgImageMobileConfirmation = "/assets/fig/5c32878b-1f4e-4d91-b50a-7b9d771e372f.png";
const imgImageMobilePrepareToOrder = "/assets/fig/97f74a92-180b-47f1-a2f6-9b1435671535.png";

const phones = [
  [80, imgImageMobilePrepareToOrder, `01  Prepare to order`],
  [420, imgImageMobileAddressSummaryFolded, `02  Address · summary folded`],
  [760, imgImageMobileShipping, `03  Shipping`],
  [1100, imgImageMobilePaymentExpressPay, `04  Payment · express pay`],
  [1440, imgImageMobileConfirmation, `05  Confirmation`],
];
const notes = [
  [80, "Summary folds away", "The order total folds away, so the form gets the full screen."],
  [640, "Always know the step", "A small Address → Shipping → Payment bar sits right under the summary."],
  [1200, "One-tap payment", "Saved cards and express pay remove typing on a small keyboard."],
];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">DESIGNED FOR MOBILE</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] w-[1500px]">
        Same 3 steps on a phone, with the total one tap away
      </p>
      {phones.map(([x, src, label]) => (
        <div key={label}>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] text-[#7d7d7d] text-[20px] top-[217px] whitespace-pre" style={{ left: x }}>{label}</p>
          <div className="absolute h-[650px] top-[259px] w-[300px]" style={{ left: x }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
        </div>
      ))}
      {notes.map(([x, t, d]) => (
        <div key={t}>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] not-italic text-[#1c6eed] text-[24px] top-[944px] whitespace-nowrap" style={{ left: x }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] not-italic text-[#666] text-[20px] top-[981px] w-[500px]" style={{ left: x }}>{d}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">8</p>
    </div>
  );
}
