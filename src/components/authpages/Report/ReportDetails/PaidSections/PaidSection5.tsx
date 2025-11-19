import { useAppSelector } from "@/redux/hooks";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PaidSection5 = ({ vehicleData, reportData }: any) => {
  const t = useTranslations();
  const { user } = useAppSelector((state) => state.auth);
  const locale = useLocale();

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

  // Extract data from new structure
  const premiumData = vehicleData?.premium;
  const hasPremiumData = premiumData && reportData?.plan === "premium";
  const isProcessing = reportData?.status === "processing";

  // Get maintenance records from final data
  const maintenanceRecords = premiumData?.final?.maintenance_records || [];

  const headers = [
    t("FreeVin.MSection6.headers.date"),
    t("FreeVin.MSection6.headers.mileage"),
    t("FreeVin.MSection6.headers.maintenanceType"),
    t("FreeVin.MSection6.headers.description"),
    t("FreeVin.MSection6.headers.materials"),
  ];

  const renderMaintenanceTable = () => {
    if (!hasPremiumData) {
      // Show upgrade message for non-premium users
      const rows = Array(3).fill(Array(5).fill("Premium Report Only"));
      return (
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`${
                rowIndex % 2 === 0 ? " bg-white" : "bg-PEACH_PUFF_COLOR/40"
              } text-center`}
            >
              {row.map((cell: string, cellIndex: number) => (
                <td
                  key={cellIndex}
                  className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20"
                >
                  <Link
                    href={`/${locale}/select-plan?vin=${
                      reportData?.vin
                    }&email=${user?.email || reportData?.email}&plan=premium`}
                    className="font-semibold text-FIREBRICK_COLOR hover:text-red-800"
                  >
                    Premium Only
                  </Link>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      );
    }

    if (isProcessing) {
      // Show processing message
      return (
        <tbody>
          <tr className="text-center">
            <td
              colSpan={5}
              className="py-8 px-4 font-semibold border border-FIREBRICK_COLOR/20"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-FIREBRICK_COLOR"></div>
                <p>
                  Maintenance records are being processed. You will receive an
                  email when ready.
                </p>
              </div>
            </td>
          </tr>
        </tbody>
      );
    }

    if (!maintenanceRecords || maintenanceRecords.length === 0) {
      // Show no data message
      return (
        <tbody>
          <tr className="text-center">
            <td
              colSpan={5}
              className="py-8 px-4 font-semibold border border-FIREBRICK_COLOR/20"
            >
              No maintenance records found for this vehicle.
            </td>
          </tr>
        </tbody>
      );
    }

    // Show actual maintenance records
    return (
      <tbody>
        {maintenanceRecords.map((record: any, rowIndex: number) => (
          <tr
            key={rowIndex}
            className={`${
              rowIndex % 2 === 0 ? " bg-white" : "bg-PEACH_PUFF_COLOR/40"
            } text-center`}
          >
            <td className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20">
              {(() => {
                const rawDate = record.service_date || record.maintain_dateline;

                if (!rawDate) return "--";

                // Check if it's a Unix timestamp (10+ digit number)
                const isTimestamp = /^\d{10,}$/.test(rawDate);

                // Try converting to Date object
                const dateObj = isTimestamp
                  ? new Date(Number(rawDate) * 1000)
                  : new Date(rawDate);

                // Validate the date
                if (isNaN(dateObj.getTime())) return "--";

                // Format as YYYY-MM-DD
                return dateObj.toISOString().split("T")[0];
              })()}
            </td>
            <td className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20">
              {renderSafeData(
                record?.service_mileage || record?.kilomete || record?.kilometer
              )}{" "}
              km
            </td>
            <td className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20">
              {renderSafeData(record?.service_type || record?.maintain_type)}
            </td>
            <td className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20">
              {renderSafeData(record?.service_description || record?.content)}
            </td>
            <td className="py-4 px-4 font-semibold border border-FIREBRICK_COLOR/20">
              {renderSafeData(
                record?.parts_materials ||
                  record?.material ||
                  record?.materials ||
                  record?.meterial
              )}
            </td>
          </tr>
        ))}
      </tbody>
    );
  };

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5">
            <div className="w-full h-full flex flex-col my-5">
              <div className="my-5 flex items-center gap-5">
                <Image
                  src={"/assets/report/cm1.png"}
                  alt="chinavehiclereport"
                  height={500}
                  width={500}
                  quality={100}
                  className="h-10 w-auto "
                />
                <h3 className="font-semibold text-2xl">
                  Car Maintenance Records
                </h3>
                {hasPremiumData && !isProcessing && (
                  <span className="ml-2 text-sm text-gray-600">
                    ({maintenanceRecords.length} records found)
                  </span>
                )}
              </div>

              <div className="w-full h-full">
                <table className="min-w-full bg-white">
                  <thead>
                    <tr>
                      {headers.map((header, index) => (
                        <th
                          key={index}
                          className={` py-4 px-4 border-b bg-PEACH_PUFF_COLOR `}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {renderMaintenanceTable()}
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection5;
