import Shot from "./Shot.jsx";

const imgImageShotButtons = "/assets/fig/e7076da4-cf56-4147-af1a-ecf8d4e209e6.png";
const imgImageShotInputFields = "/assets/fig/dfa030fe-b4e0-416c-84d9-c82498e8d58e.png";
const imgImageShotSnackbar = "/assets/fig/5197d0c6-3b4e-4e21-9c1d-89e8e6cf3abc.png";
const imgImageShotSkeletonLoader = "/assets/fig/84483032-bdd9-4af9-a72f-e7a30cf1bc40.png";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">29</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.35] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">COMPONENTS</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.35] left-[80px] not-italic text-[#2e2e2e] text-[52px] top-[124px] whitespace-nowrap">30+ families, every state designed</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1600px]">
        Buttons, inputs, dialogs, sheets, snackbars, steppers, status, skeleton loaders and more. Each one ships with its states (default, hover, disabled, error, loading) and a short usage note, so teams don’t invent their own.
      </p>
      <Shot x={85.5} y={340} w={549} h={728} src={imgImageShotButtons} label="Buttons" lx={145} ly={310} />
      <Shot x={680} y={340} w={560} h={680} src={imgImageShotInputFields} label="Input fields" lx={831} ly={310} />
      <Shot x={1280} y={340} w={560} h={320} src={imgImageShotSnackbar} label="Snackbar" lx={1421} ly={310} />
      <Shot x={1280} y={710} w={560} h={320} src={imgImageShotSkeletonLoader} label="Skeleton loader" lx={1421} ly={680} />
    </div>
  );
}
