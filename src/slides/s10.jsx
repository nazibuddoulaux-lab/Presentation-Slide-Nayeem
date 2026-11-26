import Decision from "./Decision.jsx";

const imgImageCheckoutAddress = "/assets/fig/07da3f9a-c6b4-43cb-9e55-590044f9005c.png";
const imgImageCheckoutShipping = "/assets/fig/a429484c-dc1d-4f6c-806d-abba0c16226d.png";

export default function Slide() {
  return (
    <Decision
      page="10"
      n="02"
      title="Three clear steps, total always in view"
      dTop={288}
      decision="Address → Shipping → Payment, with a clear step bar. Addresses fill in as you type, and saved addresses are one tap away. The order summary stays on screen with “Change” links; on mobile it folds away."
      why="People always knew where they were and what they were paying. Cleaner addresses also mean fewer failed deliveries later."
      shots={[
        { x: 1155.31, y: 100, w: 548.82, h: 420, src: imgImageCheckoutAddress, label: "New · Address" },
        { x: 1155, y: 590, w: 590.625, h: 420, src: imgImageCheckoutShipping, label: "New · Shipping" },
      ]}
    />
  );
}
