"use client";
import React from "react";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";

const JetourMain = () => {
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
  const pageTitle = t("Manufactures.Jetour.pageTitle");
  const pageDescription = t("Manufactures.Jetour.pageDescription");
  const pageKeywords = t("Manufactures.Jetour.pageKeywords");

  // console.log("pageTitle", pageTitle);
  // console.log("pageDescription", pageDescription);
  // console.log("pageKeywords", pageKeywords);

  return (
    <>
      <Head>
        {/* Meta tags */}
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={`https://www.chinavehiclehistory.com/${locale}/manufacturer/Jetour`} />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturer/Jetour`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturer/Jetour`} // Default to English
        />
      </Head>
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          <title>{pageTitle}</title>

          {/* Topbar */}
          <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR">
            <Topbar topbarTitle={pageTitle} />
          </div>

          <div className="w-full h-full max-w-[1400px] mx-auto">
            <div className="w-full h-full flex p-5">
              {/* Content */}
              <div className="w-full h-full flex flex-col">
                {/* Introduction */}
                <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Jetour.introduction")}
                </p>

                {/* Detailed Benefits */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Jetour.detailedBenefits")}
                </p>

                {/* Assurance and Transparency */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Jetour.assurance")}
                </p>

                {/* Call to Action */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Jetour.callToAction")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default JetourMain;
