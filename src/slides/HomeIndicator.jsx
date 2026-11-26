// iOS 26 "Home Indicator" (a Code Connect component in Figma), with the instance's exact geometry.
export default function HomeIndicator({ left, top, width = 340, height = 29.641 }) {
  return (
    <div className="absolute" style={{ left, top, width, height }}>
      <div className="-translate-x-1/2 absolute bg-black rounded-[87.179px]" style={{ left: "50%", bottom: 6.62, width: 125.538, height: 4.359 }} />
    </div>
  );
}
