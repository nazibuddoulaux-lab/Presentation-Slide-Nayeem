import Decision from "./Decision.jsx";

const imgImageCheckoutPayment = "/assets/fig/be370de0-e498-4d7b-9795-8ceef37cc6d0.png";
const imgImageClipPostCheckout = "/assets/fig/5108099c-a2eb-4631-a02b-11db623abb1c.png";

export default function Slide() {
  return (
    <Decision
      page="12"
      n="04"
      title="Faster payment, add-ons only after “Pay”"
      dTop={288}
      decision="Saved cards, express checkout and “use shipping address as billing” by default. Add-ons were taken out of the payment path completely."
      why="Nothing competes for attention at the moment of payment, so more people reach “Place order”."
      shots={[
        { x: 1040, y: 99, w: 590.625, h: 420, src: imgImageCheckoutPayment, label: "New · Payment" },
        { x: 1040, y: 589, w: 820, h: 491, src: imgImageClipPostCheckout, label: `New · Post-checkout gift & upsell` },
      ]}
    >
      <div className="[word-break:break-word] absolute bg-[#e8f0ff] content-stretch flex flex-col gap-[8px] items-start leading-[1.4] left-[150px] overflow-clip px-[24px] py-[20px] top-[660px]">
        <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#1c6eed] text-[18px] whitespace-nowrap">POST-LAUNCH ITERATION</p>
        <p className="font-['Inter:Medium'] font-medium not-italic relative shrink-0 text-[#212121] text-[22px] w-[712px]">
          After launch I added a post-checkout upsell: two free digital cards as a thank-you, then a time-limited digital offer. It lifted user engagement further.
        </p>
      </div>
    </Decision>
  );
}
