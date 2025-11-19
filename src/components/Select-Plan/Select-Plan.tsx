import React from "react";
import { useLocale, useTranslations } from "next-intl";
import SelectSection1 from "./SelectSection1";
import SelectSection2 from "./SelectSection2";
import Head from "next/head";

const SelectPlan = () => {
  const t = useTranslations();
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
  // Define metadata variables
  const pageTitle = t("Pricing.PricingHome.pageTitle");
  const pageDescription = t("Pricing.PricingHome.pageDescription");
  const pageKeywords = t("Pricing.PricingHome.pageKeywords");

  // for testing purpose . In production need to comment them
  //  console.log("checking meta tags", pageTitle )
  //  console.log("checking meta tags", pageDescription )
  //  console.log("checking meta tags", pageKeywords )

  return (
    <>
      {/* Meta tags */}
      <Head>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/select-plan`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/select-plan`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/select-plan`} // Default to English
        />
        <title>{pageTitle}</title>
      </Head>
      <main className="w-full h-full">
        {/* Sections */}
        <SelectSection1 />
        <SelectSection2 />
      </main>
    </>
  );
};

export default SelectPlan;
