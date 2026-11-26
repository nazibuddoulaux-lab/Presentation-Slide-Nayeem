import HomeIndicator from "./HomeIndicator.jsx";
import TabBar from "./TabBar.jsx";

const imgImageHomeV2NotSignedIn = "/assets/fig/5a32ede4-1cf3-427b-bf9e-5df4515cf3a5.png";
const imgImageStampy = "/assets/fig/9851d1bc-de0b-40ee-a1da-b97a2715c3fb.png";
const imgImageHomeV2FirstSignedIn = "/assets/fig/4abf3f29-8c79-42dd-90dc-e544ac8feed4.png";
const imgImageHomeV2ReturningUser = "/assets/fig/28334902-3643-4e0f-a221-da1ea1302fd6.png";
const imgImageHomeV2SeasonalChristmas = "/assets/fig/f3e907c5-3932-4c23-8df0-733ae3aae366.png";
const imgHome01 = "/assets/fig/6c7892f4-53c5-466f-a0b7-5b9980f3ace8.svg";
const imgDiscoverCircle = "/assets/fig/af67f0c4-05f4-4ee1-84fb-4034bd1b8c0a.svg";
const imgPaintBoard = "/assets/fig/d8c11dc6-39fd-4973-bb34-49e730ff0c7c.svg";
const imgMaskGroup = "/assets/fig/16ef99a2-d630-450a-9aa8-ef08a32fe693.svg";

const icons = { home: imgHome01, discover: imgDiscoverCircle, paint: imgPaintBoard, mask: imgMaskGroup, stampy: imgImageStampy };
const states = [
  { x: 80, y: 188, src: imgImageHomeV2NotSignedIn, tx: 80, t: `01  Not signed in`, dx: 80, dw: 431, d: "A free first digital card to sign in, plus “How HeartStamp works” and social proof for first-time visitors." },
  { x: 557, y: 188, src: imgImageHomeV2FirstSignedIn, tx: 556.67, t: `02  First signed in`, dx: 557, dw: 404, d: "The “Complete your profile · 1/3” checklist sits near the top, with 10 Credits as the reward." },
  { x: 1034, y: 187, src: imgImageHomeV2ReturningUser, tx: 1033.33, t: `03  Returning user`, dx: 1033, dw: 416, d: "“Coming up for you” leads with the next birthday to design for and a draft to finish." },
  { x: 1510, y: 188, src: imgImageHomeV2SeasonalChristmas, tx: 1510, t: `04  Seasonal (Christmas)`, dx: 1510, dw: 374, d: "Order-by deadline, a holiday list for sending to many people, and seasonal cards first." },
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">20</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[60px] tracking-[2.4px] whitespace-nowrap">PERSONALISED HOME</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#2e2e2e] text-[44px] top-[100px] w-[1760px]">One home, four states: it changes with where the user is</p>
      {states.map((s) => (
        <div key={s.t}>
          <div className="absolute h-[736px] w-[340px]" style={{ left: s.x, top: s.y }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={s.src} />
          </div>
          <div className="absolute bg-gradient-to-t from-[#faf6f0] h-[111px] to-[rgba(250,246,240,0)] top-[813px] w-[340px]" style={{ left: s.x }} />
          <TabBar left={s.x + 17.44} top={832} icons={icons} />
          <HomeIndicator left={s.x} top={894.769} />
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic text-[#1c6eed] text-[20px] top-[952px] w-[330px] whitespace-pre-wrap" style={{ left: s.tx }}>{s.t}</p>
          <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.4] not-italic text-[#666] text-[16px] top-[982px]" style={{ left: s.dx, width: s.dw }}>{s.d}</p>
        </div>
      ))}
    </div>
  );
}
