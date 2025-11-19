import { useTranslations } from "next-intl";
import React, { FC } from "react";

interface ICar_Details {
  car_details: any;
}

const RDSection3: FC<ICar_Details> = ({ car_details }) => {
  const t = useTranslations();
  const { carSpecifications } = car_details;

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full p-5 bg-SPICED_CLAY_COLOR text-PEACH_PUFF_COLOR text-3xl font-semibold text-center">
          {t("Report.RDSection3.carSpecificationsTitle")}
        </div>

        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5">
            <div className="border border-t-4 rounded-md border-FIREBRICK_COLOR p-5 w-full">
              <div className="w-full flex flex-col space-y-4">
                <div className="flex justify-between text-xl">
                  <span className="font-bold">
                    {t("Report.RDSection3.engine")}
                  </span>
                  <span>
                    {carSpecifications?.reportData?.data?.engine_model ? carSpecifications?.reportData?.data?.engine_model : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between text-xl">
                  <span className="font-bold">
                    {t("Report.RDSection3.transmission")}
                  </span>
                  <span>{carSpecifications?.transmission}</span>
                </div>
                <div className="flex justify-between text-xl">
                  <span className="font-bold">
                    {t("Report.RDSection3.fuelType")}
                  </span>
                  <span>{carSpecifications?.fuelType}</span>
                </div>
                <div className="flex justify-between text-xl">
                  <span className="font-bold">
                    {t("Report.RDSection3.mileage")}
                  </span>
                  <span>{carSpecifications?.mileage}</span>
                </div>
                <div className="flex justify-between text-xl">
                  <span className="font-bold">
                    {t("Report.RDSection3.bodyStyle")}
                  </span>
                  <span>{carSpecifications?.bodyStyle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RDSection3;
