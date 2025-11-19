"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { resetVinState, resetEmailState } from "@/redux/features/vin/vinSlice";

const NavigationCleanup = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();

  useEffect(() => {
    // Clear VIN state when navigating away from VIN flow to major sections
    if (pathname && !pathname.includes("/freevin/")) {
      const shouldResetEmail =
        pathname === "/" || // exact root
        /^\/[a-z]{2}\/?$/.test(pathname) || // locale home pages like /en/, /ar/
        pathname.includes("/manufacturer"); // manufacturer pages

      const shouldResetAll =
        pathname.includes("/pricing") ||
        pathname.includes("/login") ||
        pathname.includes("/signup") ||
        pathname.includes("/dashboard");

      if (shouldResetEmail) {
        // Only reset email state when going to home pages (where new VIN searches start)
        dispatch(resetEmailState());
      } else if (shouldResetAll) {
        // Reset everything when going to completely different sections
        dispatch(resetVinState());
        dispatch(resetEmailState());
      }
    }
  }, [pathname, dispatch]);

  return null; // This component doesn't render anything
};

export default NavigationCleanup;
