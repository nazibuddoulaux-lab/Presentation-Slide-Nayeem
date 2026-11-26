const imgImagePhone01 = "/assets/fig/45a5b1dd-e486-4cdf-ac48-82afae905b1a.png";
const imgImagePhone02 = "/assets/fig/f9eca5af-6f59-48db-aba2-061ba187879a.png";
const imgImagePhone03 = "/assets/fig/55a1cc25-eace-45cc-bf94-e1235b33a4cb.png";
const imgImagePhone10 = "/assets/fig/c55027e5-f0d6-4a2b-9a9c-90eeb7bd0d46.png";
const imgImagePhone04 = "/assets/fig/46801b4d-2362-4bd3-9496-4ae4b28d47b0.png";
const imgImagePhone05 = "/assets/fig/d3685fa6-3a5b-478e-908b-5166242415d5.png";
const imgImagePhone06 = "/assets/fig/898f3632-47ef-4bef-9bda-a920f9c0b026.png";
const imgImagePhone09 = "/assets/fig/614dde70-5988-46a7-a6f4-7eddb2f49ce4.png";
const imgImagePhone07 = "/assets/fig/f971c13d-5882-4392-a456-09d7872fd632.png";
const imgImagePhone08 = "/assets/fig/e77bfe7d-a405-4296-8c80-4c3ae08cbdb7.png";
const imgEllipse = "/assets/fig/31ecee91-f444-4d29-b1f7-ee43b3aa779b.svg";
const imgEllipse1 = "/assets/fig/8bb0aa19-e827-45b4-882d-cf45cf4a400d.svg";

const phones = [
  [84, 133, imgImagePhone01, `01  Processing`, "text-[#212121]"],
  [292, 133, imgImagePhone02, `02  Declined sheet`, "text-[#212121]"],
  [500, 133, imgImagePhone03, `03  Card marked`, "text-[#212121]"],
  [708, 133, imgImagePhone10, `10  Retry succeeds`, "text-[#1a8c4d]"],
  [916, 133, imgImagePhone04, `04  New card errors`, "text-[#212121]"],
  [84, 593, imgImagePhone05, `05  Bank check failed`, "text-[#212121]"],
  [292, 593, imgImagePhone06, `06  Apple Pay failed`, "text-[#212121]"],
  [500, 593, imgImagePhone09, `09  Payments paused`, "text-[#212121]"],
  [708, 593, imgImagePhone07, `07  Bank not answering`, "text-[#212121]"],
  [916, 593, imgImagePhone08, `08  Paid, confirming`, "text-[#212121]"],
];
const flows = [
  [imgEllipse, "Card declined", "01 → 02 → 03 → 10"],
  [imgEllipse1, "Pay with a new card", "02 → 04 → 10"],
  [imgEllipse, "Bank check not finished", "01 → 05 → retry"],
  [imgEllipse, "Apple Pay failed", "01 → 06 → retry or saved card"],
  [imgEllipse, "Third decline", "03 → 09 → other methods"],
  [imgEllipse, "Bank not answering", "01 → 07 → 08 or 10"],
];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <div className="absolute bg-[#d9d9d9] h-[1080px] left-0 top-0 w-[1180px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1260px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">THE FULL RECOVERY FLOW · iOS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[1260px] not-italic text-[#2e2e2e] text-[44px] top-[120px] w-[569px]">10 screens, one rule: there is always a next step</p>
      {phones.map(([x, y, src, label, c]) => (
        <div key={label}>
          <div className="absolute h-[389.538px] w-[180px]" style={{ left: x, top: y }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className={`[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] ${c} text-[15px] w-[180px] whitespace-pre-wrap`} style={{ left: x, top: y - 36 }}>{label}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[1260px] not-italic text-[#212121] text-[26px] top-[273px] whitespace-nowrap">How the screens connect</p>
      {flows.map(([dot, t, p], i) => {
        const y = 333 + i * 92;
        return (
          <div key={t}>
            <div className="absolute left-[1260px] size-[12px]" style={{ top: y + 8 }}>
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={dot} />
            </div>
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[1288px] not-italic text-[#212121] text-[22px] whitespace-nowrap" style={{ top: y }}>{t}</p>
            <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[1288px] not-italic text-[#1c6eed] text-[20px] whitespace-nowrap" style={{ top: y + 34 }}>{p}</p>
          </div>
        );
      })}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[1260px] not-italic text-[#7d7d7d] text-[18px] top-[903px] w-[640px]">Full flow with connecting lines lives in the Figma file.</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">15</p>
    </div>
  );
}
