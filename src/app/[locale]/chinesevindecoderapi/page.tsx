import Footer from "@/components/layout/Footer/Footer";

import { Metadata } from "next";

import React from "react";

import Navbar from "@/components/layout/Navbar/Navbar";
import BusinessAPIPage from "@/components/business_api/BusinessHome";
import { generateSEOMetadata } from "@/lib/seo-utils";

interface PageProps {
    params: { locale: string };
}

export async function generateMetadata({
    params: { locale },
}: PageProps): Promise<Metadata> {
    return generateSEOMetadata({
        title: "Business API - Chinese VIN Decoder API Service",
        description: "Integrate Chinese VIN decoder API into your business. Get vehicle history, specifications, and data for Chinese cars including BYD, Geely, Great Wall Motors.",
        locale,
        currentPath: "/chinesevindecoderapi",
    });
}

const page = ({ params: { locale } }: PageProps) => {
    return (
        <div className="w-full h-full">
            <Navbar />
            <BusinessAPIPage/>
            <Footer />
        </div>
    );
};

export default page;