import Decision from "./Decision.jsx";

const imgImageCheckoutDiigtalAndMailItForMe = "/assets/fig/5887f278-ad05-4be3-9f7e-c6b24a1432f8.png";

export default function Slide() {
  return (
    <Decision
      page="13"
      n="05"
      title="A confirmation that answers “what now?”"
      dTop={288}
      wTop={472}
      decision="Order number, payment method, tracking and delivery dates in one place. Digital cards get their own shareable link and QR code; mailed cards show each recipient and the mailing date."
      why="Buyers leave sure their order is on its way, which should mean fewer “where is my order?” messages."
      shots={[
        { x: 1192.27, y: 85, ly: 55, w: 515.461, h: 940, src: imgImageCheckoutDiigtalAndMailItForMe, label: `New · Confirmation with digital links & mail status` },
      ]}
    />
  );
}
