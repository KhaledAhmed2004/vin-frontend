import React from "react";
import Topbar from "../Utils/Topbar";
import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";

const SaicMotorMain = () => {
  const t = useTranslations(); // Access the translation function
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
  // const pageTitle = "Get Saic VIN History Report | Free Chinese VIN Decoder and Check";
  // const pageDescription = "Discover our Free Chinese VIN Decoder and China VIN Check for Saic vehicles. Comprehensive VIN checks, vehicle history reports, and detailed specifications.";
  // const pageKeywords = "Saic VIN history report, Chinese VIN decoder, China VIN check, VIN checks, vehicle history report, vehicle history check, Saic vin check, car history check, Saic vin history";
  // these data is directly input in en.json file

  return (
    <>
      <Head>
        {/* Meta tags */}
        <meta
          name="description"
          content={t("Manufactures.SaicMotor.pageDescription")}
        />
        <meta
          name="keywords"
          content={t("Manufactures.SaicMotor.pageKeywords")}
        />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/manufacturer/saic-motor`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/manufacturer/saic-motor`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/manufacturer/saic-motor`} // Default to English
        />
        <title>{t("Manufactures.SaicMotor.pageTitle")}</title>
      </Head>
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          {/* Topbar */}
          <div className="w-full h-full flex justify-center items-end bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR ">
            <Topbar topbarTitle={t("Manufactures.SaicMotor.pageTitle")} />
          </div>
          <div className="w-full h-full max-w-[1400px] mx-auto ">
            <div className="w-full h-full flex p-5">
              {/* Content */}
              <div className="w-full h-full flex flex-col">
                {/* Introduction */}
                <p className="text-lg font-medium text-SPICED_CLAY_COLOR">
                  {t("Manufactures.SaicMotor.intro")}
                </p>
                {/* Detailed Benefits */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.SaicMotor.benefits")}
                </p>
                {/* Assurance and Transparency */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.SaicMotor.assurance")}
                </p>
                {/* Call to Action */}
                <p className="mt-6 text-lg text-SPICED_CLAY_COLOR">
                  {t("Manufactures.SaicMotor.callToAction")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SaicMotorMain;
