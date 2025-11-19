"use client";
import React from "react";
import PSection1 from "./PSections/PSection1";
import PSection2 from "./PSections/PSection2";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";
import { usePathname } from "next/navigation";

const Pricing = () => {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();

  // Define metadata variables
  const pageTitle = t("Pricing.PricingHome.pageTitle");
  const pageDescription = t("Pricing.PricingHome.pageDescription");
  const pageKeywords = t("Pricing.PricingHome.pageKeywords");

  // Dynamic canonical URL based on actual pathname
  const baseUrl = "https://www.chinavehiclehistory.com";

  const canonicalUrl = React.useMemo(() => {
    if (pathname === "/pricing") {
      return `${baseUrl}/pricing`;
    }
    if (pathname === "/en/pricing" || pathname === `/${locale}/pricing`) {
      return `${baseUrl}/${locale}/pricing`;
    }
    return `${baseUrl}${pathname}`;
  }, [pathname, locale]);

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
  // for testing purpose . In production need to comment them
  //  console.log("checking meta tags", pageTitle )
  //  console.log("checking meta tags", pageDescription )
  //  console.log("checking meta tags", pageKeywords )

  return (
    <>
      <Head>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/pricing`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/pricing`} // Default to English
        />
        <title>{pageTitle}</title>
      </Head>
      <main className="w-full h-full">
        {/* Meta tags */}

        {/* Sections */}
        <PSection1 />
        <PSection2 />
      </main>
    </>
  );
};

export default Pricing;
