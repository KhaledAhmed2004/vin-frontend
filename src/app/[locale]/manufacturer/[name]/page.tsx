import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import { getManufacturerBySlug, manufacturers } from "@/lib/manufacturers";
import { generateSEOMetadata } from "@/lib/seo-utils";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import React, { lazy, Suspense } from "react";

// --- Component Mapping ---
const componentMap: { [key: string]: React.ComponentType<any> } = {
    byd: lazy(() => import("@/components/pages/Manufactures/BYD/BYDMain")),
    baic: lazy(() => import("@/components/pages/Manufactures/Baic/Baic")),
    changan: lazy(() => import("@/components/pages/Manufactures/Changan/ChanganPage")),
    chery: lazy(() => import("@/components/pages/Manufactures/Chery/Chery")),
    'dongfeng-motor-corporation': lazy(() => import("@/components/pages/Manufactures/DongfengMotorCorporation/DongfengMotorCorporation")),
    'faw-group': lazy(() => import("@/components/pages/Manufactures/FawGroup/FawGroup")),
    geely: lazy(() => import("@/components/pages/Manufactures/Geely/Geely")),
    'great-wall-motors': lazy(() => import("@/components/pages/Manufactures/GreatWallMotors/GreatWallMotors")),
    jetour: lazy(() => import("@/components/pages/Manufactures/Jetour/Jetour")),
    'saic-motor': lazy(() => import("@/components/pages/Manufactures/SaicMotor/SaicMotor")),
    volvo: lazy(() => import("@/components/pages/Manufactures/Volvo/VolvoMain")),
};

// --- Page Props Interface ---
interface PageProps {
    params: {
        locale: string;
        name: string;
    };
}

// --- Metadata Generation ---
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const manufacturer = getManufacturerBySlug(params.name);

    if (!manufacturer) {
        return {};
    }

    return generateSEOMetadata({
        title: manufacturer.seo.title,
        description: manufacturer.seo.description,
        locale: params.locale,
        currentPath: `/manufacturer/${params.name}`,
    });
}

// --- Static Param Generation ---
export function generateStaticParams() {
    return manufacturers.map((manufacturer) => ({
        name: manufacturer.slug,
    }));
}

// --- Page Component ---
const Page = ({ params }: PageProps) => {
    const manufacturer = getManufacturerBySlug(params.name);

    if (!manufacturer) {
        notFound();
    }

    const ManufacturerComponent = componentMap[manufacturer.slug];

    if (!ManufacturerComponent) {
        // Optional: Render a fallback or a generic component if no specific one is found
        return (
            <div className="w-full h-full">
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold">{manufacturer.name}</h1>
                    <p className="mt-4">Detailed content for this manufacturer is coming soon.</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="w-full h-full">
            <Navbar />
            <Suspense fallback={<div>Loading...</div>}>
                <ManufacturerComponent />
            </Suspense>
            <Footer />
        </div>
    );
};

export default Page;
