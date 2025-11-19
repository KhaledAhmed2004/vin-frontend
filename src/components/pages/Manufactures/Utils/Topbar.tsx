"use client";

import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import React, { FC, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setVinNumber,
  clearVinNumber,
  setIsEmailInput,
  setEmailForEnquiry,
} from "@/redux/features/vin/vinSlice";
import EmailModal from "./EmailModal";
import { useTranslations, useLocale } from "next-intl";

interface ITopbar {
  topbarImage?: any;
  topbarTitle: string;
  topbarManufactureName?: string;
}

const Topbar: FC<ITopbar> = ({
  topbarImage,
  topbarTitle,
  topbarManufactureName,
}) => {
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const locale = useLocale();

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

  const t = useTranslations();

  return (
    <>
      <EmailModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <div className="w-full h-full flex justify-center items-end min-h-[55vh] ">
        <div className="w-full h-full max-w-[1400px] mx-auto ">
          <div className="w-full h-full flex justify-between items-center px-5">
            <div className="flex gap-5 items-center">
              <p className="text-xl font-semibold">
                {topbarTitle} {t("Manufactures.Utils.Topbar.title")}
              </p>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex flex-col md:flex-row rounded justify-center items-center overflow-hidden my-10 gap-5 md:gap-0">
                <input
                  type="text"
                  placeholder={t("Manufactures.Utils.Topbar.placeholder")}
                  value={vinNumber}
                  onChange={(e) => dispatch(setVinNumber(e.target.value))}
                  className="h-1/2 py-3 px-4 w-full text-xl placeholder:text-gray-400 text-LIGHT_GRAY_COLOR"
                />
                <button
                  onClick={handleSearch}
                  className="h-12 w-40 flex justify-center items-center bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR text-xl font-semibold hover:bg-red-700 duration-200"
                >
                  {t("Manufactures.Utils.Topbar.searchButton")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Topbar;
