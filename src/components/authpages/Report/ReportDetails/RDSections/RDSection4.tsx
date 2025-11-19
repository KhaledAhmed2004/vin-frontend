import { useTranslations } from "next-intl";
import React, { FC } from "react";
import {
    FaCarCrash,
    FaCarSide,
    FaCar,
    FaPaw,
    FaWalking,
    FaCarAlt,
    FaCarBattery,
} from "react-icons/fa";

import { FaCarBurst } from "react-icons/fa6";

interface ICar_Details {
    car_details: any;
}

const RDSection4: FC<ICar_Details> = ({ car_details }) => {
    const  t  = useTranslations();

    const getIcon = (accidentType: string) => {
        switch (accidentType) {
            case t("Report.RDSection4.rearEndCollision"):
                return <FaCarCrash />;
            case t("Report.RDSection4.sideImpact"):
                return <FaCarSide />;
            case t("Report.RDSection4.frontEndCollision"):
                return <FaCar />;
            case t("Report.RDSection4.rollover"):
                return <FaCarBurst />;
            case t("Report.RDSection4.hitParkedCar"):
                return <FaCarAlt />;
            case t("Report.RDSection4.animalCollision"):
                return <FaPaw />;
            case t("Report.RDSection4.pedestrianImpact"):
                return <FaWalking />;
            case t("Report.RDSection4.multipleVehicleCollision"):
                return <FaCarBurst />;
            case t("Report.RDSection4.sideswipe"):
                return <FaCarSide />;
            default:
                return <FaCarBattery />;
        }
    };

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full p-5 bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR text-3xl font-semibold text-center">
                    {t("Report.RDSection4?.carHistoryAndAccidents")}
                </div>

                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full grid grid-cols-1 md:grid-cols-4 justify-items-center gap-10 my-10 p-5">
                        {car_details?.carHistoryAndAccidents?.map(
                            (item: any, index: number) => (
                                <div
                                    className="w-full md:w-[300px] p-5 rounded-md border border-t-4 border-FIREBRICK_COLOR"
                                    key={index}
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="text-3xl mb-3 p-5 rounded-full bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR">
                                            {getIcon(item?.accidentType)}
                                        </div>
                                        <div className="text-center font-bold">
                                            {item?.accidentType}
                                        </div>
                                        <div className="text-center">
                                            {item?.date
                                                ? item?.date
                                                : t("Report.RDSection4.dateNotAvailable")}
                                        </div>
                                        <div
                                            className={`text-center font-semibold mt-2 ${
                                                item?.occurred
                                                    ? "text-green-500"
                                                    : "text-red-500"
                                            }`}
                                        >
                                            {item?.occurred
                                                ? t("Report.RDSection4.occurred")
                                                : t("Report.RDSection4.didNotOccur")}
                                        </div>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RDSection4;
