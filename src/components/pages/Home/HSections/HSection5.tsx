import Image from "next/image";
import React from "react";
import { useTranslations } from "next-intl";

const HSection5 = () => {
    const t = useTranslations("home.HSection5"); // Localization hook
    const text_data = [
        {
            icon: (
                <Image
                    src="/assets/home/wa1.png"
                    alt="Icon"
                    quality={100}
                    width={300}
                    height={300}
                    className="h-16 w-auto object-cover"
                />
            ),
            title: t("largestDatabase"), // Localized title
        },
        {
            icon: (
                <Image
                    src="/assets/home/wa2.png"
                    alt="Icon"
                    quality={100}
                    width={300}
                    height={300}
                    className="h-16 w-auto object-cover"
                />
            ),
            title: t("customerSatisfaction"), // Localized title
        },

        {
            icon: (
                <Image
                    src="/assets/home/wa3.png"
                    alt="Icon"
                    quality={100}
                    width={300}
                    height={300}
                    className="h-16 w-auto object-cover"
                />
            ),
            title: t("transparentIndependentNeutral"), // Localized title
        },
    ];

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full bg-SPICED_CLAY_COLOR">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full flex flex-col justify-center items-center p-5">
                        <h3 className="text-4xl font-bold my-10 text-PEACH_PUFF_COLOR">
                            {t("whatMakesUsSpecial")} {/* Localized text */}
                        </h3>

                        <div className="w-full flex flex-col md:flex-row justify-around items-center gap-5 my-10">
                            {text_data.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-80 h-40 flex flex-col justify-start items-center gap-5 text-xl font-semibold text-PEACH_PUFF_COLOR"
                                >
                                    <div className="">{item.icon}</div>
                                    <h2 className="text-lg max-w-xs text-center">
                                        {item.title}
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HSection5;
