import Footer from "@/components/layout/Footer/Footer";
import MainManufacturePage from "@/components/pages/Manufactures/MainManufacturePage/MainManufacturePage";
import { Metadata } from "next";

import React from "react";

import Navbar from "@/components/layout/Navbar/Navbar";
import { generateSEOMetadata } from "@/lib/seo-utils";

interface PageProps {
    params: { locale: string };
}

export async function generateMetadata({
    params: { locale },
}: PageProps): Promise<Metadata> {
    return generateSEOMetadata({
        title: "Chinese Car Manufacturers - VIN Decoder & Vehicle History",
        description: "Explore Chinese car manufacturers including BYD, Geely, Great Wall Motors, Chery, and more. Get VIN decoding and vehicle history for Chinese automotive brands.",
        locale,
        currentPath: "/manufacturer",
    });
}

const page = ({ params: { locale } }: PageProps) => {
    return (
        <div className="w-full h-full">
            <Navbar />
            <MainManufacturePage />
            <Footer />
        </div>
    );
};

export default page;
