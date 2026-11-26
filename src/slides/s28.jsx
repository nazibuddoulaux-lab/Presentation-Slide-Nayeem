import Shot from "./Shot.jsx";

const imgImageShotProposedGrid = "/assets/fig/e752fbb1-1bdd-4dbd-a86b-a5bb30cfae5f.png";
const imgImageShotXsPhone = "/assets/fig/4aad7b34-06cc-4c0e-af6f-98ffa93a8dcf.png";
const imgImageShotMdTablet = "/assets/fig/f0a2435f-ae05-4a9c-a0c2-38dc9ed8bcc9.png";
const imgImageShotXlDesktop = "/assets/fig/b1f1b0a3-0ccb-471b-9474-de136740b9b9.png";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">28</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">RESPONSIVE GRID</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">Five breakpoints, one set of rules</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[210px] w-[1500px]">
        XS phone portrait → SM phone landscape → MD tablet → LG tablet landscape → XL desktop. Each breakpoint defines columns, gutters and margins, and the spacing tokens scale with it, so one component works everywhere.
      </p>
      <Shot x={80} y={360} w={900} h={560} src={imgImageShotProposedGrid} label="Proposed grid" />
      <Shot x={1040} y={360} w={375} h={375} src={imgImageShotXsPhone} label="XS · phone" />
      <Shot x={1440} y={360} w={400} h={195} src={imgImageShotMdTablet} label="MD · tablet" />
      <Shot x={1040} y={800} w={800} h={208} src={imgImageShotXlDesktop} label="XL · desktop" />
    </div>
  );
}
