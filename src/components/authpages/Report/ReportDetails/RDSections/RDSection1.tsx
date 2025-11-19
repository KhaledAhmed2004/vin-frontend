import { useTranslations } from "next-intl";
import React, { FC, useState } from "react";

interface ICar_Details {
  car_details: any;
}

const RDSection1: FC<ICar_Details> = ({ car_details }) => {
  const t = useTranslations();
  const reportStatus = (car_details?.reportData?.success != "1" ? "Pending" : "Completed");
  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full bg-SPICED_CLAY_COLOR">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full min-h-[80vh] flex flex-col md:flex-row justify-center items-center p-5">
            {/* image */}
            <div className="w-full bg-gray-200 animate-pulse "></div>
            {/* Text */}
            <div className="w-full grid grid-cols-2 gap-10 text-PEACH_PUFF_COLOR">
              <div className="flex flex-col gap-5">
                <h1 className="text-base">
                  {t("Report.RDSection1.reportDate")}
                </h1>
                <h1 className="text-xl font-semibold">
                  {car_details?.reportData?.reportDate
                    ? new Intl.DateTimeFormat("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }).format(new Date(car_details.reportData.reportDate))
                    : "Date not available"}
                </h1>
              </div>
              <div className="flex flex-col gap-5">
                <h1 className="text-base">{t("Report.RDSection1.carModel")}</h1>
                <h1 className="text-xl font-semibold">
                  {car_details?.reportData?.data?.series_name}
                </h1>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="text-base">
                  {t("Report.RDSection1.vinNumber")}
                </h1>
                <h1 className="text-xl font-semibold">{car_details?.vin}</h1>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="text-base">{t("Report.RDSection1.status")}</h1>
                <h1
                  className={`text-xl font-semibold ${
                    reportStatus === "Pending" && "text-yellow-300"
                  } ${
                    reportStatus === "Completed" && "text-lime-300"
                  }`}
                >
                  {t(
                    `Report.RDSection1.statusValues.${reportStatus}`
                  )}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RDSection1;
