"use client";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { resetVinState } from "@/redux/features/vin/vinSlice";
import MSection1 from "./MSections/MSection1";
import { notFound } from "next/navigation";
import MSection2 from "./MSections/MSection2";
import MSection3 from "./MSections/MSection3";
import { getVinDetailsByVinNumber } from "@/components/utils/FreeVin/vin";
import MSection4 from "./MSections/MSection4";
import MSection5 from "./MSections/MSection5";
import MSection6 from "./MSections/MSection6";
import { useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { sendVinReportByEmail } from "@/components/utils/FreeVin/email";

const MiniReport = ({ props }: any) => {
  const t = useTranslations();
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = React.useState(true);
  const [vinData, setVinData] = React.useState<any>(null);
  const { emailForEnquiry } = useSelector((state: RootState) => state.vin);
  const { params } = props;
  const { vinId } = params;

  // Cleanup effect when component unmounts (user navigates away)
  useEffect(() => {
    return () => {
      // Reset VIN state when leaving the page but keep email for next search
      dispatch(resetVinState());
    };
  }, [dispatch]);

  React.useEffect(() => {
    const fetchVinData = async () => {
      try {
        setIsLoading(true);
        const response = await getVinDetailsByVinNumber(vinId, emailForEnquiry);
        setVinData(response);
        // console.log(response);
      } catch (error) {
        toast.error(t("FreeVin.MiniReport.ErrorFetchingVin"));
        console.error(t("FreeVin.MiniReport.ErrorFetchingVin"), error);
        notFound();
      } finally {
        setIsLoading(false);
      }
    };

    if (emailForEnquiry && vinId) {
      fetchVinData();
    }
  }, [vinId, emailForEnquiry]);
  const emailSentRef = React.useRef(false);
  useEffect(() => {
    const sendEmailReport = async () => {
      if (!vinData || !emailForEnquiry || emailSentRef.current) return;

      try {
        await sendVinReportByEmail(emailForEnquiry, vinId, vinData.data);
        emailSentRef.current = true;
        // toast.success(t("FreeVin.MiniReport.EmailSentSuccess"), {
        //   toastId: "email-sent-success", // unique ID to prevent duplicates
        // });
      } catch (error) {
        console.error("Error sending email:", error);
      }
    };

    sendEmailReport();
  }, [vinData, emailForEnquiry, vinId]);
  if (isLoading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-FIREBRICK_COLOR"></div>
      </div>
    );
  }

  if (!vinData) {
    notFound();
  }

  const { data, ReportID, success } = vinData;

  if (success === 0) {
    notFound();
  }

  return (
    <div className="w-full h-full mt-20 bg-gray-50 relative">
      {/* <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">

            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
              <svg
                className="h-8 w-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                ></path>
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {
                "Report Sent Successfully!"}
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              {
                "Your VIN report has been sent to your email address."}
            </p>


            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-500 mb-1">
                { "Report sent to:"}
              </p>
              <p className="text-lg font-medium text-gray-900">
                {emailForEnquiry}
              </p>
            </div>


            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">1</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {
                    "Check your email inbox for the detailed VIN report"}
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">2</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {
                    "If you don't see it, please check your spam/junk folder"}
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">3</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {
                    "Make sure you provided a valid email address for future reports"}
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center">
                <svg
                  className="h-5 w-5 text-yellow-600 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <p className="text-sm text-yellow-800">
                  {
                    "Email delivery may take a few minutes. Please be patient."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <MSection1 vehicleData={data} reportID={vinData?.report_id} />
      {/* <MSection4 /> */}
      <MSection5 />
      <MSection2 vehicleData={data} />
      <MSection6 />
      <MSection3 userData={{ email: emailForEnquiry , vin: vinId}} />
    </div>
  );
};

export default MiniReport;
