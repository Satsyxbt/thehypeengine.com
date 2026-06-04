export function HeroTitle() {
  return (
    <>
      {/* Desktop title (>=1024) — centered, large */}
      <h1
        className="
        text-white
        z-10
        text-center
        font-['Host_Grotesk']
        text-[86.429px]
        font-semibold
        leading-[112%]
        tracking-[-1.729px]
        absolute
        bottom-[89px]
        w-[1109px]
        left-1/2
        translate-x-[-50%]
        hidden lg:inline-block
        z-10
        "
      >
        Compound your conviction Get HYPE multiplied
      </h1>
      {/* Desktop divider line (>=1024) */}
      <span className="absolute bottom-[228px]  lg:block hidden w-full h-[1px] left-1 z-9 text-end pr-6 uppercase leading-[12px] text-[12px] font-medium tracking-[0.36px] mb-3">
        +
      </span>
      <div className="absolute bottom-[228px]  lg:block hidden w-full bg-[#2A3531] h-[1px] left-1 z-9"></div>

      {/* Mobile/tablet title (<1024) — fluid, anchored to page padding so it never clips
          or collides with the divider/icons */}
      <h1
        className="
        text-white
        text-start
        font-['Host_Grotesk']
        text-[clamp(1.875rem,6vw,3rem)]
        font-semibold
        leading-[102%]
        tracking-[-0.981px]
        absolute
        bottom-[88px]
        left-[20px]
        max-w-[calc(100vw-40px)]
        inline-block
        lg:hidden
        z-10
        "
      >
        Compound your conviction Get HYPE multiplied
      </h1>
    </>
  );
}
