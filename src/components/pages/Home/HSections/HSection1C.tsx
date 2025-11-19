"use client";
import React, { useState } from "react";
import chinaHome from "../../../../../public/assets/home/chinaHome.png";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { setVinNumber, clearVinNumber } from "@/redux/features/vin/vinSlice";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import EmailModal from "../../Manufactures/Utils/EmailModal";

const HSection1C = () => {
  const t = useTranslations("home.HSection1");
  const locale = useLocale();

  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const { isEmailInput, vinNumber } = useSelector(
    (state: RootState) => state.vin
  );

  const handleSearch = () => {
    if (!isEmailInput) {
      setShowModal(true);
      return;
    }

    if (vinNumber.trim()) {
      const currentVin = vinNumber.trim();
      // Clear the VIN input immediately after starting navigation
      dispatch(clearVinNumber());
      router.push(`/${locale}/freevin/${currentVin}`);
    }
  };

  const t2 = useTranslations();

  return (
    <>
      <EmailModal isOpen={showModal} onClose={() => setShowModal(false)} />
      <section className="relative min-h-[600px] sm:min-h-[700px] md:min-h-[900px] overflow-hidden bg-[#f5a83d33] ">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 bg-SPICED_CLAY_COLOR/80 w-[100px]"></div>

        {/* Content Container */}
        <div className="relative  z-10 w-full min-h-[600px] sm:min-h-[700px] md:min-h-[900px] h-full md:p-10">
          <div
            className="flex flex-col md:flex-row md:gap-[102px] justify-between"
            dir="ltr"
          >
            <div className="pt-[70px] md:pt-[200px] w-[80%] md:w-[700px] h-auto md:h-[448px] flex justify-center  md:hidden">
              <Image
                src={chinaHome}
                alt="chinaHome"
                width={569}
                height={448}
                className="w-full max-w-[400px] sm:max-w-[500px] md:max-w-[569px] h-auto md:h-[448px] object-contain"
              />
            </div>
            {/* Animated Network Badge */}
            <div className=" md:hidden mt-6 p-2 flex flex-col sm:flex-row items-center justify-center w-full sm:w-[90%] md:w-[95%] mx-auto opacity-0 animate-fade-in delay-500 gap-4 sm:gap-5">
              <input
                type="text"
                placeholder={t2("Manufactures.Utils.Topbar.placeholder")}
                value={vinNumber}
                onChange={(e) => dispatch(setVinNumber(e.target.value))}
                className="h-1/2 py-3 px-4 w-full sm:w-[450px] border-[1px] border-FIREBRICK_COLOR rounded-[12px] text-lg sm:text-xl placeholder:text-gray-400 text-LIGHT_GRAY_COLOR"
              />
              <button
                onClick={handleSearch}
                className="px-4 py-3 w-full sm:w-[310px] rounded-[12px] text-[18px] sm:text-[20px] md:text-[14px] font-bold bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR hover:bg-white hover:border-[2px] hover:border-FIREBRICK_COLOR hover:text-FIREBRICK_COLOR duration-200 flex flex-row items-center justify-between"
              >
                {t("checkVin")}
                <span className="ml-2">→</span>
              </button>
            </div>
            <div className="w-full h-full flex flex-col justify-center items-center pt-[40px] md:pt-[140px] p-4 sm:p-5">
              {/* Animated Title */}
              <div className="overflow-hidden w-full">
                <h1 className="text-[#E64833] text-[32px] sm:text-[40px] md:text-[50px] text-start leading-relaxed font-bold animate-slide-up">
                  {t("title")}
                </h1>
                <h2 className="text-[28px] sm:text-[32px] md:text-[40px] text-[#070707] font-medium">
                  {t("subtitle")}
                </h2>
              </div>

              {/* Animated Features */}
              <div className="mt-6 sm:mt-8 space-y-4 w-full text-start opacity-0 animate-fade-in delay-300">
                <p className="text-[#070707] text-[16px] sm:text-[20px] md:text-[24px] font-normal flex flex-col sm:flex-row gap-4 sm:gap-2">
                  <span className="flex items-center">
                    <span className="text-[#E64833] mr-[2px]">✓</span>{" "}
                    {t("feature1")}
                  </span>
                  <span className="flex items-center">
                    <span className="text-[#E64833] sm:ml-[50px] mr-[2px]">
                      ✓
                    </span>{" "}
                    {t("feature2")}
                  </span>
                  <span className="flex items-center">
                    <span className="text-[#E64833] sm:ml-[50px] mr-[2px]">
                      ✓
                    </span>{" "}
                    {t("feature3")}
                  </span>
                </p>
              </div>

              {/* Animated Network Badge */}
              <div className=" hidden mt-6 md:flex flex-col sm:flex-row items-center justify-center w-full sm:w-[90%] md:w-[95%] mx-auto opacity-0 animate-fade-in delay-500 gap-4 sm:gap-5">
                <input
                  type="text"
                  placeholder={t2("Manufactures.Utils.Topbar.placeholder")}
                  value={vinNumber}
                  onChange={(e) => dispatch(setVinNumber(e.target.value))}
                  className="h-1/2 py-3 px-4 w-full sm:w-[450px] border-[1px] border-FIREBRICK_COLOR rounded-[12px] text-lg sm:text-xl placeholder:text-gray-400 text-LIGHT_GRAY_COLOR"
                />
                <button
                  onClick={handleSearch}
                  className="px-4 py-3 w-full sm:w-[310px] rounded-[12px] text-[18px] sm:text-[20px] md:text-[14px] font-bold bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR hover:bg-white hover:border-[2px] hover:border-FIREBRICK_COLOR hover:text-FIREBRICK_COLOR duration-200 flex flex-row items-center justify-between"
                >
                  {t("checkVin")}
                  <span className="ml-2">→</span>
                </button>
              </div>

              {/* Animated CTA Buttons */}
              <div className="flex flex-col  gap-4 mt-6 sm:mt-8 opacity-0 animate-fade-in delay-400 w-full sm:w-auto">
                <div className="border-[1px] border-[#E64833] rounded-[12px] p-[18px] text-center sm:text-left">
                  <p className="text-[#E64833] text-[16px] sm:text-[18px] md:text-[20px] font-bold">
                    {t("partOfNetwork")}{" "}
                    <a
                      href="https://globalvin.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E64833] underline hover:text-black transition-colors"
                    >
                      {t("networkLink")}
                    </a>
                  </p>
                </div>

                <a
                  href={`/Premium_Report.pdf`}
                  download
                  className="p-[18px] rounded-[12px] bg-transparent border-[1px] border-[#E64833] text-[#E64833] text-[16px] sm:text-[18px] md:text-[20px] font-bold hover:bg-PEACH_PUFF_COLOR hover:text-SPICED_CLAY_COLOR duration-200 flex items-center justify-center"
                >
                  {t("viewSampleReport")}
                  <span className="ml-2">↓</span>
                </a>
              </div>

              {/* Animated Footer Text */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-16 items-center opacity-0 animate-fade-in delay-600">
                <div className="flex flex-col items-center gap-2 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    className="w-[36px] h-[36px] sm:w-[48px] sm:h-[48px]"
                  >
                    <g clipPath="url(#clip0_8_1053)">
                      <path
                        d="M14.12 17.88L10 16L14.12 14.12L16 10L17.88 14.12L22 16L17.88 17.88L16 22L14.12 17.88ZM16 42L17.88 37.88L22 36L17.88 34.12L16 30L14.12 34.12L10 36L14.12 37.88L16 42ZM8.74 24.74L6 26L8.74 27.26L10 30L11.26 27.26L14 26L11.26 24.74L10 22L8.74 24.74ZM24 24C24 17.82 26.76 12.12 30.88 8H24V4H38V18H34V10.56C30.4 14.04 28 18.96 28 24C28 30.64 32.2 36.72 38 39.64V44C29.82 40.82 24 32.7 24 24Z"
                        fill="#E64833"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_8_1053">
                        <rect width="48" height="48" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <p className="text-black text-[16px] sm:text-[18px] md:text-[20px] font-medium mb-2">
                    {t("chinaDatabaseAccess")}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    className="w-[36px] h-[36px] sm:w-[48px] sm:h-[48px]"
                  >
                    <path
                      d="M28 26C26.3333 26 24.9167 25.4167 23.75 24.25C22.5833 23.0833 22 21.6667 22 20C22 18.3333 22.5833 16.9167 23.75 15.75C24.9167 14.5833 26.3333 14 28 14C29.6667 14 31.0833 14.5833 32.25 15.75C33.4167 16.9167 34 18.3333 34 20C34 21.6667 33.4167 23.0833 32.25 24.25C31.0833 25.4167 29.6667 26 28 26ZM14 32C12.9 32 11.9587 31.608 11.176 30.824C10.392 30.0413 10 29.1 10 28V12C10 10.9 10.392 9.95867 11.176 9.176C11.9587 8.392 12.9 8 14 8H42C43.1 8 44.042 8.392 44.826 9.176C45.6087 9.95867 46 10.9 46 12V28C46 29.1 45.6087 30.0413 44.826 30.824C44.042 31.608 43.1 32 42 32H14ZM18 28H38C38 26.9 38.3913 25.958 39.174 25.174C39.958 24.3913 40.9 24 42 24V16C40.9 16 39.958 15.608 39.174 14.824C38.3913 14.0413 38 13.1 38 12H18C18 13.1 17.608 14.0413 16.824 14.824C16.0413 15.608 15.1 16 14 16V24C15.1 24 16.0413 24.3913 16.824 25.174C17.608 25.958 18 26.9 18 28ZM40 40H6C4.9 40 3.95867 39.6087 3.176 38.826C2.392 38.042 2 37.1 2 36V14H6V36H40V40Z"
                      fill="#E64833"
                    />
                  </svg>
                  <p className="text-black text-[16px] sm:text-[18px] md:text-[20px] font-medium mb-2">
                    {t("securePayment")}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    className="w-[36px] h-[36px] sm:w-[48px] sm:h-[48px]"
                  >
                    <path
                      d="M22 42V38H38V23.8C38 21.8667 37.6333 20.05 36.9 18.35C36.1667 16.65 35.1667 15.1667 33.9 13.9C32.6333 12.6333 31.15 11.6333 29.45 10.9C27.75 10.1667 25.9333 9.8 24 9.8C22.0667 9.8 20.25 10.1667 18.55 10.9C16.85 11.6333 15.3667 12.6333 14.1 13.9C12.8333 15.1667 11.8333 16.65 11.1 18.35C10.3667 20.05 10 21.8667 10 23.8V36H8C6.9 36 5.95867 35.6087 5.176 34.826C4.392 34.042 4 33.1 4 32V28C4 27.2333 4.18333 26.558 4.55 25.974C4.91667 25.3913 5.4 24.9167 6 24.55L6.15 21.9C6.45 19.4667 7.142 17.2667 8.226 15.3C9.30867 13.3333 10.6587 11.6667 12.276 10.3C13.892 8.93333 15.7087 7.87467 17.726 7.124C19.742 6.37467 21.8333 6 24 6C26.2 6 28.3087 6.37467 30.326 7.124C32.342 7.87467 34.15 8.94133 35.75 10.324C37.35 11.708 38.692 13.3747 39.776 15.324C40.8587 17.2747 41.55 19.45 41.85 21.85L42 24.45C42.6 24.75 43.0833 25.1913 43.45 25.774C43.8167 26.358 44 27 44 27.7V32.3C44 33.0333 43.8167 33.6833 43.45 34.25C43.0833 34.8167 42.6 35.25 42 35.55V38C42 39.1 41.6087 40.042 40.826 40.826C40.042 41.6087 39.1 42 38 42H22ZM18 28C17.4333 28 16.9587 27.808 16.576 27.424C16.192 27.0413 16 26.5667 16 26C16 25.4333 16.192 24.958 16.576 24.574C16.9587 24.1913 17.4333 24 18 24C18.5667 24 19.042 24.1913 19.426 24.574C19.8087 24.958 20 25.4333 20 26C20 26.5667 19.8087 27.0413 19.426 27.424C19.042 27.808 18.5667 28 18 28ZM30 28C29.4333 28 28.9587 27.808 28.576 27.424C28.192 27.0413 28 26.5667 28 26C28 25.4333 28.192 24.958 28.576 24.574C28.9587 24.1913 29.4333 24 30 24C30.5667 24 31.042 24.1913 31.426 24.574C31.8087 24.958 32 25.4333 32 26C32 26.5667 31.8087 27.0413 31.426 27.424C31.042 27.808 30.5667 28 30 28ZM12.05 24.9C11.9167 22.9333 12.192 21.15 12.876 19.55C13.5587 17.95 14.4747 16.5913 15.624 15.474C16.7747 14.358 18.1 13.5 19.6 12.9C21.1 12.3 22.6 12 24.1 12C27.1333 12 29.7587 12.9587 31.976 14.876C34.192 16.792 35.5333 19.1833 36 22.05C32.8667 22.0167 30.0333 21.1747 27.5 19.524C24.9667 17.8747 23.05 15.7333 21.75 13.1C21.2167 15.8 20.092 18.1913 18.376 20.274C16.6587 22.358 14.55 23.9 12.05 24.9Z"
                      fill="#E64833"
                    />
                  </svg>
                  <p className="text-black text-[16px] sm:text-[18px] md:text-[20px] font-medium mb-2">
                    {t("support")}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="px-4 sm:px-0">
            <p className="text-black mt-[40px] w-full sm:w-[90%]  mx-auto text-[18px] sm:text-[20px] md:text-[22px] font-normal text-center">
              {t("trustedBy")}
            </p>
            <p className="text-black mt-[15px] mb-10 w-full sm:w-[90%]  mx-auto text-[16px] sm:text-[17px] md:text-[18px] font-normal text-center">
              {t("comprehensiveReport")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HSection1C;
