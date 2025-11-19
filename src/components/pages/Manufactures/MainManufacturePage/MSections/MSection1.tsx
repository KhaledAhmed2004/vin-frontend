import { useTranslations } from "next-intl";
import React from "react";


const MSection1 = () => {
  const  t  = useTranslations();

  const title = t("Manufactures.MSection1.title");
  const description = t("Manufactures.MSection1.description");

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
      <div className="relative z-10 w-full h-full max-w-[1200px] mx-auto">
        <div className="w-full min-h-[80vh] flex flex-col justify-center items-center p-5 gap-10">
          {/* Animated Title */}
          <div className="overflow-hidden">
            <h2 className="text-4xl p-2 space-x-1 md:text-[42px] font-bold text-PEACH_PUFF_COLOR text-center animate-slide-up">
              {title}
            </h2>
          </div>

          {/* Animated Description */}
          <div className="overflow-hidden">
            <p className= " text-lg text-PEACH_PUFF_COLOR text-center max-w-3xl animate-fade-in delay-200">
              {description}
            </p>
          </div>
        </div>
      </div>

     
    </section>
  );
};

export default MSection1;
