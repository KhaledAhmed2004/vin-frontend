import { useTranslations } from "next-intl";
import React from "react";
import { IoCheckmarkCircle } from "react-icons/io5";


const SuccessModal = ({ isOpen, onClose }: any) => {
  const  t  = useTranslations();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 flex flex-col items-center">
        <IoCheckmarkCircle className="text-green-500 text-6xl mb-4" />
        <h2 className="text-2xl font-semibold text-LIGHT_GRAY_COLOR mb-4 text-center">
          {t("Pricing.SuccessModal.title")}
        </h2>
        <p className="text-center text-gray-600 mb-6">
          {t("Pricing.SuccessModal.message")}
        </p>
        <button
          onClick={onClose}
          className="bg-FIREBRICK_COLOR text-white px-8 py-2 rounded-md hover:bg-red-700 transition duration-200 font-semibold"
        >
          {t("Pricing.SuccessModal.button")}
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
