"use client";
import React from "react";
import Head from "next/head";
import MSection1 from "./MSections/MSection1";
import MSection2 from "./MSections/MSection2";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

const MainManufacturePage = () => {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();

  // Dynamic canonical URL based on actual pathname
  const baseUrl = "https://www.chinavehiclehistory.com";

  const canonicalUrl = React.useMemo(() => {
    if (pathname === "/manufacturer") {
      return `${baseUrl}/manufacturer`;
    }
    if (
      pathname === "/en/manufacturer" ||
      pathname === `/${locale}/manufacturer`
    ) {
      return `${baseUrl}/${locale}/manufacturer`;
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
  const metaTitle = t("Manufactures.MainManufacture.metaTitle");
  const metaDescription = t("Manufactures.MainManufacture.metaDescription");
  const metaKeywords = t("Manufactures.MainManufacture.metaKeywords");

  const hiddenKeywords = t("Manufactures.MainManufacture.hiddenKeywords");
  // for testing purpose . In production need to comment them
  //  console.log("checking meta tags", metaTitle )
  //  console.log("checking meta tags", metaDescription )
  //  console.log("checking meta tags", metaKeywords )
  //  console.log("checking meta tags", hiddenKeywords )

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturers`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturers`} // Default to English
        />
      </Head>
      <div className="w-full h-full">
        <MSection1 />
        <MSection2 />
      </div>
      {/* Hidden keywords */}
      <noscript>{hiddenKeywords}</noscript>
    </>
  );
};

export default MainManufacturePage;
