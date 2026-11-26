import HomeIndicator from "./HomeIndicator.jsx";
import TabBar from "./TabBar.jsx";

const imgImageHomeV2FirstLoggedIn = "/assets/fig/92f5a7cb-42da-43a9-8486-c11894920b06.png";
const imgImageStampy = "/assets/fig/ba6f001c-cac3-4fe4-9869-826505a2ee90.png";
const imgImageAboutMe = "/assets/fig/0538ff32-9f44-4cc5-acac-f4166107ffe1.png";
const imgHome01 = "/assets/fig/6a52ce8f-7085-4de5-bb7f-1df78408cae5.svg";
const imgDiscoverCircle = "/assets/fig/3325db6d-84e1-461e-866b-b50b44481ea8.svg";
const imgPaintBoard = "/assets/fig/0448d798-d10d-4e03-a964-ad355c772654.svg";
const imgMaskGroup = "/assets/fig/ced4c079-81c5-45d5-9660-067ea1ad3bc7.svg";

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">19</p>
      <div className="absolute bg-[#ededed] h-[1080px] left-[980px] top-0 w-[940px]" />
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">ONBOARDING</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[44px] top-[124px] w-[840px]">A checklist on the home screen, not a tour to skip</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#212121] text-[24px] top-[273px] whitespace-nowrap">Decision</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[313px] w-[820px]">
        Instead of intro slides, new users land on the real home screen with a short “Complete your profile” list of three steps: create your account, add your people and sync your calendar, and add delivery addresses. Progress shows as “1/3”, and finishing earns 10 Credits.
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.4] left-[80px] not-italic text-[#212121] text-[24px] top-[453px] whitespace-nowrap">Why it mattered</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[493px] w-[820px]">
        Every step is something the app needs anyway: people, dates and addresses let Stampy design cards before each occasion. Progress is visible and the reward is clear.
      </p>
      <div className="[word-break:break-word] absolute bg-[#e8f0ff] content-stretch flex flex-col font-semibold gap-[4px] items-start leading-[1.4] left-[80px] overflow-clip px-[28px] py-[22px] top-[866px] whitespace-nowrap">
        <p className="font-['Manrope:SemiBold'] relative shrink-0 text-[#1c6eed] text-[18px] tracking-[0.72px]">RESULT</p>
        <p className="font-['Inter:Semi_Bold'] not-italic relative shrink-0 text-[#212121] text-[28px]">98% of new users finish onboarding</p>
      </div>
      <div className="absolute h-[732px] left-[1040px] top-[186px] w-[340px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageHomeV2FirstLoggedIn} />
      </div>
      <div className="absolute bg-gradient-to-t from-[#faf6f0] h-[111px] left-[1040px] to-[rgba(250,246,240,0)] top-[807px] w-[340px]" />
      <TabBar left={1057.44} top={826} icons={{ home: imgHome01, discover: imgDiscoverCircle, paint: imgPaintBoard, mask: imgMaskGroup, stampy: imgImageStampy }} />
      <HomeIndicator left={1040} top={888.769} />
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] left-[1040px] text-[#7d7d7d] text-[16px] top-[158px] w-[340px]">Home · “Complete your profile 1/3”</p>
      <div className="absolute h-[736px] left-[1440px] top-[186px] w-[340px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageAboutMe} />
      </div>
      <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] left-[1440px] text-[#7d7d7d] text-[16px] top-[158px] w-[340px]">About me · earn 10 Credits</p>
    </div>
  );
}
