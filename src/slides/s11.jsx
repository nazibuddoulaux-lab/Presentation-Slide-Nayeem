import Decision from "./Decision.jsx";

const imgImageCheckoutFreeEconomyShipping = "/assets/fig/8a637c36-eca5-4a23-b420-97af692a43c6.png";
const imgImageShippingTrackerStates = "/assets/fig/ec609513-f7bb-4ebe-8623-f9559ff5b0e1.png";

export default function Slide() {
  return (
    <Decision
      page="11"
      n="03"
      title="No surprise costs, and a reason to add one more card"
      dTop={288}
      decision="Every shipping option shows its arrival date and whether it is tracked. A free-shipping ladder (free Economy from $20, free Standard from $40) tells buyers exactly how close they are, with friendly progress messages."
      why="The last-minute shipping surprise disappeared, and the ladder encouraged bigger orders without stopping anyone from checking out."
      shots={[
        { x: 1041, y: 120, w: 787.5, h: 560, src: imgImageCheckoutFreeEconomyShipping, label: "New · Free shipping applied" },
        { x: 1040, y: 750, w: 820, h: 273.182, src: imgImageShippingTrackerStates, label: "New · Free-shipping progress states" },
      ]}
    />
  );
}
