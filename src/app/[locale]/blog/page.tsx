import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import BlogHome from "@/components/pages/blog/BlogHome";
import { generateSEOMetadata } from "@/lib/seo-utils";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import React from "react";

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string };
}): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: "Blog.GuidePage" });
    return generateSEOMetadata({
        title: t("heading"),
        description: t("subheading"),
        locale,
        currentPath: "/blog",
    });
}


const page = (props: any) => {
    return (
        <main className="w-full h-full relative">
            <Navbar />
            <BlogHome />
            <Footer />
        </main>
    );
};

export default page;
