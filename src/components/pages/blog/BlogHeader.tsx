'use client'
import React from "react";
import { Badge } from "@/components/ui/badge";
import { ScanQrCode, ChevronRight, Car } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function BlogHeader() {
    const locale = useLocale();
    const t = useTranslations();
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

        {/* Circuit-like Pattern Overlay */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="100%" 
          height="100%" 
          className="absolute opacity-30 rotate-3"
        >
          <defs>
            <pattern 
              id="circuitPattern" 
              width="100" 
              height="100" 
              patternUnits="userSpaceOnUse"
            >
              <path 
                d="M10 10 H90 V90 H10 Z M30 30 H70 V70 H30 Z" 
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          <rect 
            width="100%" 
            height="100%" 
            fill="url(#circuitPattern)" 
          />
        </svg>
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <Badge className="px-6 py-1.5 bg-white/10 text-white 
            border border-white/20 rounded-full text-sm font-medium 
            backdrop-blur-sm transition-all duration-500 
            hover:bg-white/30 hover:scale-110 flex items-center">
            <ScanQrCode className="w-4 h-4 mr-1.5 text-white 
              transition-transform duration-500 
              group-hover:rotate-[360deg]" />
            {t("Blog.Header.VinDecoderTool")}
          </Badge>
        </div>

        {/* Heading with Animated Text Reveal */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg">
          <span className="block overflow-hidden">
            <span className="translate-y-full inline-block animate-slide-up">
            {t("Blog.Header.DecodeChineseVehicle")}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="translate-y-full inline-block animate-slide-up my-1 delay-200">
            {t("Blog.Header.VinNumber")}
            </span>
          </span>
        </h2>

        {/* Subheading with Fade-in Effect */}
        <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8 animate-fade-in">
        {t("Blog.Header.subHeading")}{" "}
          <span className="font-semibold text-white">
          {t("Blog.Header.subHeading2")}
          </span>
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex justify-center gap-4">
          <a 
            href={`/${locale}/manufacturer`}
            className="px-6 py-3 bg-white text-[#000000] rounded-full 
            transition-all duration-500 hover:bg-white/90 
            hover:shadow-2xl hover:-translate-y-2 group flex items-center gap-2 shadow-lg"
          >
            {t("Blog.Header.button1")}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a 
            href="#guide" 
            className="px-6 py-3 border border-white text-white rounded-full 
            transition-all duration-500 hover:bg-white/10 hover:shadow-2xl 
            hover:-translate-y-2 group flex items-center gap-2"
          >
           {t("Blog.Header.button2")}
            <Car className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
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