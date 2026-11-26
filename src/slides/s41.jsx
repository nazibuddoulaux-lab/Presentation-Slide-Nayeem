const imgImage12 = "/assets/fig/a2425217-b2ae-4ea8-8315-70bf9b420724.png";
const imgImage8 = "/assets/fig/b6e720a3-a1ce-44bd-8b3e-6451121d4bdc.png";
const imgImage3 = "/assets/fig/3d3166f9-77e7-4fc4-ab82-732555e88b4e.png";
const imgImage10 = "/assets/fig/b49ad4ab-6c4e-4648-80d1-02b3d1109d1d.png";
const imgImage9 = "/assets/fig/6f49e317-6ac3-4d45-a619-b280fd753bc3.png";
const imgImage4 = "/assets/fig/7ec032e2-b70d-4c74-8920-f690c7e01038.png";
const imgImage11 = "/assets/fig/5c839541-6485-4c69-ac61-9c07bb9aed11.png";
const imgAlgnite15 = "/assets/fig/1161e103-2ab1-4208-ba22-4e17bdf304bc.svg";

export default function Slide() {
  return (
    <div className="bg-[#d6dddf] relative size-full">
      <div className="absolute h-[418px] left-[1423px] top-0 w-[417px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
      </div>
      <div className="absolute h-[1049px] left-[80px] top-[31px] w-[418px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[142.61%] left-[-0.02%] max-w-none top-0 w-[100.05%]" src={imgImage8} />
        </div>
      </div>
      <div className="absolute h-[681px] left-[1423px] top-[449px] w-[417px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[31px] items-start left-[528px] top-[-341px] w-[417px]">
        <div className="aspect-[417/649] relative shrink-0 w-full">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[113.41%] left-[-0.01%] max-w-none top-0 w-[100.01%]" src={imgImage10} />
          </div>
        </div>
        <div className="aspect-[2410/4096] relative shrink-0 w-full">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
        </div>
      </div>
      <div className="absolute flex h-[136px] items-center justify-center left-[28px] top-[913px] w-[40.124px]">
        <div className="-rotate-90 flex-none">
          <div className="h-[40.124px] relative w-[136px]">
            <img alt="Algnite 1.5" className="absolute block inset-0 max-w-none size-full" src={imgAlgnite15} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[31px] items-start left-[975px] top-[-272px] w-[417px]">
        <div className="aspect-[2823/4096] relative shrink-0 w-full">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
        </div>
        <div className="aspect-[455/691] relative shrink-0 w-full">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[109.7%] left-[-0.01%] max-w-none top-0 w-[100.01%]" src={imgImage11} />
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Stack_Sans_Headline:Regular'] font-normal leading-[normal] left-[1860px] text-[#7d7d7d] text-[24px] top-[24px] whitespace-nowrap">41</p>
    </div>
  );
}
