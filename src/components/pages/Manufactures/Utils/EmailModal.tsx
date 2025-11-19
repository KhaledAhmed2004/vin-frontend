"use client";

import {
  setEmailForEnquiry,
  setIsEmailInput,
  clearVinNumber,
} from "@/redux/features/vin/vinSlice";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/redux/store";
import { useLocale, useTranslations } from "next-intl";

interface EmailModalProps {
  isOpen: boolean;
  onClose?: () => void;
}

const EmailModal = ({ isOpen, onClose }: EmailModalProps) => {
  const t = useTranslations(); // Hook for translations
  const locale = useLocale(); // Hook for locale
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const { vinNumber } = useSelector((state: RootState) => state.vin);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError(t("Manufactures.Utils.EmailModal.errorRequired"));
      return;
    }

    if (!validateEmail(email)) {
      setError(t("Manufactures.Utils.EmailModal.errorInvalid"));
      return;
    }

    dispatch(setEmailForEnquiry(email));
    dispatch(setIsEmailInput(true));
    setError("");
    setEmail("");

    if (onClose) {
      onClose();
    }

    if (vinNumber.trim()) {
      const currentVin = vinNumber.trim();
      // Clear the VIN input immediately after starting navigation
      dispatch(clearVinNumber());
      router.push(`/${locale}/freevin/${currentVin}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-semibold text-DARK_SLATE_GRAY_COLOR mb-4">
          {t("Manufactures.Utils.EmailModal.heading")}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder={t("Manufactures.Utils.EmailModal.placeholder")}
              className={`w-full px-4 py-2 border text-DARK_SLATE_GRAY_COLOR rounded focus:outline-none focus:border-FIREBRICK_COLOR ${
                error ? "border-red-500" : "border-gray-300"
              }`}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-FIREBRICK_COLOR text-PEACH_PUFF_COLOR py-2 rounded hover:bg-red-700 transition duration-200"
          >
            {t("Manufactures.Utils.EmailModal.buttonText")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmailModal;
