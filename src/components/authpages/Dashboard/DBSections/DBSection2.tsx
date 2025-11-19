"use client";
import Link from "next/link";
import React from "react";
import { useLocale, useTranslations } from "next-intl"; // Assuming you're using next-intl for localization.
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchUserReportsByEmail } from "@/redux/features/vin/vinThunk";
const DBSection2 = ({ refetchReports }: { refetchReports: boolean }) => {
  const t = useTranslations("Dashboard.DBSection2");
  const locale = useLocale();
  const dispatch = useAppDispatch();
  const {
    emailForEnquiry,
    userPaidReports,
    userFreeReports,
    userReportsLoading,
    userReportsError,
  } = useAppSelector((state) => state.vin);

  const { user,vinMessage } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // First try using emailForEnquiry from vin state
    if (emailForEnquiry) {
      dispatch(fetchUserReportsByEmail(emailForEnquiry));
    }
    // Fallback to user email from auth state if available
    else if (user?.email) {
      dispatch(fetchUserReportsByEmail(user.email));
    }
  }, [emailForEnquiry, user, dispatch,refetchReports]);

  const allReports = [...userPaidReports, ...userFreeReports];
// console.log(allReports)
  return (
    <section className="w-full h-full relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full text-LIGHT_GRAY_COLOR flex flex-col justify-center items-center p-5 my-10">
            <h1 className="text-5xl my-5 font-semibold">{t("title")}</h1>
            <h5 className="max-w-2xl text-center text-sm font-light">
              {t("description")}
            </h5>

            <div className="my-10 flex flex-col gap-10 w-full h-full">
              {allReports?.map((item, index) => (
                <div
                  className="w-full px-10 py-5 bg-DARK_SLATE_GRAY_COLOR rounded-md text-PEACH_PUFF_COLOR shadow-md"
                  key={index}
                >
                  <div className="w-full flex justify-center items-center text-2xl my-5 font-semibold">
                    <h2>{item?.reportData?.data?.name}</h2>
                  </div>

                  <div className="w-full flex justify-between items-center font-semibold text-lg">
                    <p>
                      {t("reportId")}: {item?.reportData?.report_id || item?._id}
                    </p>

                    <p>
                      {t("carMakeDate")}:{" "}
                      {item?.reportData?.vehicle?.market_date
                        ? item?.reportData?.vehicle?.market_date || item?.reportData?.year
                        : item?.reportData?.year || "N/A"}
                    </p>
                  </div>

                  <div className="w-full flex justify-between items-center font-semibold my-5 text-lg">
                    <p>
                      {t("vinNumber")}: {item?.vin}
                    </p>

                    <p>
                      {t("carModel")}: {item?.reportData?.data?.manufacturer || item?.reportData?.vehicle?.manufacturer || item?.reportData?.series_name|| "N/A"}
                    </p>
                  </div>

                  <div className="w-full flex justify-between items-center font-semibold my-5 text-lg">
                    <p>
                      {t("reportStatus")}:{" "}
                      <span
                        className={
                          item?.status === "processing"
                            ? "text-yellow-300"
                            : "text-lime-300"
                        }
                      >
                        {item?.status === "processing"
                          ? "Pending"
                          : "Completed"}
                      </span>
                    </p>

                    <Link
                      href={`/${locale}/report/report-details/${item?.reportData?.report_id || item?._id}`}
                      className=" px-8 py-2 rounded-md bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR text-base font-semibold hover:bg-red-700 duration-200"
                    >
                      {t("viewFullReport")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DBSection2;
