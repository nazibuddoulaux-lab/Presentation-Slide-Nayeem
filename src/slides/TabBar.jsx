// HeartStamp iOS floating tab bar, as drawn over the home screenshots in Figma.
export default function TabBar({ left, top, icons }) {
  const label = "[word-break:break-word] font-['DM_Sans:SemiBold'] font-semibold leading-[10.462px] relative shrink-0 text-[6.974px] text-[color:var(--text\\/secondary,#6e6d6a)] whitespace-nowrap";
  const opsz = { fontVariationSettings: '"opsz" 14' };
  return (
    <div className="absolute content-stretch flex flex-col h-[69.744px] items-start p-[6.974px] w-[305.128px]" style={{ left, top }}>
      {/* Figma's drop shadow sits on the whole bar group and the bar is frosted glass. A CSS filter on the group
          would stop the backdrop blur from seeing the screen behind it, so the shadow goes on the bar and the
          Stampy button separately. */}
      <div className="bg-[rgba(255,255,255,0.6)] content-stretch flex items-center justify-between p-[6.974px] relative rounded-[27.897px] shrink-0 w-full" style={{ boxShadow: "0px 3.487px 5.231px rgba(0,0,0,0.2)", backdropFilter: "blur(10.462px)", WebkitBackdropFilter: "blur(10.462px)" }}>
        <div className="bg-[var(--text\/primary,#242423)] content-stretch flex flex-col items-center justify-center p-[6.974px] relative rounded-[29.641px] shrink-0 size-[41.846px]">
          <div className="relative shrink-0 size-[20.923px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={icons.home} />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[1.744px] items-center justify-center p-[6.974px] relative rounded-[29.641px] shrink-0 size-[41.846px]">
          <div className="relative shrink-0 size-[17.436px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={icons.discover} />
          </div>
          <p className={label} style={opsz}>Discover</p>
        </div>
        {/* Figma lifts the Stampy button with a negative top padding (-20.923px), which CSS ignores; a negative margin does the same. */}
        <div className="content-stretch flex flex-col h-[34.872px] items-center pb-[6.974px] px-[6.974px] relative shrink-0 w-[55.795px]">
          <div className="bg-[var(--brand\/primary,#be1d2c)] border-[2.615px] border-solid border-white relative rounded-[48.821px] shrink-0 size-[55.795px]" style={{ marginTop: -20.923, filter: "drop-shadow(0px 3.487px 5.231px rgba(0,0,0,0.2))" }}>
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip p-[2.615px] relative rounded-[inherit] size-full">
              <div className="absolute flex h-[60.669px] items-center justify-center left-[-2.62px] top-[-5.63px] w-[56.193px]">
                <div className="flex-none rotate-[-0.34deg]">
                  <div className="bg-[#be1d2c] h-[60.337px] relative w-[55.834px]" />
                </div>
              </div>
              <div className="absolute left-[0.87px] size-[48.821px] top-[6.54px]">
                <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={icons.stampy} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[1.744px] items-center justify-center p-[6.974px] relative rounded-[29.641px] shrink-0 size-[41.846px]">
          <div className="relative shrink-0 size-[17.436px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={icons.paint} />
          </div>
          <p className={label} style={opsz}>Creation</p>
        </div>
        <div className="content-stretch flex flex-col gap-[1.744px] items-center justify-center p-[6.974px] relative rounded-[29.641px] shrink-0 size-[41.846px]">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="border-[1.308px] border-[var(--text\/secondary,#6e6d6a)] border-solid col-1 ml-0 mt-0 relative rounded-[87.179px] row-1 size-[17.436px]" />
            <div className="col-1 ml-0 mt-0 relative row-1 size-[17.436px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={icons.mask} />
            </div>
          </div>
          <p className={label} style={opsz}>Profile</p>
        </div>
      </div>
    </div>
  );
}

