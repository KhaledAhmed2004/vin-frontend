import React from "react";
import { Badge } from "@/components/ui/badge";
import { Rocket } from "lucide-react";
import { useTranslations } from "next-intl";

export default function APIPricingHeader() {
  const  t  = useTranslations("BusinessApi");
  return (
    <div className="relative text-center py-16">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]
          bg-gradient-to-r from-red-200/30 to-rose-200/30
          dark:from-red-900/20 dark:to-rose-900/20
          rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-[300px] h-[300px]
          bg-gradient-to-r from-red-100/30 to-white/30
          dark:from-red-800/20 dark:to-gray-900/20
          rounded-full blur-3xl" />
      </div>

      {/* Badge with rocket icon */}
      <div className="inline-flex items-center gap-1.5 mb-6">
        <Badge className="px-4 py-1
          bg-gradient-to-r from-red-500 to-rose-500
          dark:from-red-400 dark:to-rose-400
          text-white border-0 rounded-full text-sm font-medium
          shadow-lg shadow-red-200 dark:shadow-red-900/20">
          <Rocket className="w-4 h-4 mr-1" />
          {t("priceHeader.badgeText")}
        </Badge>
      </div>

      {/* Main heading with gradient text */}
      <h2 className="text-4xl md:text-5xl font-bold mb-6
        bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900
        dark:from-white dark:via-gray-100 dark:to-white
        bg-clip-text text-transparent
        drop-shadow-sm">
         {t("priceHeader.title")}
      </h2>

      {/* Animated underline */}
      <div className="relative mx-auto w-40 h-1 mb-6">
        <div className="absolute inset-0
          bg-gradient-to-r from-red-500 to-rose-500
          dark:from-red-400 dark:to-rose-400
          rounded-full animate-pulse" />
      </div>

      {/* Description text */}
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
      {t("priceHeader.description.part1")}{" "}
        <span className="font-medium
          text-red-600 dark:text-red-300
          transition-colors duration-200">
                   {t("priceHeader.description.part2")}
        </span>
      </p>

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-2 h-8
        bg-gradient-to-b from-red-500 to-rose-500
        dark:from-red-400 dark:to-rose-400
        rounded-full opacity-50 animate-bounce"
        style={{ animationDelay: "0.2s" }} />
      <div className="absolute bottom-0 right-1/4 w-2 h-8
        bg-gradient-to-b from-rose-500 to-red-500
        dark:from-rose-400 dark:to-red-400
        rounded-full opacity-50 animate-bounce"
        style={{ animationDelay: "0.5s" }} />

      {/* Theme indicator dots */}
      <div className="absolute top-4 right-4 flex gap-2">
        <div className="w-2 h-2 rounded-full
          bg-red-500 dark:bg-red-400
          animate-pulse" />
        <div className="w-2 h-2 rounded-full
          bg-black dark:bg-white
          animate-pulse"
          style={{ animationDelay: "0.2s" }} />
      </div>
    </div>
  );
}