import React from "react";
import { IoMdDoneAll } from "react-icons/io";
import { useTranslations } from "next-intl";

const HSection3 = () => {
    const t = useTranslations("home.HSection3");
  

    const text_data = [
        t("damageAccidents"),
        t("maintenanceInspections"),
        t("mileageManipulations"),
        t("thefts"),
        t("taxiRentalUse"),
        t("floodBurnReport")
    ];

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full bg-SPICED_CLAY_COLOR">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full flex flex-col justify-center items-center p-5">
                        <h2 className="text-4xl font-bold my-10 text-PEACH_PUFF_COLOR">
                            {t("checkEveryCar")}
                        </h2>

                        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5 justify-items-center my-10">
                            {text_data.map((item, index) => (
                                <div
                                    key={index}
                                    className="w-[380px] flex justify-start items-center gap-5 text-xl font-semibold text-PEACH_PUFF_COLOR"
                                >
                                    <h4 className="text-FIREBRICK_COLOR text-2xl">
                                        <IoMdDoneAll />
                                    </h4>

                                    <h4>{item}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HSection3;
