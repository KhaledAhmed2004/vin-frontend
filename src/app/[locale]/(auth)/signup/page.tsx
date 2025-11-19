import React from "react";
import ProtectedRoutes from "@/components/utils/ProtectedRoutes";
import { useLocale } from "next-intl";
import SignUp from "@/components/auth/SignUp/SignUp";

const Page = () => {
    const locale = useLocale();
    return     <div className="w-full min-h-full">
    <ProtectedRoutes
                isAuthenticatedRoute={false}
                sendTo={`/${locale}/user/dashboard`}
            >
        <SignUp />
    </ProtectedRoutes>
    </div>
};

export default Page;
