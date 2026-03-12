import { CallToActionSection } from "./sections/CallToActionSection";
import { EarlyAccessBenefitsSection } from "./sections/EarlyAccessBenefitsSection";
import { HeroSection } from "./sections/HeroSection";

export const Landing = (): JSX.Element => {
  return (
    <div
      className="relative w-[1280px] h-[1466px] bg-deepblue-100 overflow-hidden"
      data-model-id="417:8694"
    >
      <img
        className="absolute top-0 left-[calc(50.00%_-_640px)] w-[1280px] h-[1466px] aspect-[1]"
        alt="Dashboard pattern"
        src="https://c.animaapp.com/9mYjmN6Z/img/dashboardpattern.svg"
      />

      <img
        className="absolute top-[35px] left-[648px] w-[517px] h-[448px]"
        alt="Illustrations"
        src="https://c.animaapp.com/9mYjmN6Z/img/illustrations.png"
      />

      <div className="absolute top-[359px] left-0 w-[1280px] h-[1279px] bg-[linear-gradient(180deg,rgba(11,31,91,0)_0%,rgba(11,31,91,0.8)_26%,rgba(11,31,91,1)_100%)]" />

      <header className="flex w-[calc(100%_-_182px)] h-16 items-center justify-between px-0 py-3 absolute top-0 left-[92px] bg-transparent">
        <div className="relative w-32 h-8 flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="#3B5BDB"/>
            <path d="M8 16C8 11.582 11.582 8 16 8C20.418 8 24 11.582 24 16C24 20.418 20.418 24 16 24C11.582 24 8 20.418 8 16Z" fill="white" fillOpacity="0.15"/>
            <path d="M12 16H20M16 12V20" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="text-white font-bold text-lg tracking-wide">Lumio</span>
        </div>

        <div className="pt-[var(--collection-1-x)] pb-[var(--collection-1-x)] px-4 flex-[0_0_auto] inline-flex h-10 items-center justify-center gap-1 relative rounded-xl backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]">
          <div className="inline-flex items-center justify-center gap-2.5 pt-0 pb-0.5 px-0 relative flex-[0_0_auto]">
            <div className="text-white relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[length:var(--body-bold-font-size)] text-center tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
              Log in
            </div>
          </div>
        </div>
      </header>

      <HeroSection />

      <div className="flex flex-col w-60 items-start gap-2 absolute top-[272px] left-[90px] bg-[linear-gradient(180deg,rgba(11,31,91,0)_0%,rgba(11,31,91,0.8)_54%,rgba(11,31,91,1)_100%)]">
        <div className="flex h-[52px] items-center justify-center gap-1 px-5 py-2 relative self-stretch w-full bg-white rounded-[14px] backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]">
          <div className="inline-flex items-center justify-center gap-2.5 pt-0 pb-0.5 px-0 relative flex-[0_0_auto]">
            <p className="text-black relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[length:var(--body-bold-font-size)] text-center tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
              Join early &amp; get bonuses
            </p>
          </div>
        </div>
      </div>

      <EarlyAccessBenefitsSection />
      <CallToActionSection />
    </div>
  );
};
