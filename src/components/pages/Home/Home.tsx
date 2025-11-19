"use client";
import React from "react";
import Head from "next/head";
// import HSection1 from "./HSections/HSection1";
import HSection1B from "./HSections/HSection1B";
import HSection2 from "./HSections/HSection2";
import HSection3 from "./HSections/HSection3";
import HSection4 from "./HSections/HSection4";
import HSection5 from "./HSections/HSection5";
import HSection6 from "./HSections/HSection6";
import { useLocale, useTranslations } from "next-intl";
import HSection1C from "./HSections/HSection1C";
import { usePathname } from "next/navigation";

const Home = () => {
  const t = useTranslations(); // Hook for translation

  const pageTitle = t("home.HomeRoot.pageTitle");
  const pageDescription = t("home.HomeRoot.pageDescription");
  const pageKeywords = t("home.HomeRoot.pageKeywords");
  const name = t("home.HomeRoot.structuredData.name");
  const description = t("home.HomeRoot.structuredData.description");
  const locale = useLocale();
  const pathname = usePathname();

  // Dynamic canonical URL based on actual pathname
  const baseUrl = "https://www.chinavehiclehistory.com";

  // Determine canonical based on pathname
  // pathname will be /en or / depending on the actual URL
  const canonicalUrl = React.useMemo(() => {
    // If pathname is just / (no locale), canonical should be /
    if (pathname === "/") {
      return `${baseUrl}/`;
    }
    // If pathname is /en or /en/, canonical should be /en
    if (pathname === "/en" || pathname === "/en/") {
      return `${baseUrl}/en`;
    }
    // For other locales like /ru, /ar, etc.
    return `${baseUrl}${pathname}`;
  }, [pathname]);
  // console.log("home", name , description)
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
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={canonicalUrl} />
        {/* Hreflang tags for all supported locales, including self-referencing */}
        {supportedLocales.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`https://www.chinavehiclehistory.com/${lang}`}
          />
        ))}
        {/* x-default tag for fallback */}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`https://www.chinavehiclehistory.com/en`} // Default to English
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: name,
            description: description,
            applicationCategory: "Vehicle History Tool",
            operatingSystem: "All",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            provider: {
              "@type": "Organization",
              name: "China Vehicle History Report | Chinese vin decoder",
              sameAs: ["https://www.chinavehiclehistory.com"],
            },
            about: {
              "@type": "Thing",
              name: "Chinese Vehicle History Reports",
              description:
                "Comprehensive vehicle history reports for Chinese cars including BYD, Geely, Great Wall, Changan, and more.",
            },
            audience: {
              "@type": "Audience",
              audienceType: "Car buyers, sellers, and owners",
            },
          })}
        </script>
      </Head>

      <main className="w-full h-full relative">
        {/* <HSection1 /> */}

        <div className=" lg:hidden">
          <HSection1C />
        </div>
        <div className="hidden lg:block">
          <HSection1B />
        </div>
        <HSection2 />
        <HSection3 />
        <HSection4 />
        <HSection5 />
        <HSection6 />
      </main>
    </>
  );
};

export default Home;
