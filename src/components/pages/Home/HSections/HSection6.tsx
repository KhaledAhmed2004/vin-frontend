import Link from "next/link";
import React from "react";
import { useLocale, useTranslations } from "next-intl";

const HSection6 = () => {
  const locale = useLocale();
  const t = useTranslations("homeEnhanced.HSection6");

  const manufacturers = [
    { key: "byd", slug: "byd" },
    { key: "geely", slug: "geely" },
    { key: "greatWallMotors", slug: "great-wall-motors" },
    { key: "changan", slug: "changan" },
    { key: "jetour", slug: "jetour" },
    { key: "chery", slug: "chery" },
    { key: "saicMotor", slug: "saic-motor" },
    { key: "dongfeng", slug: "dongfeng-motor-corporation" },
  ];

  return (
    <section className="w-full h-full relative bg-gradient-to-b from-white to-[#FEFBF6]">
      <div className="w-full h-full max-w-[1400px] mx-auto px-5 py-16">
        <div className="w-full h-full flex flex-col justify-center items-center">
          <h2 className="text-4xl font-bold mb-4 text-center text-[#070707]">
            {t("heading")}
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl">
            {t("subheading")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {manufacturers.map((manufacturer) => (
              <Link
                key={manufacturer.slug}
                href={`/${locale}/manufacturer/${manufacturer.slug}`}
                className="group block p-6 bg-white rounded-lg border-2 border-gray-200 hover:border-[#874F41] hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-[#070707] mb-2 group-hover:text-[#874F41] transition-colors">
                  {t(`manufacturers.${manufacturer.key}.name`)}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-gray-800">
                  {t(`manufacturers.${manufacturer.key}.description`)}
                </p>
                <div className="mt-4 flex items-center text-[#874F41] font-semibold text-sm">
                  <span className="group-hover:translate-x-1 transition-transform">
                    {t("decodeVinCTA")}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/manufacturer`}
            className="mt-12 px-8 py-3 bg-[#874F41] text-white font-semibold rounded-lg hover:bg-[#6d3f35] transition-colors shadow-md hover:shadow-lg"
          >
            {t("viewAllButton")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HSection6;
