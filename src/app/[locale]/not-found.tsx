"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFoundPage() {
  const locale = useLocale();
  const t = useTranslations("NotFound");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#FBE9D033] to-white p-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Animation */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#E64833] mb-4">404</h1>
          <h2 className="text-4xl font-bold text-[#070707] mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {t("description")}
          </p>
        </div>

        {/* Helpful Links Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-semibold text-[#070707] mb-6">
            {t("helpfulLinks")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href={`/${locale}`}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#E64833] hover:shadow-md transition-all duration-300 text-left"
            >
              <div className="font-semibold text-[#E64833] mb-1">🏠 {t("links.home")}</div>
              <div className="text-sm text-gray-600">{t("links.homeDesc")}</div>
            </Link>

            <Link
              href={`/${locale}/manufacturer`}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#E64833] hover:shadow-md transition-all duration-300 text-left"
            >
              <div className="font-semibold text-[#E64833] mb-1">🚗 {t("links.manufacturers")}</div>
              <div className="text-sm text-gray-600">{t("links.manufacturersDesc")}</div>
            </Link>

            <Link
              href={`/${locale}/pricing`}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#E64833] hover:shadow-md transition-all duration-300 text-left"
            >
              <div className="font-semibold text-[#E64833] mb-1">💰 {t("links.pricing")}</div>
              <div className="text-sm text-gray-600">{t("links.pricingDesc")}</div>
            </Link>

            <Link
              href={`/${locale}/blog`}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#E64833] hover:shadow-md transition-all duration-300 text-left"
            >
              <div className="font-semibold text-[#E64833] mb-1">📚 {t("links.blog")}</div>
              <div className="text-sm text-gray-600">{t("links.blogDesc")}</div>
            </Link>
          </div>
        </div>

        {/* VIN Decoder Search */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-[#070707] mb-4">
            {t("searchTitle")}
          </h3>
          <p className="text-gray-600 mb-4">{t("searchDescription")}</p>
          <Link
            href={`/${locale}`}
            className="inline-block px-8 py-3 bg-[#E64833] text-white font-semibold rounded-lg hover:bg-[#d43e28] transition-colors shadow-md hover:shadow-lg"
          >
            {t("goToDecoder")}
          </Link>
        </div>

        {/* Report Bug Section */}
        <div className="text-center">
          <p className="text-gray-600 mb-2">{t("reportBug")}</p>
          <a
            href="mailto:support@chinavehiclehistory.com"
            className="text-[#E64833] hover:text-[#d43e28] font-medium underline"
          >
            support@chinavehiclehistory.com
          </a>
        </div>

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="mt-8 text-[#874F41] hover:text-[#6d3f35] font-medium underline"
        >
          ← {t("goBack")}
        </button>
      </div>
    </div>
  );
}
