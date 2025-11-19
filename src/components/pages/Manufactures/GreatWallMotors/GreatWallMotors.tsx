import React from "react";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";

const GreatWallMotorsMain = () => {
  const t = useTranslations(); // Access translation function
  const locale = useLocale(); // Get the current locale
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
        <meta
          name="description"
          content={t("Manufactures.GreatWallMotors.MetaDescription")}
        />
        <meta
          name="keywords"
          content={t("Manufactures.GreatWallMotors.MetaKeywords")}
        />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <title>{t("Manufactures.GreatWallMotors.MetaTitle")}</title>
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/manufacturer/great-wall-motors`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturer/great-wall-motors`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturer/great-wall-motors`} // Default to English
        />
      </Head>
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          {/* Topbar */}
          <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR">
            <Topbar
              // topbarImage={"/assets/manufacturer/Great Wall.png"}
              topbarTitle={t("Manufactures.GreatWallMotors.MetaTitle")}
            />
          </div>
          <div className="w-full h-full max-w-[1400px] mx-auto">
            <div className="w-full h-full flex p-5">
              {/* Content */}
              <div className="w-full h-full flex flex-col">
                {/* Introduction */}
                <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                  {t("Manufactures.GreatWallMotors.Introduction")}
                </p>
                {/* Detailed Benefits */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.GreatWallMotors.DetailedBenefits")}
                </p>
                {/* Assurance and Transparency */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.GreatWallMotors.AssuranceTransparency")}
                </p>
                {/* Call to Action */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.GreatWallMotors.CallToAction")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GreatWallMotorsMain;
