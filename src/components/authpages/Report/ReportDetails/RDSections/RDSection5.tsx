import { useTranslations } from "next-intl";
import React, { FC } from "react";

import {
    FaOilCan,
    FaCarBattery,
    FaTools,
    FaFilter,
    FaPlug,
    FaAlignCenter,
    FaCarCrash,
    FaTired,
} from "react-icons/fa";
import { MdWarning } from "react-icons/md";

interface ICar_Details {
    car_details: any;
}

const RDSection5: FC<ICar_Details> = ({ car_details }) => {
    const  t  = useTranslations();

    const getIcon = (serviceType: string) => {
        switch (serviceType) {
            case "Oil change":
                return <FaOilCan />;
            case "Tire rotation":
                return <FaTired />;
            case "Brake pad replacement":
                return <MdWarning />;
            case "Battery replacement":
                return <FaCarBattery />;
            case "Transmission fluid change":
                return <FaTools />;
            case "Coolant flush":
                return <FaFilter />;
            case "Air filter replacement":
                return <FaFilter />;
            case "Spark plug replacement":
                return <FaPlug />;
            case "Timing belt replacement":
                return <FaTools />;
            case "Wheel alignment":
                return <FaAlignCenter />;
            default:
                return <FaCarCrash />;
        }
    };

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full p-5 bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR text-3xl font-semibold text-center">
                    {t("Report.RDSection5.title")}
                </div>

                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full flex flex-wrap justify-center gap-10 my-10 p-5">
                        {car_details?.maintenanceReports?.map(
                            (report: any, index: number) => (
                                <div
                                    className="w-full md:w-[300px] p-5 rounded-md border border-t-4 border-FIREBRICK_COLOR"
                                    key={index}
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="text-4xl mb-3 text-FIREBRICK_COLOR">
                                            {getIcon(report?.serviceType)}
                                        </div>
                                        <div className="text-center font-bold my-5 text-xl">
                                            {report?.serviceType}
                                        </div>
                                        <div className="text-center">
                                            {report?.date
                                                ? report?.date
                                                : t("Report?.RDSection5.dateNotAvailable")}
                                        </div>
                                        <div
                                            className={`text-center mt-2 font-bold ${
                                                report?.performed
                                                    ? "text-green-500"
                                                    : "text-red-500"
                                            }`}
                                        >
                                            {report?.performed
                                                ? t("Report.RDSection5.performed")
                                                : t("Report.RDSection5.notPerformed")}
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

export default RDSection5;
