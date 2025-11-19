import React from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

const HSection2 = () => {
    const t = useTranslations("home.HSection2");
    const locale = useLocale();

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full ">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full flex flex-col md:flex-row justify-center items-center gap-5 p-5 my-20">
                        {/* Image */}
                        <div className="w-full h-full min-h-[50vh]"></div>

                        {/* Text */}
                        <div className="w-full h-full flex flex-col justify-center items-center text-LIGHT_GRAY_COLOR">
                            <h2 className="w-full max-w-xl text-center leading-normal font-semibold text-4xl ">
                                {t("historyTitle")}
                            </h2>

                            <h3 className="text-base font-semibold w-full max-w-md text-center my-7">
                                {t("exampleMessage")}
                            </h3>

                            {/* Download PDF Button */}
                            <a href={`/Premium_Report.pdf`} download>
                                <button className="px-8 py-3 rounded-md border border-SPICED_CLAY_COLOR text-SPICED_CLAY_COLOR font-semibold">
                                    {t("sampleReport")}
                                </button>
                            </a>

                            {/* Internal Links for SEO */}
                            <div className="flex flex-wrap gap-4 justify-center mt-6">
                                <Link
                                    href={`/${locale}/manufacturer`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    All Manufacturers
                                </Link>
                                <Link
                                    href={`/${locale}/blog`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    VIN Decoder Guide
                                </Link>
                                <Link
                                    href={`/${locale}/chinesevindecoderapi`}
                                    className="text-sm text-[#874F41] hover:text-[#6d3f35] font-medium underline"
                                >
                                    Business API
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HSection2;
