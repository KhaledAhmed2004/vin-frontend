import { Metadata } from "next";
import {
  generateSEOMetadata,
  getCountrySpecificKeywords,
} from "@/lib/seo-utils";
import { getTranslations } from "next-intl/server";
import Footer from "@/components/layout/Footer/Footer";
import Home from "@/components/pages/Home/Home";
import Navbar from "@/components/layout/Navbar/Navbar";
import React from "react";
import { headers } from "next/headers";

interface PageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale },
}: PageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "HomePage" });

  // Get the original pathname from middleware header
  const headersList = headers();
  const originalPathname = headersList.get("x-original-pathname") || undefined;

  // Base keywords
  const baseKeywords =
    "china vin check, china vin decoder, chinese vin decoder, byd vin decoder, geely vin decoder, changan vin decoder, great wall vin decoder, jetour vin decoder, chery vin decoder, chinese car vin check, vin check china, chinese car vin decoder, vin decoder china, china vin number, vin decoder chinese car, vin check free china, chinese vin lookup, asian vin decoder, chinese scooter vin decoder, chinese atv vin check, china car history, mg vin decoder, haval vin decoder, chinese vehicle history reports, jetour vin check, byd vin check";

  // Add country-specific keywords
  const countryKeywords = getCountrySpecificKeywords(locale);
  const allKeywords =
    baseKeywords +
    (countryKeywords.length > 0 ? ", " + countryKeywords.join(", ") : "");

  return generateSEOMetadata({
    title:
      t.raw("seo.title") ||
      "China Vehicle History Report | Chinese vin decoder",
    description:
      t.raw("seo.description") ||
      "Free China VIN decoder for BYD, Geely, Great Wall, Changan. Decode VIN numbers & check Chinese car history instantly. Get vehicle reports now.",
    keywords: allKeywords,
    locale,
    currentPath: "/",
    originalPathname, // Pass the original pathname
    ogTitle:
      t.raw("seo.ogTitle") ||
      "China Vehicle History Report | Chinese vin decoder",
    ogDescription:
      t.raw("seo.ogDescription") ||
      "Free China VIN decoder for BYD, Geely, Great Wall, Changan. Decode VIN numbers & check Chinese car history instantly. Get vehicle reports now.",
  });
}

export default function HomePage({ params: { locale } }: PageProps) {
  return (
    <div className="w-full h-full">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
