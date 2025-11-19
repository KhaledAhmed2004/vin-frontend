import { useAppSelector } from "@/redux/hooks";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Check } from "lucide-react";

const PaidSection2 = ({ vehicleData, reportData }: any) => {
  // List data
  const t = useTranslations();
  const locale = useLocale();
  const { user } = useAppSelector((state) => state.auth);

  // Extract data from new structure
  const standardData = vehicleData?.standard;
  const premiumData = vehicleData?.premium;
  const hasStandardData =
    standardData &&
    (reportData?.plan === "standard" || reportData?.plan === "premium");
  const hasPremiumData = premiumData && reportData?.plan === "premium";

  // Helper function to safely render data that might be objects
  const renderSafeData = (data: any) => {
    if (data === null || data === undefined) {
      return "No records found";
    }

    if (typeof data === "string" || typeof data === "number") {
      return data.toString();
    }

    if (typeof data === "boolean") {
      return data ? "Yes" : "No";
    }

    if (typeof data === "object") {
      // Handle objects with code/meaning structure from OpenAI
      if (data.meaning) {
        return data.meaning;
      }
      if (data.code && data.meaning) {
        return `${data.code}: ${data.meaning}`;
      }
      if (data.explanation) {
        return data.explanation;
      }

      // Handle arrays
      if (Array.isArray(data)) {
        return data.join(", ");
      }

      // Handle other objects - try to extract meaningful info
      if (data.status || data.value || data.description) {
        return data.status || data.value || data.description;
      }

      // Last resort - convert to readable string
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
    return (
      dataStr.includes("No data found") ||
      dataStr.includes("No records found") ||
      dataStr.includes("No Data Found") ||
      dataStr.includes("not available") ||
      dataStr === "null" ||
      dataStr === "undefined"
    );
  };

  // Helper function to determine tick mark status for each item
  const getTickMarkStatus = (itemId: number) => {
    switch (itemId) {
      // case 1: // Maintenance Records - Premium tier
      //   if (hasPremiumData) {
      //     const finalData = premiumData?.final;
      //     const initialData = premiumData?.initial;
      //     const value =
      //       finalData?.maintenance_summary?.total_records_found ||
      //       initialData?.maintenance_order?.status;
      //     return {
      //       show: true,
      //       hasData:
      //         !isNoDataFound(value) && reportData?.status !== "processing",
      //     };
      //   }
      //   return { show: false, hasData: false };

      case 2: // Risk Assessment - Standard tier
        if (hasStandardData) {
          const value =standardData?.accident_analysis?.risk_assessment?.risk_level ;
          return {
            show: true,
            hasData: !isNoDataFound(value),
          };
        }
        return { show: false, hasData: false };

      case 3: // Total Records - Premium tier
        if (hasPremiumData) {
          const finalData = premiumData?.final;
          const value =
            finalData?.maintenance_summary?.total_service_visits ||
            finalData?.maintenance_summary?.total_records_found;
          return {
            show: true,
            hasData: !isNoDataFound(value),
          };
        }
        return { show: false, hasData: false };

      default:
        return { show: false, hasData: false };
    }
  };

  const listData = [
    // {
    //   id: 1,
    //   icon: "/assets/report/is1.png",
    //   title: t("FreeVin.MSection4.listData1.title"),
    // },
    {
      id: 2,
      icon: "/assets/report/is2.png",
      title: t("FreeVin.MSection4.listData2.title"),
    },
    {
      id: 3,
      icon: "/assets/report/is6.png",
      title: t("FreeVin.MSection4.listData3.title"),
    },
  ];

  const getItemValue = (itemId: number) => {
    switch (itemId) {
      // case 1: // Maintenance Records
      //   if (hasPremiumData) {
      //     if (reportData?.status === "processing") {
      //       return "Processing...";
      //     }
      //     const finalData = premiumData?.final;
      //     const initialData = premiumData?.initial;
      //     const value =
      //       finalData?.maintenance_summary?.total_records_found ||
      //       initialData?.maintenance_order?.status ||
      //       "No records found";
      //     return renderSafeData(value);
      //   }
      //   return "Premium Report Only";

      case 2: // Risk Assessment
        if (hasStandardData) {
          const value =
            standardData?.accident_analysis?.risk_assessment?.risk_level ||
            standardData?.risk_assessment ||
            "No records found";
          return renderSafeData(value);
        }
        return "Standard Report Only";

      case 3: // Total Records
        if (hasPremiumData) {
          const finalData = premiumData?.final;
          const value =
            finalData?.maintenance_summary?.total_service_visits ||
            finalData?.maintenance_summary?.total_records_found ||
            "No records found";
          return renderSafeData(value);
        }
        return "Premium Report Only";

      default:
        return "No records found";
    }
  };

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5 grid grid-cols-1 md:grid-cols-2 justify-items-center items-center gap-10 my-10">
            {listData?.map((item, index) => {
              const tickStatus = getTickMarkStatus(item.id);

              return (
                <div
                  key={index}
                  className="w-full flex flex-col md:flex-row gap-5 p-4 rounded-md border border-SPICED_CLAY_COLOR shadow-md bg-white justify-between items-center text-black relative"
                >
                  {/* Tick mark at left side */}
                  {tickStatus.show && (
                    <div
                      className={`absolute left-3 top-7 transform -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center ${
                        tickStatus.hasData
                          ? "bg-yellow-500" // Yellow for data found
                          : "bg-green-500" // Green for no data found
                      }`}
                    >
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}

                  <div className=" ml-12 flex flex-col md:flex-row items-center gap-5">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={56}
                      height={56}
                      className="w-14 h-14 object-contain"
                      unoptimized
                    />
                    <h2 className="text-xl text-LIGHT_GRAY_COLOR">
                      {item.title}
                    </h2>
                  </div>

                  {/* Show data or upgrade link based on plan */}
                  {(item.id === 1 && hasPremiumData) ||
                  (item.id === 2 && hasStandardData) ||
                  (item.id === 3 && hasPremiumData) ? (
                    <p className=" text-xl font-semibold text-FIREBRICK_COLOR ">
                      {getItemValue(item.id)}
                    </p>
                  ) : (
                    <Link
                      href={`/${locale}/select-plan?vin=${
                        reportData?.vin
                      }&email=${user?.email || reportData?.email}&plan=${
                        item.id === 2 ? "standard" : "premium"
                      }`}
                      className=" text-xl font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[22px] duration-200"
                    >
                      {item.id === 2
                        ? "Standard Report Only"
                        : "Premium Report Only"}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection2;
