'use client'
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Database, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function BusinessAPIHeader() {
  const  t  = useTranslations("BusinessApi");
  return (
    <div className="relative text-center py-24 md:py-40 overflow-hidden bg-[#864F41] group">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {/* Gradient Overlay with Smooth Animation */}
        <div className="absolute inset-0 bg-gradient-to-r 
          from-[#864F41] via-[#A4655A] to-[#864F41] 
          animate-gradient-x opacity-90" />
        
        {/* Moving Glow Effect */}
        <div className="absolute inset-0 mix-blend-overlay opacity-40">
          <div className="absolute -top-16 left-1/4 w-64 h-64 bg-white/10 blur-3xl animate-float" />
          <div className="absolute top-32 right-1/4 w-72 h-72 bg-white/10 blur-3xl animate-float delay-200" />
          <div className="absolute bottom-16 left-1/3 w-80 h-80 bg-white/10 blur-3xl animate-float delay-500" />
        </div>

        {/* Animated Pattern Overlay */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="100%" 
          height="100%" 
          className="absolute opacity-30 rotate-3"
        >
          <defs>
            <pattern 
              id="fancyPattern" 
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
          <rect 
            width="100%" 
            height="100%" 
            fill="url(#fancyPattern)" 
          />
        </svg>
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <Badge className="ltl:px-6 ltl:py-1.5 rtl:px-6 rtl:py-1.5 bg-white/10 text-white 
            border border-white/20 rounded-full text-sm font-medium 
            backdrop-blur-sm transition-all duration-500 
            hover:bg-white/30 hover:scale-110 flex items-center rtl:gap-2">
            <Database className="w-4 h-4 mr-1.5 text-white 
              transition-transform duration-500 
              group-hover:rotate-[360deg]" />

           {t("apiHeader.badgeText")}
            
          </Badge>
        </div>

        {/* Heading with Animated Text Reveal */}
        <h3 className="text-4xl md:text-5xl font-bold mb-6 text-PEACH_PUFF_COLOR drop-shadow-lg">
          <span className="block overflow-hidden">
            <span className="translate-y-full inline-block animate-slide-up">
            {t("apiHeader.headingLine1")}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="translate-y-full inline-block animate-slide-up my-1 delay-200">
            {t("apiHeader.headingLine2")}
            </span>
          </span>
        </h3>

        {/* Subheading with Fade-in Effect */}
        <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8 animate-fade-in">
        {t("apiHeader.subheading1")}{" "}
          <span className="font-semibold text-PEACH_PUFF_COLOR">
          {t("apiHeader.subheading2")}
          </span>
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex  justify-center gap-4">
          <a 
            href="tel:+962776424784" 
            className="px-6 py-3 bg-white text-[#864F41] rounded-full 
            transition-all duration-500 hover:bg-white/90 
            hover:shadow-2xl hover:-translate-y-2 group flex items-center gap-2 shadow-lg"
          >
                       {t("apiHeader.callUsButton")}

            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a 
            href="mailto:laith@fanniai.com" 
            className="px-6 py-3 border border-white text-white rounded-full 
            transition-all duration-500 hover:bg-white/10 hover:shadow-2xl 
            hover:-translate-y-2 group flex items-center gap-2"
          >
            {t("apiHeader.emailSupportButton")}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 
        bg-white/10 rounded-full blur-2xl 
        -translate-x-1/2 -translate-y-1/2
        animate-float" />
      <div className="absolute bottom-0 right-0 w-32 h-32 
        bg-white/10 rounded-full blur-2xl 
        translate-x-1/2 translate-y-1/2
        animate-float delay-500" />
    </div>
  );
}
