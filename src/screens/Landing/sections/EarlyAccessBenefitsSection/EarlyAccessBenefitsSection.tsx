export const EarlyAccessBenefitsSection = (): JSX.Element => {
  const benefitsRowOne = [
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/money.svg",
      alt: "Money",
      title: "90–day interest–free period",
      description:
        "Zero interest on your first loan for three months. No one in Nigeria offers this",
    },
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/trendup.svg",
      alt: "Trend up",
      title: "Business loans — no ceiling",
      description:
        "Borrow what your business actually needs. No arbitrary caps. Credit decisions based on your business, not a formula",
    },
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/receipt.svg",
      alt: "Receipt",
      title: "Free POS terminal",
      description: "A full POS terminal — yours to keep.  No rental fees",
    },
  ];

  const benefitsRowTwo = [
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/vault.svg",
      alt: "Vault",
      title: "Rate from 2% per month",
      description: "Your founding rate stays fixed even as market rates move",
    },
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/arrowsleftright.svg",
      alt: "Arrows left right",
      title: "0% transfer fee — 50 monthly",
      description:
        "Business transfers with no transaction fee. No expiry, no conditions",
    },
    {
      icon: "https://c.animaapp.com/9mYjmN6Z/img/suitcase.svg",
      alt: "Suitcase",
      title: "Free business tools suite",
      description:
        "Invoicing, payroll management, expense tracking, payment links — included in your account",
    },
  ];

  return (
    <div className="flex flex-col w-[1100px] items-start gap-1 absolute top-[424px] left-[calc(50.00%_-_550px)]">
      <div className="flex flex-col items-start p-5 relative self-stretch w-full flex-[0_0_auto] bg-deepblue-140 rounded-3xl">
        <div className="flex items-start justify-around gap-[146px] px-0.5 py-0 relative self-stretch w-full flex-[0_0_auto]">
          <div className="relative flex-1 mt-[-1.00px] font-header-2 font-[number:var(--header-2-font-weight)] text-white text-[length:var(--header-2-font-size)] tracking-[var(--header-2-letter-spacing)] leading-[var(--header-2-line-height)] [font-style:var(--header-2-font-style)]">
            Early access benefits only
          </div>
        </div>

        <div className="relative self-stretch w-full h-4" />

        <div className="flex w-[1060px] items-start gap-2 relative flex-[0_0_auto]">
          {benefitsRowOne.map((benefit) => (
            <div
              key={benefit.alt}
              className="h-[200px] flex-1 grow flex flex-col items-start justify-between p-4 relative bg-deepcloudyblue-100 rounded-[20px] overflow-hidden"
            >
              <div className="flex w-12 h-12 items-center justify-center gap-2.5 p-2.5 relative bg-deepblue-140 rounded-xl aspect-[1]">
                <img
                  className="relative w-6 h-6 aspect-[1]"
                  alt={benefit.alt}
                  src={benefit.icon}
                />
              </div>

              <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
                    {benefit.title}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="flex-1 mt-[-1.00px] font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] leading-[var(--caption-m-medium-line-height)] relative font-caption-m-medium tracking-[var(--caption-m-medium-letter-spacing)] [font-style:var(--caption-m-medium-font-style)]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative w-[526px] h-2" />

        <div className="flex w-[1060px] items-start gap-2 relative flex-[0_0_auto]">
          {benefitsRowTwo.map((benefit) => (
            <div
              key={benefit.alt}
              className="h-[200px] flex-1 grow flex flex-col items-start justify-between p-4 relative bg-deepcloudyblue-100 rounded-[20px] overflow-hidden"
            >
              <div className="flex w-12 h-12 items-center justify-center gap-2.5 p-2.5 relative bg-deepblue-140 rounded-xl aspect-[1]">
                <img
                  className="relative w-6 h-6 aspect-[1]"
                  alt={benefit.alt}
                  src={benefit.icon}
                />
              </div>

              <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
                    {benefit.title}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="flex-1 mt-[-1.00px] font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] leading-[var(--caption-m-medium-line-height)] relative font-caption-m-medium tracking-[var(--caption-m-medium-letter-spacing)] [font-style:var(--caption-m-medium-font-style)]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative w-[526px] h-2" />

        <div className="w-[1060px] h-40 flex flex-col items-start justify-between p-4 relative bg-deepcloudyblue-100 rounded-[20px] overflow-hidden">
          <div className="flex w-12 h-12 items-center justify-center gap-2.5 p-2.5 relative bg-deepblue-140 rounded-xl aspect-[1]">
            <img
              className="relative w-6 h-6 aspect-[1]"
              alt="Gift"
              src="https://c.animaapp.com/9mYjmN6Z/img/gift.svg"
            />
          </div>

          <div className="flex flex-col items-start justify-center gap-0.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
              <p className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
                We pay you. Not the other way around
              </p>
            </div>

            <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
              <p className="flex-1 mt-[-1.00px] font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] leading-[var(--caption-m-medium-line-height)] relative font-caption-m-medium tracking-[var(--caption-m-medium-letter-spacing)] [font-style:var(--caption-m-medium-font-style)]">
                First Wave members earn from Renmoney. No ceiling, no expiry
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-4 pt-5 pb-6 px-5 relative self-stretch w-full flex-[0_0_auto] bg-deepblue-140 rounded-3xl overflow-hidden">
        <div className="w-80 flex-[0_0_auto] flex flex-col items-start justify-center gap-0.5 relative">
          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex-1 mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-white text-[length:var(--body-bold-font-size)] tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] [font-style:var(--body-bold-font-style)]">
              Reserve your place in 2 minutes
            </div>
          </div>

          <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex-1 mt-[-1.00px] font-[number:var(--caption-m-medium-font-weight)] text-gray-70 text-[length:var(--caption-m-medium-font-size)] leading-[var(--caption-m-medium-line-height)] relative font-caption-m-medium tracking-[var(--caption-m-medium-letter-spacing)] [font-style:var(--caption-m-medium-font-style)]">
              No documents needed now
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-white inline-flex h-10 items-center justify-center gap-1 relative rounded-xl backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]">
          <div className="inline-flex items-center justify-center gap-2.5 pt-0 pb-0.5 px-0 relative flex-[0_0_auto]">
            <p className="text-black relative w-fit mt-[-1.00px] font-body-bold font-[number:var(--body-bold-font-weight)] text-[length:var(--body-bold-font-size)] text-center tracking-[var(--body-bold-letter-spacing)] leading-[var(--body-bold-line-height)] whitespace-nowrap [font-style:var(--body-bold-font-style)]">
              Join early &amp; get bonuses
            </p>
          </div>
        </div>

        <img
          className="absolute top-0 left-[765px] w-[297px] h-[142px]"
          alt="High priority tasks"
          src="https://c.animaapp.com/9mYjmN6Z/img/high-priority-tasks-1.svg"
        />
      </div>
    </div>
  );
};
