const branchLocations = [
  { address: "23, Awolowo Road Ikoyi" },
  { address: "Kings Plaza, 80, Adeniran Ogunsanya Street, Surulere" },
  { address: "Pentagon Plaza, 23 Opebi Road, Ikeja" },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <div className="absolute left-[90px] bottom-0 w-[1100px] h-[236px]">
      <div className="flex flex-col w-[238px] items-start absolute top-8 left-[360px]">
        <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
              Contact us
            </div>
          </div>
        </div>

        <div className="relative self-stretch w-full h-2" />

        <div className="flex items-start gap-2 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]">
          <img
            className="relative w-6 h-6 aspect-[1]"
            alt="Phone"
            src="https://c.animaapp.com/9mYjmN6Z/img/phone.svg"
          />
          <div className="flex-1 grow flex flex-col items-start justify-center gap-0.5 relative">
            <div className="flex items-center gap-2.5 pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-white text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-medium-link-font-style)]">
                0700 5000 500
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]">
          <img
            className="relative w-6 h-6 aspect-[1]"
            alt="At"
            src="https://c.animaapp.com/9mYjmN6Z/img/at.svg"
          />
          <div className="flex-1 grow flex flex-col items-start justify-center gap-0.5 relative">
            <div className="flex items-center gap-2.5 pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-white text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-medium-link-font-style)]">
                hello@renmoney.com
              </div>
            </div>
          </div>
        </div>

        <div className="relative self-stretch w-full h-5" />
      </div>

      <div className="flex flex-col w-[296px] items-start absolute top-8 left-0.5">
        <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
              Visit a branch
            </div>
          </div>
        </div>

        <div className="relative self-stretch w-full h-2" />

        {branchLocations.map((location, index) => (
          <div
            key={index}
            className="flex items-start gap-2 px-0 py-2 relative self-stretch w-full flex-[0_0_auto]"
          >
            <img
              className="relative w-6 h-6 aspect-[1]"
              alt="Map pin"
              src="https://c.animaapp.com/9mYjmN6Z/img/mappin-2.svg"
            />
            <div className="flex-1 grow flex flex-col items-start justify-center gap-0.5 relative">
              <div className="flex items-center gap-2.5 pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
                <p className="relative flex-1 mt-[-1.00px] font-body-medium-link font-[number:var(--body-medium-link-font-weight)] text-white text-[length:var(--body-medium-link-font-size)] tracking-[var(--body-medium-link-letter-spacing)] leading-[var(--body-medium-link-line-height)] underline [font-style:var(--body-medium-link-font-style)]">
                  {location.address}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <img
        className="absolute top-8 right-0 w-[189px] h-[52px] aspect-[3.63]"
        alt="Logos"
        src="https://c.animaapp.com/9mYjmN6Z/img/logos.svg"
      />
    </div>
  );
};
