"use client";
import {
  resetVinError,
  resetVinMessage,
} from "@/redux/features/auth/authSlice";
import { addVinNumber } from "@/redux/features/auth/authSliceReducer";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useLocale, useTranslations } from "next-intl";
import { sendVinReportByEmail } from "@/components/utils/FreeVin/email";

const DBSection1 = ({ onReportAdded }: { onReportAdded: () => void }) => {
  const t = useTranslations("Dashboard.DBSection1"); // Namespace for translations
  const dispatch = useDispatch<AppDispatch>();
  const locale = useLocale();
  const emailSentRef = React.useRef(false);
  const { user, vinLoading, vinMessage, vinError } = useSelector(
    (state: RootState) => state.auth
  );
  const [vinNumber, setVinNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const email = user?.email!;
  // console.log(user)
  const handleVinNumberSubmit = async () => {
    if (!vinNumber.trim()) return;
  
    setIsSubmitting(true); // START loading
    await dispatch(addVinNumber(vinNumber));
    
    // We wait for the result via vinMessage in useEffect
  };

  // useEffect(() => {
  //   if (vinMessage) {
  //     const sendEmailReport = async () => {
  //       try {
  //         await sendVinReportByEmail(
  //           email,
  //           vinMessage?.data?.vin,
  //           vinMessage?.data
  //         );
  //         emailSentRef.current = true;
  //         onReportAdded();
  //         toast.success(t("emailMessage"), {
  //           toastId: "email-sent-success", // unique ID to prevent duplicates
  //         });
  //       } catch (error) {
  //         console.error("Error sending email:", error);
  //       }finally {
  //         setIsSubmitting(false); setVinNumber("");
  //       }
  //     };

  //     sendEmailReport();
  //     dispatch(resetVinMessage());
  //   }

  //   if (vinError) {
  //     setIsSubmitting(false);
  //     toast.error(vinError ?? "Error");
  //     dispatch(resetVinError());
  //   }
  // }, [dispatch, vinMessage, vinError, email, onReportAdded]);

  return (
    <>
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-16 w-16 mb-4 animate-spin border-t-FIREBRICK_COLOR"></div>
            <p className="text-white text-xl font-semibold">
              Submitting your VIN...
            </p>
          </div>
        </div>
      )}
      <section className="w-full h-full relative">
        <div className="w-full h-full bg-SPICED_CLAY_COLOR">
          <div className="w-full h-full max-w-[1400px] mx-auto">
            <div className="w-full h-full min-h-[80vh] flex justify-center items-center flex-col p-5 text-PEACH_PUFF_COLOR">
              <h1 className="text-4xl font-lobster my-10">
                {t("welcomeMessage")} , {user?.name || "User"}
              </h1>

              <h1 className="text-5xl font-semibold">{t("enterVinPrompt")}</h1>

              <div className="w-full md:w-2/3 flex flex-col md:flex-row rounded-none md:rounded-full justify-center items-center overflow-hidden my-10 gap-5 md:gap-0">
                <input
                  type="text"
                  placeholder={t("inputPlaceholder")}
                  value={vinNumber}
                  onChange={(e) => setVinNumber(e.target.value)}
                  className="h-1/2 py-3 px-4 w-full text-xl placeholder:text-gray-400 text-LIGHT_GRAY_COLOR"
                />
                <button
                  disabled={vinLoading}
                  onClick={handleVinNumberSubmit}
                  className="h-12 w-40 flex justify-center items-center bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR text-xl font-semibold hover:bg-red-700 duration-200"
                >
                  {vinLoading ? t("loadingButton") : t("addButton")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DBSection1;
