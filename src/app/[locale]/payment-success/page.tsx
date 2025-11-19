"use client";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import Link from "next/link";
import { trackPurchase } from "@/lib/analytics";
import { consumeTransaction } from "@/lib/transactionStorage";

/**
 * Payment Success Page
 *
 * Critical Revenue Tracking:
 * - This page fires the GA4 'purchase' event
 * - Transaction data is retrieved from sessionStorage (saved on payment page)
 * - Purchase tracking happens once on mount via useEffect
 * - Data is consumed (removed) after tracking to prevent duplicate events
 */
const PaymentSuccessPage: React.FC = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [trackingComplete, setTrackingComplete] = useState(false);

  useEffect(() => {
    // Only track once on mount
    if (!trackingComplete) {
      // Retrieve transaction data from sessionStorage
      const transactionData = consumeTransaction();

      if (transactionData) {
        // Track purchase in GA4
        trackPurchase(transactionData);

        console.log('[Payment Success] GA4 purchase event tracked:', {
          id: transactionData.transaction_id,
          value: transactionData.value,
          plan: transactionData.plan_type,
        });

        setTrackingComplete(true);
      } else {
        console.warn('[Payment Success] No transaction data found in sessionStorage');
      }
    }
  }, [trackingComplete]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <IoCheckmarkCircle className="mx-auto text-green-500 text-8xl mb-6" />
          <h2 className="text-3xl font-bold text-LIGHT_GRAY_COLOR mb-4">
            {t("Pricing.SuccessModal.title")}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {t("Pricing.SuccessModal.message")}
          </p>
          <div className="space-y-4">
            <Link
                href={`/${locale}`}
              className="w-full bg-FIREBRICK_COLOR text-white px-8 py-3 rounded-md hover:bg-red-700 transition duration-200 font-semibold inline-block text-center"
            >
              Return to Home
            </Link>
            <Link
              href={`/${locale}/user/dashboard`}
              className="w-full bg-gray-200 text-LIGHT_GRAY_COLOR px-8 py-3 rounded-md hover:bg-gray-300 transition duration-200 font-semibold inline-block text-center"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
