import Shot from "./Shot.jsx";

const imgImageShotSheetsXsMdAndModalLgXl = "/assets/fig/e577f4d8-b1a1-4640-abb0-3056e63a733d.png";
const imgImageShotNavigationByBreakpoint = "/assets/fig/7ae958a8-2a11-4d6a-a572-405378903327.png";

const items = [
  [286, `Sheets & modals`, "Phone and tablet (XS–MD) get a bottom sheet in thumb reach; desktop (LG–XL) gets a centred modal. Same content, same component."],
  [436, "Navigation", "Desktop has an expanded or collapsed side bar with tooltips; phones get a compact bar with labels."],
  [586, "Calendar", "Desktop uses arrows to move between months or weeks; mobile adds swipe on the calendar itself."],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">RESPONSIVE COMPONENTS</p>
      <div className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">
        <p className="leading-[1.12] mb-0">One component, the right</p>
        <p className="leading-[1.12]">shape on every device</p>
      </div>
      {items.map(([y, t, d]) => (
        <div key={t}>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#1c6eed] text-[26px] whitespace-nowrap" style={{ top: y }}>{t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[20px] w-[720px]" style={{ top: y + 40 }}>{d}</p>
        </div>
      ))}
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#212121] text-[20px] top-[786px] w-[720px]">
        For Skitto, the same rule would let one component library serve the app, website, Cockpit and retailer app.
      </p>
      <Shot x={878} y={110} w={940} h={404} src={imgImageShotSheetsXsMdAndModalLgXl} label="Sheets (XS–MD) and modal (LG–XL)" lx={900} ly={80} />
      <Shot x={878} y={584} w={940} h={497} src={imgImageShotNavigationByBreakpoint} label="Navigation by breakpoint" lx={900} ly={554} />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">33</p>
    </div>
  );
}
