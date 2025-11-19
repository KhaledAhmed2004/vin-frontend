import { useTranslations } from "next-intl";
import React from "react";

const Card = ({ title, description }: any) => (
  <div className=" rounded-2xl bg-PEACH_PUFF_COLOR/20 h-32 w-80 shadow-md border-2 border-FIREBRICK_COLOR/50 flex justify-center  items-center flex-col gap-1">
    <h1 className="text-xl font-semibold ">{title}</h1>
    <p className=" text-center text-[16px] font-bold line-clamp-1">
      {description}
    </p>
  </div>
);

const PaidSection1 = ({ vehicleData, reportData }: any) => {
  const t = useTranslations();
  const d = new Date();
  const dateStr = vehicleData?.report_date || reportData?.createdAt;
  const dateObj = new Date(dateStr);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }); // "May 5, 2025"

  // Extract data from new structure
  const basicData = vehicleData?.basic || vehicleData;
  const vin = basicData?.vin || reportData?.vin;
  const vehicleName =
    basicData?.vehicle_identification?.series_name ||
    basicData?.series_name ||
    basicData?.name ||
    basicData?.vehicle_identification?.name;

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full bg-SPICED_CLAY_COLOR">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full min-h-[80vh] flex justify-center items-center flex-col p-5 text-PEACH_PUFF_COLOR">
            <div className="w-full md:w-3/6 mb-5 mt-20">
              <h1 className="font-semibold text-lg">
                {t("FreeVin.MSection1.ReportId")}:{" "}
                {vehicleData?.report_id || vehicleData?._id || reportData?._id}
              </h1>
            </div>
            <h2 className="text-2xl md:text-5xl text-center my-5 font-semibold">
              {t("FreeVin.MSection1.VehicleHistoryRecordsFound")}
            </h2>

            <div className="w-full flex flex-col md:flex-row justify-center items-center gap-10 my-5">
              <Card title={"VIN"} description={vin || "Not Available"} />
              <Card
                title={"Vehicle"}
                description={vehicleName || "Not Available"}
              />
              <Card title={"Report Date"} description={formattedDate} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection1;
