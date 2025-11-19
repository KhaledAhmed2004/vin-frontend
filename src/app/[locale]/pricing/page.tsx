import Footer from "@/components/layout/Footer/Footer";
import Pricing from "@/components/pages/Pricing/Pricing";
import { Metadata } from "next";
import React from "react";
import Navbar from "@/components/layout/Navbar/Navbar";
import { generateSEOMetadata } from "@/lib/seo-utils";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string };
}): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: "Pricing.PricingHome" });
    return generateSEOMetadata({
        title: t("pageTitle"),
        description: t("pageDescription"),
        keywords: t("pageKeywords"),
        locale,
        currentPath: "/pricing",
    });
}

const page = () => {
    return (
        <div className="w-full h-full">
            <Navbar />
            <Pricing />
            <Footer />
        </div>
    );
};

export default page;