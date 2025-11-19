"use client";
import React, { useState } from "react";
import DBSection1 from "./DBSections/DBSection1";
import DBSection2 from "./DBSections/DBSection2";
import DBSection3 from "./DBSections/DBSection3";
import { useLocale } from "next-intl";
import Head from "next/head";

const Dashboard = () => {
  const [refetchReports, setRefetchReports] = useState(false);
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
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <link
          rel="canonical"
          href={`https://www.chinavehiclehistory.com/${locale}/user/dashboard`}
        />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}/user/dashboard`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en/user/dashboard`} // Default to English
        />
      </Head>
      <main className="w-full h-full relative">
        <DBSection1 onReportAdded={() => setRefetchReports((prev) => !prev)} />
        <DBSection2 refetchReports={refetchReports} />
        <DBSection3 />
      </main>
    </>
  );
};

export default Dashboard;
