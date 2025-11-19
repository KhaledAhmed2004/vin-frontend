import type { Metadata } from "next";
import { Inter, Lobster } from "next/font/google";
import "../../styles/globals.css";
import ReduxProvider from "@/provider/ReduxProvider";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
// for localization imports
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { getMessages, setRequestLocale } from "next-intl/server";
import { generateOrganizationStructuredData, generateServiceStructuredData, generateFAQStructuredData, generateProductSchema, generateLocalBusinessSchema, generateWebSiteSchema, generateHowToSchema } from "@/lib/seo-utils";
import { headers } from "next/headers";
import OpenReplayTracker from "@/components/OpenReplayTracker";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    metadataBase: new URL("https://www.chinavehiclehistory.com"),
    title: {
      default: "China Vehicle History Report | Chinese vin decoder",
      template: "%s",
    },
    description: "Free China VIN decoder for BYD, Geely, Great Wall, Changan & all Chinese car brands. Get comprehensive vehicle history reports instantly.",
    openGraph: {
      title: {
        default: "China Vehicle History Report | Chinese vin decoder",
        template: "%s",
      },
      description: "Professional VIN decoder for BYD, Geely, Great Wall, Changan & all Chinese brands. Free VIN check with detailed vehicle history reports.",
      type: "website",
      siteName: "China Vehicle History Report | Chinese vin decoder",
      url: "https://www.chinavehiclehistory.com",
      locale: locale,
      images: [
        {
          url: "/assets/logo/logo.jpeg",
          width: 1200,
          height: 630,
          alt: "China Vehicle History Report | Chinese vin decoder Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "China Vehicle History Report | Chinese vin decoder - VIN Check & Reports",
      description: "Get instant access to Chinese vehicle history reports, VIN checks, and detailed car information.",
      images: ["/assets/logo/logo.jpeg"],
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "google-adsense-account": "ca-pub-9552090945964358",
    },
  };
}

const inter = Inter({ subsets: ["latin"] });

const lobster = Lobster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lobster",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // for testing localization
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();
  setRequestLocale(locale);

  const isRTL = ["ar", "ur", "fa"].includes(locale);

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"}>
      <body
        className={`${inter.className} ${lobster.variable} ${
          isRTL ? "rtl" : "ltr"
        }`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <OpenReplayTracker />
          <ReduxProvider>{children}</ReduxProvider>
          <Analytics />

          {/* Hotjar */}
          <Script
            id="hotJarAnalytics__1"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(h,o,t,j,a,r){
                        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                        h._hjSettings={hjid:5031423,hjsv:6};
                        a=o.getElementsByTagName('head')[0];
                        r=o.createElement('script');r.async=1;
                        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                        a.appendChild(r);
                    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`,
            }}
          />

          {/* Google Analytics 4 */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
                send_page_view: true,
                cookie_flags: 'SameSite=None;Secure'
              });
            `,
            }}
          />

          {/* Organization Structured Data */}
          <Script
            id="organization-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateOrganizationStructuredData()),
            }}
          />

          {/* Service Structured Data */}
          <Script
            id="service-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateServiceStructuredData()),
            }}
          />

          {/* FAQ Structured Data */}
          <Script
            id="faq-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateFAQStructuredData()),
            }}
          />

          {/* Product Structured Data */}
          <Script
            id="product-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateProductSchema()),
            }}
          />

          {/* LocalBusiness Structured Data */}
          <Script
            id="localbusiness-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateLocalBusinessSchema()),
            }}
          />

          {/* WebSite Structured Data with SearchAction */}
          <Script
            id="website-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateWebSiteSchema()),
            }}
          />

          {/* HowTo Structured Data */}
          <Script
            id="howto-structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateHowToSchema()),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
