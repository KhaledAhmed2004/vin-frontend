import Login from "@/components/auth/Login/Login";
import ProtectedRoutes from "@/components/utils/ProtectedRoutes";
import { useLocale } from "next-intl";
import React from "react";

const Page = () => {
    const locale = useLocale();
    return (
        <div className="w-full h-full">
            <ProtectedRoutes
                isAuthenticatedRoute={false}
                sendTo={`/${locale}/user/dashboard`}
            >
                <Login />
            </ProtectedRoutes>
        </div>
    );
};

export default Page;
