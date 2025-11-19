"use client";

import { RootState } from "@/redux/store";
import React, { FC, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";


interface IProtectedRoutes {
    children: React.ReactNode;
    sendTo?: string;
    isAuthenticatedRoute?: boolean;
}

const ProtectedRoutes: FC<IProtectedRoutes> = ({
    children,
    sendTo,
    isAuthenticatedRoute,
}) => {
    const { isAuthenticated, user } = useSelector(
        (state: RootState) => state.auth
    );
    const router = useRouter();
    const locale = useLocale();
    const pathname = usePathname();
    useEffect(() => {
        if (user === undefined) return;
      
        if (isAuthenticatedRoute && !isAuthenticated) {
          // Store the last location
          sessionStorage.setItem("redirectAfterLogin", pathname);
          router.replace(sendTo ?? "/login");
        } else if (!isAuthenticatedRoute && isAuthenticated) {
          router.replace(sendTo ?? `/${locale}/user/dashboard`);
        }
      }, [isAuthenticated, user, isAuthenticatedRoute, sendTo, router, pathname, locale]);

    if (user === undefined) {
        return <p>Loading...</p>;
    }

    return <>{children}</>;
};

export default ProtectedRoutes;
