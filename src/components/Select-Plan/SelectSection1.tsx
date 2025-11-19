import Image from "next/image";
import React from "react";
import { useTranslations } from "next-intl";

const SelectSection1 = () => {
  const t = useTranslations("Pricing.PSection1"); // Localization hook
 

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-SPICED_CLAY_COLOR">
    {/* Enhanced Background Effects */}
    <div className="absolute inset-0">
      {/* Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-SPICED_CLAY_COLOR via-PEACH_PUFF_COLOR/20 to-SPICED_CLAY_COLOR animate-gradient-x opacity-90" />
      
      {/* Floating Glow Effects */}
      <div className="absolute inset-0 mix-blend-overlay opacity-40">
        <div className="absolute -top-16 left-1/4 w-64 h-64 bg-PEACH_PUFF_COLOR/10 blur-3xl animate-float" />
        <div className="absolute top-32 right-1/4 w-72 h-72 bg-PEACH_PUFF_COLOR/10 blur-3xl animate-float delay-200" />
        <div className="absolute bottom-16 left-1/3 w-80 h-80 bg-PEACH_PUFF_COLOR/10 blur-3xl animate-float delay-500" />
      </div>

      {/* Decorative Pattern */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        className="absolute opacity-30 rotate-3"
      >
        <defs>
          <pattern
            id="heroPattern"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0 L50 50 L100 0 Z M50 50 L0 100 L100 100 Z"
              fill="rgba(255,255,255,0.07)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heroPattern)" />
      </svg>
    </div>

    {/* Content Container */}
    <div className="relative z-10 w-full h-full max-w-[1400px] mx-auto">
      <div className="w-full min-h-[80vh] flex flex-col justify-end 2xl:justify-center items-center p-5 gap-10">
        {/* Animated Title */}
        <div className="overflow-hidden">
          <h1 className="text-4xl md:text-5xl font-bold text-PEACH_PUFF_COLOR text-center translate-y-full animate-slide-up">
          Paid Car History Reports
          </h1>
        </div>

        {/* Animated Description */}
        <div className="overflow-hidden">
          <p className="text-lg text-PEACH_PUFF_COLOR text-center max-w-3xl opacity-0 animate-fade-in delay-300">
          Get the complete picture of your vehicle using the paid plan. With our verified vehicle history and detailed reports, you&apos;ll drive away with confidence, knowing exactly what you&apos;re getting — no surprises, just trusted data you can rely on!
          </p>
        </div>

        {/* Animated Image */}
        <div className="opacity-0 animate-fade-in delay-500">
          <Image
            src="/assets/pricing/mbr.png"
            alt="money-back"
            height={1000}
            width={1000}
            quality={100}
            className="h-40 w-auto object-cover"
          />
        </div>
      </div>
    </div>
  </section>
  );
};

export default SelectSection1;
