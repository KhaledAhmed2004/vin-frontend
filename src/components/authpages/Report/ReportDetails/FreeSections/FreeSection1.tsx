import { useTranslations } from "next-intl";
import React from "react";

const Card = ({ title, description }: any) => (
    <div className="p-3 rounded-2xl bg-PEACH_PUFF_COLOR/20 h-32 w-80 shadow-md border-2 border-FIREBRICK_COLOR/50 flex justify-center  items-center flex-col gap-3">
        <h1 className="text-xl font-semibold ">{title}</h1>
        <p className=" text-2xl font-bold line-clamp-1">{description}</p>
    </div>
);

const FreeSection1 = ({ vehicleData, reportID }: any) => {
    const t = useTranslations();
    const d = new Date();
    const newDate =vehicleData?.reportDate
      ? new Intl.DateTimeFormat("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(new Date(vehicleData?.reportDate))
        : "Date not available";
    return (
        <section className="w-full h-full relative">
            <div className="w-full h-full bg-SPICED_CLAY_COLOR">
                <div className="w-full h-full max-w-[1400px] mx-auto">
                    <div className="w-full h-full min-h-[80vh] flex justify-center items-center flex-col p-5 text-PEACH_PUFF_COLOR">
                        <div className="w-full md:w-3/6 mb-5 mt-20">
                            <h1 className="font-semibold text-lg">
                              {t("FreeVin.MSection1.ReportId")}: {reportID}
                            </h1>
                        </div>
                        <h2 className="text-2xl md:text-5xl text-center my-5 font-semibold">
                        {t("FreeVin.MSection1.VehicleHistoryRecordsFound")}
                        </h2>

                        <div className="w-full flex flex-col md:flex-row justify-center items-center gap-10 my-5">
                            <Card title={"VIN"} description={vehicleData?.data?.vin} />
                            <Card
                                title={"Vehicle"}
                                description={vehicleData?.data?.name}
                            />

                            <Card title={"Report Date"} description={newDate} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FreeSection1;
