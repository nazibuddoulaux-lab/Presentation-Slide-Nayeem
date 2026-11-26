// The icon grid (54:36596) is exported from Figma as one vector SVG: 195 hand-drawn icons in 3 states.
const imgSystemIcons = "/assets/s31-system-icons.svg";

const rules = [
  [420, "24px grid", "Same keyline shapes for circles, squares and wide icons"],
  [540, "One stroke weight", "Icons sit evenly next to text and in buttons"],
  [660, "4 groups", "System · General · Amenity · Extras"],
  [780, "Built as components", "Swappable in any button, input or list"],
];

export default function Slide() {
  return (
    <div className="bg-[#f4f4f4] relative size-full">
      <div className="absolute bg-white h-[1080px] left-[926px] top-0 w-[994px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">ICONOGRAPHY</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.12] mb-0">1000+ icons, every one</p>
        <p className="leading-[1.12]">drawn by me</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[260px] w-[820px]">
        A full icon family on one 24px grid with the same stroke, corners and visual weight, grouped into System, General, Amenity and Extras, so every product speaks the same visual language.
      </p>
      {rules.map(([y, t, d]) => (
        <div key={t}>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.35] left-[80px] not-italic text-[#666] text-[20px] w-[780px]" style={{ top: y + 38 }}>{d}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">31</p>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[1.35] left-[1030px] text-[#7d7d7d] text-[18px] top-[135px] whitespace-nowrap">System Icons</p>
      <img alt="System icons in active, default and disabled states" className="absolute block left-[1007px] top-[182px] w-[832px] h-[762px] max-w-none" src={imgSystemIcons} />
    </div>
  );
}
