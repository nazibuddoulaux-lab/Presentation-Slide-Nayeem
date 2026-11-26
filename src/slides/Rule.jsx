// Numbered rule row used on the CS4 slides (blue number, blue title, grey body).
const TB = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";
export default function Rule({ top, n, title, body, w = true, iw = 780, titleCls = "w-full", bodyCls = "w-full" }) {
  return (
    <div className={`absolute content-stretch flex gap-[32px] items-center left-[80px] ${w ? "w-[848px]" : ""}`} style={{ top }}>
      <p className={`${TB} [word-break:break-word] font-['Inter:Medium'] font-medium leading-none not-italic relative shrink-0 text-[#1c6cee] text-[32px] whitespace-nowrap`}>{n}</p>
      <div className="content-stretch flex flex-col items-start relative shrink-0" style={{ width: iw }}>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
          <p className={`${TB} font-['Inter:Medium'] font-medium leading-none relative shrink-0 text-[#1c6cee] text-[24px] ${titleCls}`}>{title}</p>
          <p className={`${TB} font-['Inter:Regular'] font-normal leading-[1.5] relative shrink-0 text-[18px] text-[rgba(46,46,46,0.6)] ${bodyCls}`}>{body}</p>
        </div>
      </div>
    </div>
  );
}
