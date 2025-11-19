import ProtectedRoutes from "@/components/utils/ProtectedRoutes";
import React from "react";

import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import { useLocale } from "next-intl";

export default function UserLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = useLocale()
    return (
        // <html lang="en">
        //     <body className={`${inter.className} ${lobster.variable}`}>
        // <ReduxProvider>
        <>
            <Navbar />
            <ProtectedRoutes isAuthenticatedRoute={true} sendTo={`/${locale}/login`}>
                {children}
            </ProtectedRoutes>
            <Footer />
        </>
        // </ReduxProvider>
        //     </body>
        // </html>
    );
}
