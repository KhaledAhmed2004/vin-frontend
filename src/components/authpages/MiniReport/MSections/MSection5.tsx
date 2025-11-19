import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const MSection5 = () => {
    const t = useTranslations();
    const cardItems = [
        {
            icon: "/assets/report/ps1.png",
            title: t("FreeVin.MSection5.listData1.title"),
            description: t("FreeVin.MSection5.listData1.description"),
        },
        {
            icon: "/assets/report/ps2.png",
            title: t("FreeVin.MSection5.listData2.title"),
            description: t("FreeVin.MSection5.listData2.description"),
        },
        {
            icon: "/assets/report/ps3.png",
            title: t("FreeVin.MSection5.listData3.title"),
            description: t("FreeVin.MSection5.listData3.description"),
        },
        {
            icon: "/assets/report/ps4.png",
            title: t("FreeVin.MSection5.listData4.title"),
            description: t("FreeVin.MSection5.listData4.description"),
        },
        {
            icon: "/assets/report/ps5.png",
            title: t("FreeVin.MSection5.listData5.title"),
            description: t("FreeVin.MSection5.listData5.description"),
        },
        {
            icon: "/assets/report/ps6.png",
            title: t("FreeVin.MSection5.listData6.title"),
            description: t("FreeVin.MSection5.listData6.description"),
        },
        {
            icon: "/assets/report/ps7.png",
            title: t("FreeVin.MSection5.listData7.title"),
            description: t("FreeVin.MSection5.listData7.description"),
        },
        {
            icon: "/assets/report/ps8.png",
            title: t("FreeVin.MSection5.listData8.title"),
            description: t("FreeVin.MSection5.listData8.description"),
        },
        {
            icon: "/assets/report/ps9.png",
            title: t("FreeVin.MSection5.listData9.title"),
            description: t("FreeVin.MSection5.listData9.description"),
        },
    ];

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full p-5">
                        <div className="w-full h-full grid grid-cols-1 md:grid-cols-3 justify-items-center gap-10 my-10">
                            {cardItems?.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-full flex flex-col gap-5 py-4 rounded-md border hover:border-FIREBRICK_COLOR  shadow-xl bg-white justify-center items-center text-black"
                                >
                                    <div className=" flex flex-col  items-center gap-5 p-2">
                                        <Image
                                            src={item.icon}
                                            alt={item.title}
                                            height={500}
                                            width={500}
                                            className="h-16 w-auto object-cover"
                                        />
                                        <h2 className="text-2xl text-black text-center font-semibold">
                                            {item.title}
                                        </h2>
                                    </div>
                                    <div className="w-full border border-FIREBRICK_COLOR/20 "></div>
                                    <h4 className="text-xl font-semibold text-FIREBRICK_COLOR w-full text-center">
                                        {item.description}
                                    </h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MSection5;
