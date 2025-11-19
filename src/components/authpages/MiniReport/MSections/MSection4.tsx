import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const MSection4 = () => {
    // List data

    const t = useTranslations();

    const listData = [
        // {
        //     icon: "/assets/report/is1.png",
        //     title: t("FreeVin.MSection4.listData1.title"),
        //     value: t("FreeVin.MSection4.listData1.value"),
        // },
        {
            icon: "/assets/report/is2.png",
            title: t("FreeVin.MSection4.listData2.title"),
            value: t("FreeVin.MSection4.listData2.value"),
        },
        {
            icon: "/assets/report/is6.png",
            title: t("FreeVin.MSection4.listData2.title"),
            value: t("FreeVin.MSection4.listData2.value"),
        },
    ];

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full p-5 grid grid-cols-1 md:grid-cols-2 justify-items-center items-center gap-10 my-10">
                        {listData?.map((item, index) => (
                            <div
                                key={index}
                                className="w-full flex flex-col md:flex-row gap-5 p-4 rounded-md border border-SPICED_CLAY_COLOR  shadow-md bg-white justify-between items-center text-black"
                            >
                                <div className=" flex flex-col md:flex-row items-center gap-5">
                                    <Image
                                        src={item.icon}
                                        alt={item.title}
                                        height={500}
                                        width={500}
                                        quality={100}
                                        className="h-10 w-auto object-cover"
                                    />
                                    <h2 className="text-xl text-LIGHT_GRAY_COLOR">
                                        {item.title}
                                    </h2>
                                </div>

                                <h4 className="text-xl font-semibold text-FIREBRICK_COLOR">
                                    {item.value}
                                </h4>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MSection4;
