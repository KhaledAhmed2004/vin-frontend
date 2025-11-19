import Link from "next/link";
import React from "react";
import { useTranslations, useLocale } from "next-intl";

const HSection1 = () => {
    const t = useTranslations("home.HSection1");
    const locale = useLocale();  // Get the current locale

    return (
        <section className="relative min-h-[90vh] overflow-hidden bg-SPICED_CLAY_COLOR">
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
          <div className="w-full h-full flex flex-col justify-center items-center min-h-[90vh] p-5">
            {/* Animated Title */}
            <div className="overflow-hidden">
              <h2 className="text-PEACH_PUFF_COLOR text-4xl md:text-5xl text-center !leading-relaxed font-semibold translate-y-full animate-slide-up">
                {t("title")}
                <br />
                <span className="text-3xl md:text-4xl block mt-2">
                  {t("subtitle")}
                </span>
              </h2>
            </div>
  
            {/* Animated Features */}
            <div className="mt-8 space-y-4 max-w-2xl text-center opacity-0 animate-fade-in delay-300">
              <p className="text-PEACH_PUFF_COLOR text-xl font-medium">
                {t("feature1")} {t("feature2")} {t("feature3")}
              </p>
              <p className="text-PEACH_PUFF_COLOR text-lg">
                {t("trustedMessage")}
              </p>
            </div>
  
            {/* Animated CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 opacity-0 animate-fade-in delay-400">
              <Link
                href={`/${locale}/manufacturer/byd`}
                className="px-10 py-3 rounded-md bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR text-xl font-semibold hover:bg-white hover:text-FIREBRICK_COLOR duration-200 flex items-center justify-center"
              >
                {t("checkVin")}
                <span className="ml-2">→</span>
              </Link>
  
              <a
                href={`/Premium_Report.pdf`}
                download
                className="px-10 py-3 rounded-md bg-transparent border-2 border-PEACH_PUFF_COLOR text-PEACH_PUFF_COLOR text-xl font-semibold hover:bg-PEACH_PUFF_COLOR hover:text-SPICED_CLAY_COLOR duration-200 flex items-center justify-center"
              >
                {t("viewSampleReport")}
                <span className="ml-2">↓</span>
              </a>
            </div>
  
            {/* Animated Network Badge */}
            <div className="mt-6 flex justify-center opacity-0 animate-fade-in delay-500">
              <div className="bg-FIREBRICK_COLOR rounded-lg py-2 px-4">
                <p className="text-PEACH_PUFF_COLOR text-base font-medium">
                  {t("partOfNetwork")}{" "}
                  <a
                    href="https://globalvin.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline hover:text-PEACH_PUFF_COLOR transition-colors"
                  >
                    {t("networkLink")}
                  </a>
                </p>
              </div>
            </div>
  
            {/* Animated Footer Text */}
            <div className="mt-8 flex flex-col items-center opacity-0 animate-fade-in delay-600">
              <p className="text-PEACH_PUFF_COLOR text-lg font-medium mb-2">
                {t("instantAccess")}
              </p>
              <p className="text-PEACH_PUFF_COLOR text-sm opacity-90">
                {t("comprehensiveReports")}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
};

export default HSection1;
