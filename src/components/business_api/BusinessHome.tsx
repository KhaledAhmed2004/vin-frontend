import React from "react";
import BusinessAPIHeader from "./BusinessAPIHeader";
import { APIServiceCards } from "./BusinessAPIServices";
import { APIPricingCards } from "./BusinessAPIPricing";
import Head from "next/head";
import { useLocale } from "next-intl";

export default function BusinessAPIPage() {
  const locale = useLocale();
  const supportedLocales = [
    "en",
    "az",
    "ar",
    "hy",
    "es",
    "fa",
    "pt",
    "ru",
    "ur",
  ];
  return (
    <>
      <Head>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/chinesevindecoderapi`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/chinesevindecoderapi`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/chinesevindecoderapi`} // Default to English
        />
      </Head>
      <div className="min-h-screen md:mb-20 bg-white dark:bg-gray-950">
        <BusinessAPIHeader />
        <APIServiceCards />
        <APIPricingCards />
      </div>
    </>
  );
}
