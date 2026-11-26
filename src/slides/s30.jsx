import Shot from "./Shot.jsx";

const imgImageShotInputFieldWithLabel = "/assets/fig/b9889c52-6d0f-4a98-9295-822b79eb0b89.png";
const imgImageShotDropdownWithLabel = "/assets/fig/ef2d2931-f578-4f81-8616-841837c29a8f.png";
const imgImageShotInputFieldWithIcons = "/assets/fig/8223f570-740d-4a1b-89b9-86d515551278.png";

const states = ["Default", "Hover", "Active", "Filled", "Disabled"];
const rules = [
  ["Anatomy", "Label · hint text · entered text · icon · error text. Every part has a fixed place and size."],
  ["Errors in plain words", "The message sits right under the field in red, so people fix it without hunting."],
  ["Label optional", "Compact fields (search, filters) drop the label; forms always keep it for clarity and screen readers."],
];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <div className="absolute bg-white h-[270px] left-[980px] top-[342px] w-[860px]" />
      <div className="absolute bg-white h-[270px] left-[80px] top-[342px] w-[860px]" />
      <div className="absolute bg-white h-[270px] left-[80px] top-[714px] w-[860px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">FORM CONTROLS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">Inputs and dropdowns: one family, six states</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1700px]">
        Forms are where people book, search and pay, so every field behaves the same way. Input fields and dropdowns share the same states, anatomy and error pattern, with or without a label.
      </p>
      <Shot x={80} y={354} w={860} h={258} src={imgImageShotInputFieldWithLabel} label="Input field · with label" ly={300} />
      <div className="absolute h-[269px] left-[980px] top-[343px] w-[860px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[93.68%] left-0 max-w-none top-[6.32%] w-full" src={imgImageShotDropdownWithLabel} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[980px] text-[#7d7d7d] text-[18px] top-[300px] whitespace-nowrap">Dropdown · with label</p>
      <Shot x={80} y={730} w={860} h={254} src={imgImageShotInputFieldWithIcons} label="Input field · with icons" ly={671} />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[980px] overflow-clip top-[700px] w-[860px]">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0">
          {states.map((s) => (
            <div key={s} className="bg-white content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[999px] shrink-0">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.35] not-italic relative shrink-0 text-[#212121] text-[18px] whitespace-nowrap">{s}</p>
            </div>
          ))}
          <div className="bg-[#fce5e0] content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[999px] shrink-0">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.35] not-italic relative shrink-0 text-[#cc261a] text-[18px] whitespace-nowrap">Error</p>
          </div>
        </div>
        {rules.map(([t, d]) => (
          <div key={t} className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start not-italic overflow-clip relative shrink-0">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.35] relative shrink-0 text-[#1c6eed] text-[22px] whitespace-nowrap">{t}</p>
            <p className="font-['Inter:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#666] text-[19px] w-[860px]">{d}</p>
          </div>
        ))}
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">30</p>
    </div>
  );
}
