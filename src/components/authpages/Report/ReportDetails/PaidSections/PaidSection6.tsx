import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useAppSelector } from "@/redux/hooks";

const PaidSection6 = ({ vehicleData, reportData }: any) => {
  const t = useTranslations();
  const locale = useLocale();
  const { user } = useAppSelector((state) => state.auth);

  // Extract data from new structure
  const basicData = vehicleData?.basic || vehicleData;
  const standardData = vehicleData?.standard;
  const hasStandardData =
    standardData &&
    (reportData?.plan === "standard" || reportData?.plan === "premium");

  // Helper function to safely render data that might be objects
  const renderSafeData = (data: any) => {
    if (data === null || data === undefined) {
      return "--";
    }
    if (data === "0") {
      return "No";
    }
    if (data === "1") {
      return "Yes";
    }

    if (typeof data === "string" || typeof data === "number") {
      return data.toString();
    }

    if (typeof data === "boolean") {
      return data ? "Yes" : "No";
    }

    if (typeof data === "object") {
      // Handle objects with raw/count structure from OpenAI
      if (data.raw !== undefined && data.count !== undefined) {
        return data.count || data.raw || 0;
      }

      // Handle objects with code/meaning structure from OpenAI
      if (data.meaning) {
        return data.meaning;
      }
      if (data.code && data.meaning) {
        return data.meaning; // Use only the meaning, not the code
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

      // For accident indicators, parse the format A:0,B:0,C:0,D:0
      if (
        typeof data === "string" &&
        data.includes(":") &&
        data.includes(",")
      ) {
        const parts = data.split(",");
        const results = [];
        for (const part of parts) {
          if (part.includes(":")) {
            const [code, value] = part.split(":");
            if (value === "0") {
              if (code.trim() === "A") results.push("No collision");
              if (code.trim() === "B") results.push("No fire damage");
              if (code.trim() === "C") results.push("No water damage");
              if (code.trim() === "D") results.push("No theft");
            } else {
              if (code.trim() === "A") results.push("Collision detected");
              if (code.trim() === "B") results.push("Fire damage detected");
              if (code.trim() === "C") results.push("Water damage detected");
              if (code.trim() === "D") results.push("Theft detected");
            }
          }
        }
        return results.length > 0 ? results.join(", ") : "No major accidents";
      }

      // Last resort - don't stringify objects
      return "Data available";
    }

    return "--";
  };

  // Helper function to safely extract numeric values
  const extractNumericValue = (data: any): number => {
    if (data === null || data === undefined) {
      return 0;
    }

    if (typeof data === "number") {
      return data;
    }

    if (typeof data === "string") {
      const parsed = parseInt(data, 10);
      return isNaN(parsed) ? 0 : parsed;
    }

    if (typeof data === "object") {
      // Handle {raw, count} structure
      if (data.raw !== undefined && data.count !== undefined) {
        return typeof data.count === "number"
          ? data.count
          : typeof data.raw === "number"
          ? data.raw
          : 0;
      }

      // Handle other object structures
      if (data.value !== undefined) {
        return typeof data.value === "number" ? data.value : 0;
      }
    }

    return 0;
  };

  // Parse major accidents with proper meaning extraction
  const getMajorAccidentsAnalysis = () => {
    if (!hasStandardData) return "Standard Report Only";

    const accidents =
      standardData?.accident_analysis?.major_accident_indicators ||
      standardData?.major_accident;

    if (!accidents) return "No major accidents";

    // If it's an object with specific accident types, extract them
    if (typeof accidents === "object" && !accidents.meaning) {
      const accidentTypes = [];

      // Check for collision
      if (
        accidents.collision &&
        accidents?.collision?.value &&
        accidents?.collision?.value !== 0
      ) {
        accidentTypes.push("Collision");
      }

      // Check for fire/self-ignition
      if (
        accidents.fire_self_ignition &&
        accidents?.fire_self_ignition?.value &&
        accidents?.fire_self_ignition?.value !== 0
      ) {
        accidentTypes.push("Fire damage");
      }

      // Check for water damage
      if (
        accidents.water_damage &&
        accidents?.water_damage?.value &&
        accidents?.water_damage?.value !== 0
      ) {
        accidentTypes.push("Water damage");
      }

      // Check for theft
      if (
        accidents.theft &&
        accidents?.theft?.value &&
        accidents?.theft?.value !== 0
      ) {
        accidentTypes.push("Theft");
      }

      return accidentTypes.length > 0
        ? accidentTypes.join(", ")
        : "No major accidents";
    }

    // If it's already processed by OpenAI and has meaning, check if it contains specific types
    if (typeof accidents === "object" && accidents.meaning) {
      const meaning = accidents.meaning.toLowerCase();
      const accidentTypes = [];

      if (meaning.includes("collision") && !meaning.includes("no collision")) {
        accidentTypes.push("Collision");
      }
      if (meaning.includes("fire") && !meaning.includes("no fire")) {
        accidentTypes.push("Fire damage");
      }
      if (meaning.includes("water") && !meaning.includes("no water")) {
        accidentTypes.push("Water damage");
      }
      if (meaning.includes("theft") && !meaning.includes("no theft")) {
        accidentTypes.push("Theft");
      }

      return accidentTypes.length > 0
        ? accidentTypes.join(", ")
        : "No major accidents";
    }

    // If it's a raw string format like "A:0,B:0,C:0,D:0"
    if (typeof accidents === "string" && accidents.includes(":")) {
      const parts = accidents.split(",");
      const accidentTypes = [];
      let hasAccidents = false;

      for (const part of parts) {
        if (part.includes(":")) {
          const [code, value] = part.split(":");
          if (value !== "0") {
            hasAccidents = true;
            if (code.trim() === "A") accidentTypes.push("Collision");
            if (code.trim() === "B") accidentTypes.push("Fire damage");
            if (code.trim() === "C") accidentTypes.push("Water damage");
            if (code.trim() === "D") accidentTypes.push("Theft");
          }
        }
      }

      return hasAccidents ? accidentTypes.join(", ") : "No major accidents";
    }

    return "No major accidents";
  };

  // Parse claims history properly with safe numeric extraction
  const getClaimsAnalysis = () => {
    if (!hasStandardData)
      return {
        commercial: 0,
        compulsory: 0,
      };

    const commercialClaims =
      standardData?.claims_history?.commercial_claims_count ||
      standardData?.commercial_policy_danger_count;
    const compulsoryClaims =
      standardData?.claims_history?.compulsory_claims_count ||
      standardData?.compulsory_policy_danger_count;

    return {
      commercial: extractNumericValue(commercialClaims),
      compulsory: extractNumericValue(compulsoryClaims),
    };
  };

  // Get risk level with proper color coding
  const getRiskAnalysis = () => {
    if (!hasStandardData)
      return { level: "Standard Report Only", color: "gray" };

    const level =
      standardData?.accident_analysis?.risk_assessment?.risk_level ||
      standardData?.isMajorAccident_level;
    const processedLevel = renderSafeData(level);

    let color = "gray";
    if (processedLevel.toLowerCase().includes("low") || processedLevel === "低")
      color = "green";
    else if (
      processedLevel.toLowerCase().includes("medium") ||
      processedLevel === "中"
    )
      color = "yellow";
    else if (
      processedLevel.toLowerCase().includes("high") ||
      processedLevel === "高"
    )
      color = "red";

    return { level: processedLevel, color };
  };

  if (!hasStandardData) {
    return (
      <section className="w-full h-full relative">
        <div className="w-full h-full">
          <div className="w-full h-full max-w-[1400px] mx-auto">
            <div className="w-full h-full p-5">
              <div className="my-5 flex items-center gap-5">
                <Image
                  src={"/assets/report/is2.png"}
                  alt="Insurance & Risk Analysis"
                  height={500}
                  width={500}
                  quality={100}
                  className="h-10 w-auto"
                />
                <h3 className="font-semibold text-2xl">
                  Insurance & Risk Analysis
                </h3>
              </div>

              <div className="w-full bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8 text-center border border-gray-200">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-700 mb-2">
                    Unlock Insurance & Risk Analysis
                  </h4>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Get comprehensive insurance history, claims analysis, and
                    detailed risk assessment with our Standard or Premium
                    reports.
                  </p>
                </div>
                <Link
                  href={`/${locale}/select-plan?vin=${reportData?.vin}&email=${
                    user?.email || reportData?.email
                  }&plan=standard`}
                  className="inline-flex items-center px-6 py-3 bg-FIREBRICK_COLOR text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Upgrade Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const claimsData = getClaimsAnalysis();
  const riskData = getRiskAnalysis();

  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full p-5">
            <div className="my-5 flex items-center gap-5">
              <Image
                src={"/assets/report/is2.png"}
                alt="Insurance & Risk Analysis"
                height={500}
                width={500}
                quality={100}
                className="h-10 w-auto"
              />
              <h3 className="font-semibold text-2xl">
                Insurance & Risk Analysis
              </h3>
            </div>

            {/* Top Row - Key Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
              {/* Vehicle Value Summary */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                        />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-blue-800">
                      Market Value
                    </h4>
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-700 mb-1">
                  {hasStandardData &&
                  (standardData?.registration_info?.market_price ||
                    standardData?.market_price)
                    ? `$${renderSafeData(
                        standardData?.registration_info?.market_price ||
                          standardData?.market_price
                      )}`
                    : "--"}
                </div>
                <div className="text-sm text-blue-600">Original MSRP</div>
              </div>

              {/* Current Value */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-green-800">
                      Current Value
                    </h4>
                  </div>
                </div>
                <div className="text-2xl font-bold text-green-700 mb-1">
                  {hasStandardData &&
                  (standardData?.registration_info?.current_used_price ||
                    standardData?.used_car_price)
                    ? `$${renderSafeData(
                        standardData?.registration_info?.current_used_price ||
                          standardData?.used_car_price
                      )}`
                    : "--"}
                </div>
                <div className="text-sm text-green-600">Estimated Value</div>
              </div>

              {/* Risk Level */}
              <div
                className={`bg-gradient-to-br rounded-xl p-4 border ${
                  riskData.color === "green"
                    ? "from-green-50 to-green-100 border-green-200"
                    : riskData.color === "yellow"
                    ? "from-yellow-50 to-yellow-100 border-yellow-200"
                    : riskData.color === "red"
                    ? "from-red-50 to-red-100 border-red-200"
                    : "from-gray-50 to-gray-100 border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                        riskData.color === "green"
                          ? "bg-green-500"
                          : riskData.color === "yellow"
                          ? "bg-yellow-500"
                          : riskData.color === "red"
                          ? "bg-red-500"
                          : "bg-gray-500"
                      }`}
                    >
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                      </svg>
                    </div>
                    <h4
                      className={`font-semibold ${
                        riskData.color === "green"
                          ? "text-green-800"
                          : riskData.color === "yellow"
                          ? "text-yellow-800"
                          : riskData.color === "red"
                          ? "text-red-800"
                          : "text-gray-800"
                      }`}
                    >
                      Risk Level
                    </h4>
                  </div>
                </div>
                <div
                  className={`text-2xl font-bold mb-1 ${
                    riskData.color === "green"
                      ? "text-green-700"
                      : riskData.color === "yellow"
                      ? "text-yellow-700"
                      : riskData.color === "red"
                      ? "text-red-700"
                      : "text-gray-700"
                  }`}
                >
                  {riskData.level}
                </div>
                <div
                  className={`text-sm ${
                    riskData.color === "green"
                      ? "text-green-600"
                      : riskData.color === "yellow"
                      ? "text-yellow-600"
                      : riskData.color === "red"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  Assessment
                </div>
              </div>

              {/* Total Claims */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-orange-800">
                      Total Claims
                    </h4>
                  </div>
                </div>
                <div className="text-2xl font-bold text-orange-700 mb-1">
                  {extractNumericValue(claimsData.commercial) +
                    extractNumericValue(claimsData.compulsory)}
                </div>
                <div className="text-sm text-orange-600">Last 5 Years</div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Insurance Coverage Card */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-fit">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4">
                  <h4 className="text-white font-semibold text-lg flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    Insurance Coverage Status
                  </h4>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Commercial Policy */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div
                          className={`w-3 h-3 rounded-full mr-3 ${
                            hasStandardData &&
                            standardData?.insurance_status?.commercial_policy
                              ?.days_remaining > 0
                              ? "bg-green-400"
                              : "bg-red-400"
                          }`}
                        ></div>
                        <div>
                          <div className="font-medium text-gray-800">
                            Commercial Policy
                          </div>
                          <div className="text-sm text-gray-600">
                            {hasStandardData &&
                            standardData?.insurance_status?.commercial_policy
                              ?.days_remaining
                              ? `${standardData.insurance_status.commercial_policy.days_remaining} days remaining`
                              : renderSafeData(
                                  standardData?.commercial_policy_time
                                ) || "--"}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          hasStandardData &&
                          standardData?.insurance_status?.commercial_policy
                            ?.days_remaining > 0
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {hasStandardData
                          ? standardData?.insurance_status?.commercial_policy
                              ?.days_remaining > 0
                            ? "Active"
                            : "Expired"
                          : "Unknown"}
                      </span>
                    </div>

                    {/* Compulsory Policy */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div
                          className={`w-3 h-3 rounded-full mr-3 ${
                            hasStandardData &&
                            standardData?.insurance_status?.compulsory_policy
                              ?.days_remaining > 0
                              ? "bg-green-400"
                              : "bg-red-400"
                          }`}
                        ></div>
                        <div>
                          <div className="font-medium text-gray-800">
                            Compulsory Policy
                          </div>
                          <div className="text-sm text-gray-600">
                            {hasStandardData &&
                            standardData?.insurance_status?.compulsory_policy
                              ?.days_remaining
                              ? `${standardData.insurance_status.compulsory_policy.days_remaining} days remaining`
                              : renderSafeData(
                                  standardData?.compulsory_policy_time
                                ) || "--"}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          hasStandardData &&
                          standardData?.insurance_status?.compulsory_policy
                            ?.days_remaining > 0
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {hasStandardData
                          ? standardData?.insurance_status?.compulsory_policy
                              ?.days_remaining > 0
                            ? "Active"
                            : "Expired"
                          : "Unknown"}
                      </span>
                    </div>

                    {/* Additional Coverage Info */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">
                          Continuous Coverage
                        </div>
                        <div
                          className={`font-semibold ${
                            renderSafeData(
                              standardData?.insurance_status
                                ?.is_insurance_continuous ||
                                standardData?.is_coninsure
                            ) === "Yes"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {renderSafeData(
                            standardData?.insurance_status
                              ?.is_insurance_continuous ||
                              standardData?.is_coninsure
                          )}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">
                          Vehicle Age
                        </div>
                        <div className="font-semibold text-gray-800">
                          {hasStandardData &&
                          (standardData?.registration_info
                            ?.vehicle_age_months ||
                            standardData?.car_age)
                            ? `${renderSafeData(
                                standardData?.registration_info
                                  ?.vehicle_age_months || standardData?.car_age
                              )} mo`
                            : "--"}
                        </div>
                      </div>
                    </div>

                    {/* Vehicle Damage Insurance */}
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center">
                          <div
                            className={`w-3 h-3 rounded-full mr-3 ${
                              renderSafeData(
                                standardData?.insurance_status
                                  ?.is_car_damage_insured ||
                                  standardData?.is_car_damage
                              ) === "Yes" ||
                              renderSafeData(
                                standardData?.insurance_status
                                  ?.is_car_damage_insured ||
                                  standardData?.is_car_damage
                              ) === "1"
                                ? "bg-green-400"
                                : "bg-red-400"
                            }`}
                          ></div>
                          <div>
                            <div className="font-medium text-blue-800">
                              Vehicle Damage Insurance
                            </div>
                            <div className="text-sm text-blue-600">
                              Comprehensive damage coverage
                            </div>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            renderSafeData(
                              standardData?.insurance_status
                                ?.is_car_damage_insured ||
                                standardData?.is_car_damage
                            ) === "Yes" ||
                            renderSafeData(
                              standardData?.insurance_status
                                ?.is_car_damage_insured ||
                                standardData?.is_car_damage
                            ) === "1"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {renderSafeData(
                            standardData?.insurance_status
                              ?.is_car_damage_insured ||
                              standardData?.is_car_damage
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Insurance Lapse Information */}
                    {hasStandardData &&
                      (standardData?.insurance_status?.has_lapsed ||
                        standardData?.is_tuobao) &&
                      renderSafeData(
                        standardData?.insurance_status?.has_lapsed ||
                          standardData?.is_tuobao
                      ) === "Yes" && (
                        <div className="pt-4">
                          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                            <div className="flex items-center mb-2">
                              <svg
                                className="w-4 h-4 text-red-500 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                                />
                              </svg>
                              <span className="font-medium text-red-800">
                                Insurance Lapse Detected
                              </span>
                            </div>
                            <div className="text-sm text-red-700">
                              Duration:{" "}
                              {renderSafeData(
                                standardData?.insurance_status
                                  ?.lapse_duration || standardData?.tuobao_time
                              ) || "Not specified"}
                            </div>
                          </div>
                        </div>
                      )}

                    {/* Insurance Purchase Options */}
                    <div className="pt-4 border-t">
                      <h6 className="font-medium text-gray-700 mb-3">
                        Insurance Purchase Options
                      </h6>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">
                            Liability Available
                          </div>
                          <div
                            className={`font-semibold text-sm ${
                              renderSafeData(
                                standardData?.insurance_status
                                  ?.can_purchase_liability ||
                                  standardData?.is_liability_available
                              ) === "Yes"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {renderSafeData(
                              standardData?.insurance_status
                                ?.can_purchase_liability ||
                                standardData?.is_liability_available
                            )}
                          </div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">
                            Extended Warranty
                          </div>
                          <div
                            className={`font-semibold text-sm ${
                              renderSafeData(
                                standardData?.insurance_status
                                  ?.can_purchase_extended ||
                                  standardData?.is_extend_available
                              ) === "Yes"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {renderSafeData(
                              standardData?.insurance_status
                                ?.can_purchase_extended ||
                                standardData?.is_extend_available
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Policy Transfer History */}
                    <div className="pt-4 border-t">
                      <h6 className="font-medium text-gray-700 mb-3">
                        Policy Transfer History
                      </h6>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <div className="text-xl font-bold text-purple-700 mb-1">
                            {renderSafeData(
                              standardData?.claims_history
                                ?.commercial_transfers ||
                                standardData?.commercial_policy_transfer_count
                            ) || "0"}
                          </div>
                          <div className="text-sm text-purple-600">
                            Commercial Transfers
                          </div>
                        </div>
                        <div className="text-center p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                          <div className="text-xl font-bold text-indigo-700 mb-1">
                            {renderSafeData(
                              standardData?.claims_history
                                ?.compulsory_transfers ||
                                standardData?.compulsory_policy_transfer_count
                            ) || "0"}
                          </div>
                          <div className="text-sm text-indigo-600">
                            Compulsory Transfers
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Claims & Accident Analysis */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-fit">
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
                  <h4 className="text-white font-semibold text-lg flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                    Claims & Accident Analysis
                  </h4>
                </div>
                <div className="p-6">
                  <div className="space-y-6">
                    {/* Claims Breakdown */}
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-3">
                        Claims History (5 Years)
                      </h5>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-orange-50 rounded-lg border border-orange-200">
                          <div className="text-2xl font-bold text-orange-600 mb-1">
                            {extractNumericValue(claimsData.commercial)}
                          </div>
                          <div className="text-sm text-orange-700">
                            Commercial
                          </div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="text-2xl font-bold text-blue-600 mb-1">
                            {extractNumericValue(claimsData.compulsory)}
                          </div>
                          <div className="text-sm text-blue-700">
                            Compulsory
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Major Accidents */}
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-3">
                        Major Accidents
                      </h5>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="text-gray-800 font-medium">
                          {getMajorAccidentsAnalysis()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Analysis Report Section */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4">
                <h4 className="text-white font-semibold text-lg flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2a2 2 0 002-2z"
                    />
                  </svg>
                  Detailed Risk Analysis Report
                </h4>
              </div>
              <div className="p-6">
                <div className="">
                  {/* Risk Assessment Summary */}
                  <div className="space-y-6">
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-4 flex items-center">
                        <div
                          className={`w-4 h-4 rounded-full mr-2 ${
                            riskData.color === "green"
                              ? "bg-green-500"
                              : riskData.color === "yellow"
                              ? "bg-yellow-500"
                              : riskData.color === "red"
                              ? "bg-red-500"
                              : "bg-gray-500"
                          }`}
                        ></div>
                        Risk Level Assessment
                      </h5>
                      <div
                        className={`p-4 rounded-lg border-2 ${
                          riskData.color === "green"
                            ? "bg-green-50 border-green-200"
                            : riskData.color === "yellow"
                            ? "bg-yellow-50 border-yellow-200"
                            : riskData.color === "red"
                            ? "bg-red-50 border-red-200"
                            : "bg-gray-50 border-gray-200"
                        }`}
                      >
                        <div
                          className={`text-2xl font-bold mb-2 ${
                            riskData.color === "green"
                              ? "text-green-700"
                              : riskData.color === "yellow"
                              ? "text-yellow-700"
                              : riskData.color === "red"
                              ? "text-red-700"
                              : "text-gray-700"
                          }`}
                        >
                          {riskData.level}
                        </div>
                        <div className="text-sm text-gray-700">
                          {(hasStandardData &&
                            standardData?.accident_analysis?.risk_assessment
                              ?.risk_level_explanation) ||
                            "--"}
                        </div>
                      </div>
                    </div>

                    {/* Operational Status */}
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-3">
                        Vehicle Status
                      </h5>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">
                            High-Risk Vehicle
                          </span>
                          <span
                            className={`font-semibold px-3 py-1 rounded-full text-sm ${
                              renderSafeData(
                                standardData?.vehicle_status?.is_high_risk?.toString() ||
                                  standardData?.is_highrisk_vehicle?.toString()
                              ) === "No" || "0"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {renderSafeData(
                              standardData?.vehicle_status?.is_high_risk?.toString() ||
                                standardData?.is_highrisk_vehicle?.toString()
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">
                            Commercial Operation
                          </span>
                          <span
                            className={`font-semibold px-3 py-1 rounded-full text-sm ${
                              renderSafeData(
                                standardData?.vehicle_status?.is_operational?.toString() ||
                                  standardData?.is_operation?.toString()
                              ) === "No" || "0"
                                ? "bg-green-100 text-green-800"
                                : "bg-orange-100 text-orange-800"
                            }`}
                          >
                            {renderSafeData(
                              standardData?.vehicle_status?.is_operational?.toString() ||
                                standardData?.is_operation?.toString()
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">
                            Emission Standard
                          </span>
                          <span className="font-semibold text-gray-800">
                            {renderSafeData(
                              standardData?.vehicle_status?.emission_standard ||
                                standardData?.effluent_standard
                            ) || "--"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">
                            Passenger Capacity
                          </span>
                          <span className="font-semibold text-gray-800">
                            {renderSafeData(
                              standardData?.vehicle_status
                                ?.passenger_capacity ||
                                standardData?.rated_capacity
                            ) || "--"}{" "}
                            seats
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle Damage Parts Analysis - Only show if data is available */}
            {hasStandardData &&
              standardData?.accident_analysis?.damage_parts?.damaged_areas &&
              Array.isArray(
                standardData?.accident_analysis?.damage_parts?.damaged_areas
              ) &&
              standardData?.accident_analysis?.damage_parts?.damaged_areas
                .length > 0 && (
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
                    <h4 className="text-white font-semibold text-lg flex items-center">
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Vehicle Damage Parts Analysis
                    </h4>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Damage Summary */}
                      <div>
                        <h5 className="font-semibold text-gray-800 mb-4">
                          Damage Summary
                        </h5>
                        <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-4">
                          <div className="text-red-800 font-medium mb-2">
                            Total Damaged Areas:
                          </div>
                          <div className="text-3xl font-bold text-red-700">
                            {standardData?.accident_analysis?.damage_parts
                              ?.total_damaged_areas ||
                              standardData?.accident_analysis?.damage_parts
                                ?.damaged_areas.length}
                          </div>
                          <div className="text-sm text-red-600 mt-1">
                            Different vehicle areas with recorded damage
                          </div>
                        </div>

                        {/* Total Incidents */}
                        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                          <div className="text-orange-800 font-medium mb-2">
                            Total Damage Incidents:
                          </div>
                          <div className="text-3xl font-bold text-orange-700">
                            {standardData?.accident_analysis?.damage_parts?.damaged_areas.reduce(
                              (total: number, area: any) =>
                                total + (area.damage_count || 0),
                              0
                            )}
                          </div>
                          <div className="text-sm text-orange-600 mt-1">
                            Combined damage occurrences across all areas
                          </div>
                        </div>
                      </div>

                      {/* Detailed Damage Areas */}
                      <div>
                        <h5 className="font-semibold text-gray-800 mb-4">
                          Damaged Areas Details
                        </h5>

                        <div className="space-y-3 max-h-80 overflow-y-auto">
                          {standardData?.accident_analysis?.damage_parts?.damaged_areas.map(
                            (area: any, index: number) => (
                              <div
                                key={index}
                                className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
                              >
                                <div className="flex justify-between items-start">
                                  <div className="flex-1">
                                    <div className="font-medium text-yellow-800 text-lg">
                                      {area.area_name ||
                                        `Area ${area.area_code}`}
                                    </div>
                                    <div className="text-sm text-yellow-600 mt-1">
                                      Area Code: {area.area_code}
                                    </div>
                                    {area.damage_severity && (
                                      <div className="text-sm text-yellow-700 mt-1">
                                        Severity:{" "}
                                        <span className="font-medium">
                                          {area.damage_severity}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-right ml-4">
                                    <div className="text-2xl font-bold text-yellow-700">
                                      {area.damage_count || 0}
                                    </div>
                                    <div className="text-sm text-yellow-600">
                                      {(area.damage_count || 0) === 1
                                        ? "incident"
                                        : "incidents"}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Area Code Reference Guide */}
                    <div className="mt-6 pt-6 border-t">
                      <h5 className="font-semibold text-gray-800 mb-4">
                        Vehicle Area Reference Guide
                      </h5>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              1:
                            </span>
                            <span className="text-gray-800">Front</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              2:
                            </span>
                            <span className="text-gray-800">Rear</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              3:
                            </span>
                            <span className="text-gray-800">Top</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              4:
                            </span>
                            <span className="text-gray-800">Bottom</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              5:
                            </span>
                            <span className="text-gray-800">Front Left</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              6:
                            </span>
                            <span className="text-gray-800">Rear Left</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              7:
                            </span>
                            <span className="text-gray-800">Middle Left</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              8:
                            </span>
                            <span className="text-gray-800">Front Right</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              9:
                            </span>
                            <span className="text-gray-800">Rear Right</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              10:
                            </span>
                            <span className="text-gray-800">Middle Right</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              11:
                            </span>
                            <span className="text-gray-800">Interior</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">
                              12:
                            </span>
                            <span className="text-gray-800">
                              Entire Vehicle
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidSection6;
