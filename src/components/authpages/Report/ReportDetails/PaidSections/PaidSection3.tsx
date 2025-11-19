import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useAppSelector } from "@/redux/hooks";
import { Check } from "lucide-react";

const PaidSection3 = ({ vehicleData, reportData }: any) => {
  const t = useTranslations();
  const locale = useLocale();
  const { user } = useAppSelector((state) => state.auth);

  // Extract data from new structure
  const basicData = vehicleData?.basic || vehicleData;
  const standardData = vehicleData?.standard;
  const premiumData = vehicleData?.premium;
  const hasBasicData = basicData;
  const hasStandardData =
    standardData &&
    (reportData?.plan === "standard" || reportData?.plan === "premium");
  const hasPremiumData = premiumData && reportData?.plan === "premium";

  // Helper function to safely render data that might be objects
  const renderSafeData = (data: any) => {
    // console.log("data", data);
    if (data === null || data === undefined) {
      // console.log("data is null or undefined");
      return "No records found";
    }

    if (typeof data === "string" || typeof data === "number") {
      // console.log("data is string or number");
      return data.toString();
    }

    if (typeof data === "boolean") {
      // console.log("data is boolean");
      return data ? "Yes" : "No";
    }

    if (typeof data === "object") {
      // Handle objects with code/meaning structure from OpenAI
      if (data.meaning) {
        // console.log("data is object with meaning");
        return data.meaning;
      }
      if (data.code && data.meaning) {
        // console.log("data is object with code and meaning");
        return `${data.code}: ${data.meaning}`;
      }
      if (data.explanation) {
        // console.log("data is object with explanation");
        return data.explanation;
      }

      // Handle arrays
      if (Array.isArray(data)) {
        // console.log("data is array");
        return data.join(", ");
      }

      // Handle other objects - try to extract meaningful info
      if (data.status || data.value || data.description) {
        // console.log("data is object with status, value or description");
        return data.status || data.value || data.description;
      }

      // Last resort - convert to readable string
      // console.log(
      //   "data is object with no meaning, code, explanation, status, value or description"
      // );
      return Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ");
    }

    return "No records found";
  };

  // Helper function to check if data indicates "No Data Found"
  const isNoDataFound = (data: any): boolean => {
    if (!data) return true;

    const dataStr = renderSafeData(data).toLowerCase();
    // console.log("dataStr", dataStr, data);
    return (
      dataStr.includes("no data found") ||
      dataStr.includes("not available") ||
      dataStr.includes("no records found") ||
      dataStr === "no" ||
      dataStr === "null" ||
      dataStr === "undefined"
    );
  };

  // Helper function to determine tick mark status for each item
  const getTickMarkStatus = (itemId: number) => {
    switch (itemId) {
      case 1: // Theft Records - Standard tier
        if (hasStandardData) {
          const theftData =
            standardData?.formatted_report?.vehicle_history_check?.theft?.flag ;
          return {
            show: true,
            hasData: theftData === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 2: // Water Damage - Premium tier
        if (hasStandardData) {
          const finalData = premiumData?.final;
          const waterDamage =
            standardData?.formatted_report?.vehicle_history_check?.flooded?.flag 
          return {
            show: true,
            hasData: waterDamage === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 3: // Fire Damage - Premium tier
        if (hasStandardData) {
          const finalData = premiumData?.final;
          const fireDamage =
            standardData?.formatted_report?.vehicle_history_check?.burnt?.flag 
          return {
            show: true,
            hasData: fireDamage === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 4: // Major Accident - Standard tier
        if (hasStandardData) {
          // This always shows "Check Insurance and Risk Analysis" so it has data
          const majorAccident = standardData?.formatted_report?.vehicle_history_check?.accident?.flag 
          return {
            show: true,
            hasData: majorAccident === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 5: // Taxi/Commercial Usage - Basic tier
        if (hasStandardData) {
          const taxiData =
            standardData?.formatted_report?.vehicle_history_check?.taxi?.flag 
          return {
            show: true,
            hasData: taxiData === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 6: // Commercial Vehicle - Basic tier
        if (hasStandardData) {
          const isCommercial =
            standardData?.formatted_report?.vehicle_history_check?.commercial?.flag 
          return {
            show: true,
            hasData: isCommercial === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 7: // Vehicle Condition Flags - Premium tier
        if (hasStandardData) {
          const conditionFlags =
            standardData?.formatted_report?.vehicle_history_check
              ?.parts_damage_check?.flag 
          // console.log("conditionFlags", conditionFlags);
          // console.log(
          //   "isNoDataFound(conditionFlags)",
          //   isNoDataFound(conditionFlags)
          // );

          return {
            show: true,
            hasData: conditionFlags === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 8: // Odometer Normal - Premium tier
        if (hasStandardData) {
          const finalData = premiumData?.final;
          const mileageNormal =
            standardData?.formatted_report?.vehicle_history_check?.odometer_check?.flag 
          return {
            show: true,
            hasData: mileageNormal === 1 ? true : false,
          };
        }
        return { show: false, hasData: false };

      case 9: // Vehicle Price - Basic tier
        if (hasBasicData) {
          const msrp =
            basicData?.market_information?.msrp ||
            basicData?.price ||
            standardData?.formatted_report?.vehicle_history_check
              ?.registration_info?.market_price?.value;
          return {
            show: true,
            hasData: msrp ? false : true,
          };
        }
        return { show: false, hasData: false };

      default:
        return { show: false, hasData: false };
    }
  };

  const cardItems = [
    {
      id: 1,
      icon: "/assets/report/ps1.png",
      title: t("FreeVin.MSection5.listData1.title"),
      description: "No records found",
    },
    {
      id: 2,
      icon: "/assets/report/ps2.png",
      title: t("FreeVin.MSection5.listData2.title"),
      description: "No records found",
    },
    {
      id: 3,
      icon: "/assets/report/ps3.png",
      title: t("FreeVin.MSection5.listData3.title"),
      description: "No records found",
    },
    {
      id: 4,
      icon: "/assets/report/ps4.png",
      title: t("FreeVin.MSection5.listData4.title"),
      description: "No records found",
    },
    {
      id: 5,
      icon: "/assets/report/ps5.png",
      title: t("FreeVin.MSection5.listData5.title"),
      description: "No records found",
    },
    {
      id: 6,
      icon: "/assets/report/ps6.png",
      title: t("FreeVin.MSection5.listData6.title"),
      description: "No records found",
    },
    {
      id: 7,
      icon: "/assets/report/ps7.png",
      title: t("FreeVin.MSection5.listData7.title"),
      description: "No records found",
    },
    {
      id: 8,
      icon: "/assets/report/ps8.png",
      title: t("FreeVin.MSection5.listData8.title"),
      description: "No records found",
    },
    {
      id: 9,
      icon: "/assets/report/ps9.png",
      title: t("FreeVin.MSection5.listData9.title"),
      description: "Vehicle Price",
    },
  ];

  const showDetails = (item: any) => {
    if (item?.id === 1) {
      // Theft Records
      if (hasStandardData) {
        // console.log("theftdata", standardData?.accident_analysis?.major_accident_indicators?.theft);
        const theftData = standardData?.formatted_report?.vehicle_history_check?.theft?.status || "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(theftData)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 2) {
      // Water Damage
      if (hasStandardData) {
        const finalData = premiumData?.final;
        const waterDamage =
          standardData?.formatted_report?.vehicle_history_check?.flooded?.status ||
          finalData?.vehicle_condition_flags?.water_damage?.value ||
          finalData?.vehicle_condition_flags?.flooded?.value ||
          finalData?.vehicle_condition_flags?.water_damage ||
          finalData?.vehicle_condition_flags?.flooded ||
          "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(waterDamage)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(waterDamage)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 3) {
      // Fire Damage
      if (hasStandardData) {
        const finalData = premiumData?.final;
        const fireDamage =
          standardData?.formatted_report?.vehicle_history_check?.burnt?.status ||
          finalData?.vehicle_condition_flags?.fire_damage?.value ||
          finalData?.vehicle_condition_flags?.fire?.value ||
          finalData?.vehicle_condition_flags?.fire_damage ||
          finalData?.vehicle_condition_flags?.fire ||
          "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(fireDamage)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(fireDamage)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 4) {
      // Major Accident
      if (hasStandardData) {
        const majorAccident = standardData?.formatted_report?.vehicle_history_check?.accident?.status || "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(majorAccident)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(majorAccident)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 5) {
      // taxi
      if (hasStandardData) {
        const taxi =
          standardData?.formatted_report?.vehicle_history_check?.taxi?.status ||
          "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(taxi)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(taxi)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className="text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 6) {
      // Commercial Vehicle
      if (hasStandardData) {
        const isCommercial =
          standardData?.formatted_report?.vehicle_history_check?.commercial?.status ||
          "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(isCommercial)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(isCommercial)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className="text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 7) {
      // Vehicle Condition Flags
      if (hasStandardData) {
        const conditionFlags =
          standardData?.formatted_report?.vehicle_history_check
            ?.parts_damage_check?.status;
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(conditionFlags)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(conditionFlags)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className="text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 8) {
      // Odometer Normal
      if (hasStandardData) {
        const finalData = premiumData?.final;
        const mileageNormal =
          standardData?.formatted_report?.vehicle_history_check?.odometer_check?.status ||
          standardData?.formatted_report?.vehicle_history_check?.odometer_check
            ?.status ||
          finalData?.vehicle_condition_flags?.mileage_normal?.value ||
          finalData?.vehicle_condition_flags?.kilometer_normal?.value ||
          finalData?.vehicle_condition_flags?.odometer?.value ||
          finalData?.vehicle_condition_flags?.mileage_normal ||
          finalData?.vehicle_condition_flags?.kilometer_normal ||
          finalData?.vehicle_condition_flags?.odometer ||
          "No records found";
        return (
          <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
            {renderSafeData(mileageNormal)?.toLowerCase() === "no"
              ? "No records found"
              : renderSafeData(mileageNormal)}
          </p>
        );
      }
      return (
        <Link
          href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
            user?.email || reportData?.email
          }&plan=standard`}
          className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
        >
          {"Standard Report Only"}
        </Link>
      );
    }

    if (item?.id === 9) {
      // Vehicle Price
      const msrp =
        basicData?.market_information?.msrp ||
        basicData?.price ||
        standardData?.formatted_report?.vehicle_history_check?.registration_info
          ?.market_price?.value;
      const originalCny =
        basicData?.market_information?.msrp_original_cny ||
        basicData?.price_original_cny;

      return (
        <p className=" text-[16px] p-2 font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
          {msrp ? `${msrp} CNY` : "No records found"}
          <br />
          {originalCny ? `¥${originalCny} CNY` : ""}
        </p>
      );
    }

    return (
      <p className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700  duration-200">
        No records found
      </p>
    );
  };

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5">
            <div className="w-full h-full grid grid-cols-1 md:grid-cols-3 justify-items-center gap-10 my-10">
              {cardItems?.map((item, index) => {
                const tickStatus = getTickMarkStatus(item.id);

                return (
                  <div
                    key={index}
                    className="w-full flex flex-col gap-5 py-4 rounded-md border hover:border-FIREBRICK_COLOR shadow-xl bg-white justify-center items-center text-black relative"
                  >
                    {/* Tick mark at top-middle */}
                    {tickStatus.show && (
                      <div
                        className={`absolute top-3 left-[46%] transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center ${
                          tickStatus.hasData
                            ? "bg-yellow-500" // Yellow for data found
                            : "bg-green-500" // Green for no data found
                        }`}
                      >
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}

                    <div className=" mt-10 flex flex-col  items-center gap-5 p-2">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={64}
                        height={64}
                        className="w-16 h-16 object-contain"
                        unoptimized
                      />
                      <h2 className="text-2xl text-black text-center font-semibold">
                        {item.title}
                      </h2>
                    </div>
                    <div className="w-full border border-FIREBRICK_COLOR/20 "></div>
                    {showDetails(item)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection3;
