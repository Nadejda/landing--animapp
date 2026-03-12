export const HeroSection = (): JSX.Element => {
  return (
    <div className="flex flex-col w-[calc(100%_-_920px)] items-start absolute top-[152px] left-[90px]">
      <div className="relative self-stretch mt-[-1.00px] font-header-1 font-[number:var(--header-1-font-weight)] text-white text-[length:var(--header-1-font-size)] tracking-[var(--header-1-letter-spacing)] leading-[var(--header-1-line-height)] [font-style:var(--header-1-font-style)]">
        Business banking with a human touch
      </div>

      <div className="relative self-stretch w-full h-0.5" />

      <p className="self-stretch font-normal text-white text-base leading-[22px] relative [font-family:'PP_Neue_Montreal-Medium',Helvetica] tracking-[0]">
        <span className="font-[number:var(--body-medium-font-weight)] font-body-medium [font-style:var(--body-medium-font-style)] tracking-[var(--body-medium-letter-spacing)] leading-[var(--body-medium-line-height)] text-[length:var(--body-medium-font-size)]">
          Early access closes in{" "}
        </span>

        <span className="font-body-bold font-[number:var(--body-bold-font-weight)] [font-style:var(--body-bold-font-style)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] text-[length:var(--body-bold-font-size)]">
          23:16:18
        </span>
      </p>
    </div>
  );
};
