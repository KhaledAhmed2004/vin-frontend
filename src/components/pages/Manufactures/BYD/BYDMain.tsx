import React from "react";
import Head from "next/head";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";

const BYDMain = () => {
  const t = useTranslations("Manufactures.BYD"); // Use namespace for translations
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
  // Prepare keywords as a comma-separated string
  const pageKeywordsString = t("pageKeywords"); // Assuming t("pageKeywords") returns a string like "keyword1, keyword2, keyword3"
  const pageKeywordsArray = pageKeywordsString.split(", "); // Convert the string into an array
  const pageKeywords = pageKeywordsArray.join(", ");

  // Schema data with localized description
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t("pageTitle"),
    applicationCategory: "Automotive Tool",
    description: t("pageDescription"),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <section className="w-full h-full relative">
      <Head>
        <title>{t("pageTitle")}</title>
        <meta name="description" content={t("pageDescription")} />
        <meta name="keywords" content={pageKeywords} />
        <meta property="og:title" content={t("pageTitle")} />
        <meta property="og:description" content={t("pageDescription")} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/manufacturer/byd`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturer/byd`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturer/byd`} // Default to English
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <div className="w-full h-full">
        <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR">
          <Topbar topbarTitle={t("pageTitle")} />
        </div>

        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full flex p-5">
            <div className="w-full h-full flex flex-col">
              <h2 className="text-2xl font-bold text-SPICED_CLAY_COLOR mb-6">
                {t("pageTitle")}
              </h2>

              <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                {t("pageDescription")}
              </p>

              <h3 className="text-xl font-semibold text-SPICED_CLAY_COLOR mt-8 mb-4">
                Features
              </h3>

              <ul className="mt-4 space-y-3 text-lg text-SPICED_CLAY_COLOR list-disc pl-6">
                <li>{t("features.chassisVerification")}</li>
                <li>{t("features.historyReports")}</li>
                <li>{t("features.equipmentSpecifications")}</li>
                <li>{t("features.manufacturingDetails")}</li>
              </ul>

              <p className="mt-8 text-lg text-SPICED_CLAY_COLOR font-medium">
                {t("callToAction")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BYDMain;
