const imgImageNotificationAll = "/assets/fig/f174e814-3555-4ce7-a48b-b4a33f79cf43.png";
const imgImageHomeV2ComingUpForYou = "/assets/fig/090e92fd-d3dc-4b5c-8fee-165f766df06f.png";
const imgImageProfileMenuSetting = "/assets/fig/6a1e5dca-a7c9-4047-818d-cdbefc500293.png";
const imgImageActivity3Refferal = "/assets/fig/8846999b-c0c2-4deb-8219-319df0550003.png";

const screens = [
  [80, imgImageNotificationAll, "Notifications"],
  [438, imgImageHomeV2ComingUpForYou, "Home · “Coming up for you”"],
  [796, imgImageProfileMenuSetting, "Profile · Referral"],
  [1154, imgImageActivity3Refferal, "Rewards · referral"],
];

export default function Slide() {
  return (
    <div className="bg-white relative size-full">
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] tracking-[2.4px] whitespace-nowrap">24</p>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[1.4] left-[80px] text-[#7d7d7d] text-[24px] top-[80px] tracking-[2.4px] whitespace-nowrap">COMING BACK</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[1.15] left-[80px] not-italic text-[#2e2e2e] text-[48px] top-[124px] w-[1700px]">Small, useful reasons to open the app between occasions</p>
      <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[1.5] left-[80px] not-italic text-[#666] text-[22px] top-[206px] w-[1600px]">
        Notifications point to something worth doing (a birthday in 5 days, credits earned, new designs). Home now opens with “Coming up for you”: the next birthday to design for and a draft to finish. “Refer a Friend” is one tap away in the profile menu and the rewards hub.
      </p>
      <div className="[word-break:break-word] absolute bg-[#e8f0ff] content-stretch flex flex-col font-semibold gap-[4px] items-start left-[1512px] overflow-clip px-[24px] py-[20px] top-[352px] w-[328px]">
        <p className="font-['Manrope:SemiBold'] leading-[1.4] relative shrink-0 text-[#1c6eed] text-[18px] tracking-[0.72px] whitespace-nowrap">RESULT</p>
        <p className="font-['Inter:Semi_Bold'] leading-[1.3] not-italic relative shrink-0 text-[#212121] text-[22px] w-[192px]">~92% of new users came through referrals</p>
      </div>
      {screens.map(([x, src, label]) => (
        <div key={label}>
          <div className="absolute h-[688px] top-[352px] w-[318px]" style={{ left: x }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={src} />
          </div>
          <p className="[word-break:break-word] absolute font-['Manrope:SemiBold'] font-semibold leading-[normal] text-[#7d7d7d] text-[16px] top-[324px] w-[318px]" style={{ left: x }}>{label}</p>
        </div>
      ))}
    </div>
  );
}
