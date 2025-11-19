import React from "react";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";

const ChanganPageMain = () => {
  // Using useTranslation hook for localization
  const t = useTranslations();
  const locale = useLocale();
  // Define metadata variables
  const pageTitle = t("Manufactures.Changan.pageTitle");
  const pageDescription = t("Manufactures.Changan.pageDescription");
  const pageKeywords = t("Manufactures.Changan.pageKeywords");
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
        {/* Meta tags */}
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/manufacturer/changan`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturer/changan`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturer/changan`} // Default to English
        />
        <title>{pageTitle}</title>
      </Head>
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          {/* Topbar */}
          <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR ">
            <Topbar
              // topbarImage={"/assets/manufacturer/Changan.png"}
              topbarTitle={pageTitle}
            />
          </div>
          <div className="w-full h-full max-w-[1400px] mx-auto ">
            <div className="w-full h-full flex p-5">
              {/* Content */}
              <div className="w-full h-full flex flex-col">
                {/* Introduction */}
                <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Changan.introduction")}
                </p>
                {/* Detailed Benefits */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Changan.detailedBenefits")}
                </p>
                {/* Assurance and Transparency */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Changan.assurance")}
                </p>
                {/* Call to Action */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.Changan.callToAction")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChanganPageMain;
