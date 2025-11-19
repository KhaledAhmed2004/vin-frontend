import { useTranslations } from "next-intl";
import React, { FC } from "react";


interface ICar_Details {
    car_details: any;
}

const RDSection2: FC<ICar_Details> = ({ car_details }) => {
    const t  = useTranslations();

    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full p-5">
                        <div className="border border-t-4 rounded-md border-FIREBRICK_COLOR p-5 w-full my-10">
                            <div className="w-full flex justify-between">
                                <h1 className="w-full text-center text-3xl font-semibold mb-10 text-LIGHT_GRAY_COLOR">
                                    {t("Report.RDSection2.carDetailsTitle")}
                                </h1>
                            </div>

                            <div className="w-full grid grid-cols-2 gap-10 mt-5">
                                <div className="flex flex-col gap-2">
                                    <h1 className="text-base">
                                        {t("Report.RDSection2.make")}
                                    </h1>
                                    <h1 className="text-xl font-semibold">
                                        {car_details?.reportData?.data?.manufacturer}
                                    </h1>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h1 className="text-base">
                                        {t("Report.RDSection2.model")}
                                    </h1>
                                    <h1 className="text-xl font-semibold">
                                        {car_details?.reportData?.data?.series_name}
                                    </h1>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <h1 className="text-base">
                                        {t("Report.RDSection2.year")}
                                    </h1>
                                    <h1 className="text-xl font-semibold">
                                        {car_details?.reportData?.data?.year}
                                    </h1>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <h1 className="text-base">
                                        {t("Report.RDSection2.color")}
                                    </h1>
                                    <h1 className="text-xl font-semibold">
                                        {car_details.reportData?.data?.color ? car_details.reportData?.data?.color : "N/A"}
                                    </h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RDSection2;
