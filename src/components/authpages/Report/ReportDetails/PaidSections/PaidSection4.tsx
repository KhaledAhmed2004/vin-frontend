import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

// Helper function to safely render data that might be objects
const renderSafeData = (data: any) => {
  if (data === null || data === undefined) {
    return "--";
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

  return "--";
};

const ListItem = ({
  title,
  description,
  locale,
  requiresUpgrade,
  upgradeLink,
}: {
  title: string;
  description: string | any;
  locale: string;
  requiresUpgrade?: boolean;
  upgradeLink?: string;
}) => (
  <div className="w-full py-3 border-b font-semibold border-FIREBRICK_COLOR/40 flex items-center text-gray-950 justify-between gap-5">
    <h4 className="capitalize">{title}</h4>
    {requiresUpgrade ? (
      <Link
        href={upgradeLink || `/${locale}/pricing`}
        className="line-clamp-1 font-semibold text-FIREBRICK_COLOR hover:text-red-700 hover:text-[17px] duration-200"
      >
        {renderSafeData(description)}
      </Link>
    ) : (
      <p className="line-clamp-1">
        {description === "" || description === null || description === undefined
          ? "No Data Found"
          : renderSafeData(description)}
      </p>
    )}
  </div>
);

const PaidSection4 = ({ vehicleData, reportData }: any) => {
  const t = useTranslations();
  const locale = useLocale();

  // Extract data from new structure
  const basicData = vehicleData?.basic || vehicleData;
  const standardData = vehicleData?.standard;
  // console.log("basicData", basicData);
  // console.log("standardData", standardData);
  const hasBasicData = basicData;
  const hasStandardData =
    standardData &&
    (reportData?.plan === "standard" || reportData?.plan === "premium");

  const getDescription = (
    field: string,
    fallback: string = "--",
    requiresStandard: boolean = false
  ) => {
    // if (requiresStandard && !hasStandardData) {
    //   return {
    //     value: "Standard Report Only",
    //     requiresUpgrade: true,
    //     upgradeLink: `/${locale}/select-plan?vin=${reportData?.vin}&email=${reportData?.email}&plan=standard`,
    //   };
    // }

    const data = requiresStandard ? standardData : basicData;
    const value =
      field.split(".").reduce((obj, key) => obj?.[key], data) || fallback;
    return { value, requiresUpgrade: false };
  };

  const listItems = [
    {
      title: t("FreeVin.MSection2.listData1.title"),
      value:
        basicData?.color ||
        (standardData?.formatted_report?.vehicle_history_check?.vehicle_overview
          ?.color?.value === "No records found"
          ? "--"
          : standardData?.formatted_report?.vehicle_history_check
              ?.vehicle_overview?.color?.value) ||
        "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData2.title"),
      value:
        basicData?.manufacturer ||
        (standardData?.formatted_report?.vehicle_history_check?.vehicle_overview
          ?.manufacturer?.value === "No records found"
          ? "--"
          : standardData?.formatted_report?.vehicle_history_check
              ?.vehicle_overview?.manufacturer?.value) ||
        "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData3.title"),
      value: basicData?.gearbox || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData4.title"),
      value: "China",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData5.title"),
      value: basicData?.brand_name || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData6.title"),
      value: basicData?.series_name || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData7.title"),
      value: basicData?.zws || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData8.title"),
      value: basicData?.sale_state || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData9.title"),
      value: basicData?.year || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData10.title"),
      value: reportData?.vin || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData11.title"),
      value: basicData?.name || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData12.title"),
      value: basicData?.price || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData13.title"),
      value: standardData?.formatted_report?.vehicle_history_check?.registration_info?.market_price?.value || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData14.title"),
      value: basicData?.power_type || standardData?.formatted_report?.vehicle_history_check?.vehicle_overview?.fuel_type?.value || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData15.title"),
      value: basicData?.nedczhyh || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData16.title"),
      value: basicData?.rlxs || "--",
      requiresUpgrade: false,
    },
    {
      title: "Fuel Grade",
      value: basicData?.ryxh || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData17.title"),
      value: basicData?.effluent_standard || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData18.title"),
      value: basicData?.version || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData19.title"),
      value: basicData?.market_date || (standardData?.formatted_report?.vehicle_history_check?.registration_info?.initial_registration_date?.value?.toString() === "No records found" ? "--": standardData?.formatted_report?.vehicle_history_check?.registration_info?.initial_registration_date?.value?.toString()),
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData20.title"),
      value: basicData?.stop_date || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData21.title"),
      value: basicData?.engine_model || "--",
      requiresUpgrade: false,
    },

    {
      title: t("FreeVin.MSection2.listData22.title"),
      value: basicData?.displacement || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData23.title"),
      value: basicData?.driven_type || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData24.title"),
      value: basicData?.cms || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData25.title"),
      value: basicData?.zdgl || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData26.title"),
      value: basicData?.wheelbase || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData27.title"),
      value: basicData?.axes_number || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData28.title"),
      value: `Length: ${basicData?.length || "-"} mm, Width: ${basicData?.width || "-"} mm, Height: ${basicData?.high || "-"} mm` || (basicData?.specifications?.dimensions
        ? `Length: ${
            basicData.specifications.dimensions.length || "-"
          } mm, Width: ${
            basicData.specifications.dimensions.width || "-"
          } mm, Height: ${basicData.specifications.dimensions.height || "-"} mm`
        : basicData?.dimensions
        ? `Length: ${basicData.dimensions.length || "-"} mm, Width: ${
            basicData.dimensions.width || "-"
          } mm, Height: ${basicData.dimensions.height || "-"} mm`
        : "--"),
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData29.title"),
      value: basicData?.trackfront || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData30.title"),
      value: basicData?.trackrear || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData31.title"),
      value: basicData?.full_weight || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData32.title"),
      value: basicData?.full_weight_max || "--",
      requiresUpgrade: false,
    },
    {
      title: t("FreeVin.MSection2.listData33.title"),
      value: basicData?.scale || "--",
      requiresUpgrade: false,
    },
    {
      title: "Chassis Number",
      value: basicData?.chassis_number || standardData?.formatted_report?.vehicle_history_check?.vehicle_overview?.engine_number?.value || "--",
      requiresUpgrade: false,
    },
    {
      title: "Front Tyre Size",
      value: basicData?.front_tyre_size || "--",
      requiresUpgrade: false,
    },
    {
      title: "Rear Tyre Size",
      value: basicData?.rear_tyre_size || "--",
      requiresUpgrade: false,
    },
    {
      title: "Body Structure",
      value: basicData?.csjg || "--",
      requiresUpgrade: false,
    },
    {
      title: "Body Type",
      value: basicData?.body_type || "--",
      requiresUpgrade: false,
    },
    {
      title: "Front break type",
      value: basicData?.front_brake_type || "--",
      requiresUpgrade: false,
    },
    {
      title: "Rear break type",
      value: basicData?.rear_brake_type || "--",
      requiresUpgrade: false,
    },
    {
      title: "Parking break type",
      value: basicData?.parking_brake_type || "--",
      requiresUpgrade: false,
    },
    
    
  ];

  const halfLength = Math.ceil((listItems.length ) / 2);
  const firstPart = listItems.slice(0, halfLength);
  const secondPart = listItems.slice(halfLength);

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5 flex flex-col text-gray-950">
            <div className="my-5 flex items-center gap-5">
              <h3 className="font-semibold text-2xl">
                {t("FreeVin.MSection2.SpecsAndDetails")}
              </h3>
              <Image
                src={"/assets/report/sd1.png"}
                alt="chinavehiclereport"
                height={500}
                width={500}
                quality={100}
                className="h-10 w-auto "
              />
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 my-10">
              <div className="w-full">
                {firstPart.map((item, index) => (
                  <ListItem
                    key={index}
                    title={item.title}
                    description={item.value}
                    locale={locale}
                    requiresUpgrade={item.requiresUpgrade}
                    // upgradeLink={item.upgradeLink}
                  />
                ))}
              </div>
              <div className="w-full">
                {secondPart.map((item, index) => (
                  <ListItem
                    key={index}
                    title={item.title}
                    description={item.value}
                    locale={locale}
                    requiresUpgrade={item.requiresUpgrade}
                    // upgradeLink={item.upgradeLink}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection4;
