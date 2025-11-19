import React from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

const HSection4 = () => {
    const t = useTranslations("home.HSection4");
    const locale = useLocale();  // Get the current locale

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full ">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full flex flex-col md:flex-row justify-center items-center gap-5 p-5 my-20">
                        {/* Text */}
                        <div className="w-full h-full flex flex-col justify-center items-center text-LIGHT_GRAY_COLOR">
                            <h2 className="w-full max-w-3xl text-center leading-normal font-semibold text-4xl ">
                                {t("howWeHelp")}
                            </h2>

                            <h3 className="text-base font-normal w-full max-w-md text-center my-7">
                                {t("description")}
                            </h3>

                            {/* Internal Links */}
                            <div className="flex flex-wrap gap-4 justify-center mt-6">
                                <Link
                                    href={`/${locale}/manufacturer/byd`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    BYD VIN Check
                                </Link>
                                <Link
                                    href={`/${locale}/manufacturer/great-wall-motors`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    Great Wall VIN Decoder
                                </Link>
                                <Link
                                    href={`/${locale}/manufacturer/geely`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    Geely VIN Check
                                </Link>
                                <Link
                                    href={`/${locale}/manufacturer/changan`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    Changan VIN Decoder
                                </Link>
                                <Link
                                    href={`/${locale}/pricing`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    View Pricing Plans
                                </Link>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="w-full h-full min-h-[50vh]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HSection4;
