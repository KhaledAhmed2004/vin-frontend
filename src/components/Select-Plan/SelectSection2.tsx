"use client";
import { useSearchParams } from "next/navigation";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import React, { useState, useEffect } from "react";
import { IoMdDoneAll } from "react-icons/io";
import { toast } from "react-toastify";
import { useLocale, useTranslations } from "next-intl";
import { API_BASE_URL } from "@/services/api";
import axios from "axios";
import { trackBeginCheckout } from "@/lib/analytics";
import { saveTransaction } from "@/lib/transactionStorage";
import StripeProvider from "@/components/providers/StripeProvider";
import StripePayment from "./StripePayment";

interface PlanFeature {
  id: string;
  title: string;
  price: string;
  features: string[];
}

const SelectSection2: React.FC = () => {
  const [isProcessingPayment, setIsProcessingPayment] =
    useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'stripe'>('paypal');
  const [stripeClientSecret, setStripeClientSecret] = useState<string>('');
  const [isLoadingStripe, setIsLoadingStripe] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const vin = searchParams.get("vin") || "defaultVin";
  const email = searchParams.get("email") || "defaultEmail";
  const selectedPlan = searchParams.get("plan") || "basic"; // Ensure fallback to a valid plan
  const discount = searchParams.get("discount") === "true" || false;
  const t = useTranslations("Pricing.PSection2");
  const locale = useLocale();
  const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!;
  const whatsappMessage = encodeURIComponent(t("whatsappMessage"));
  const phoneNumber = "+962776424784";

  const data_section: PlanFeature[] = [
    {
      id: "basic",
      title: t("basicReportTitle"),
      price: "1.99",
      features: [
        t("vehicleSpecifications"),
        // t("proofCarExists"),
        // t("emailInfo"),
      ],
    },
    {
      id: "standard",
      title: t("standardReportTitle"),
      price: "14.99",
      features: [
        t("vehicleSpecifications"),
        t("titleInformation"),
        t("accidentReports"),
        // t("emailInfo"),
      ],
    },
    {
      id: "premium",
      title: t("premiumReportTitle"),
      price: "24.99",
      features: [
        t("allStandardFeatures"),
        t("maintenanceRecords"),
        // t("emailInfo"),
      ],
    },
  ];

  // Calculate discounted price
  const calculateDiscountedPrice = (originalPrice: string): string => {
    const price = parseFloat(originalPrice);
    const discountedPrice = (price * 0.9).toFixed(2); // 10% discount
    return discountedPrice;
  };

  // Track begin_checkout event when payment page loads
  useEffect(() => {
    const selectedPlanData = data_section.find((item) => item.id === selectedPlan);

    if (selectedPlanData) {
      const price = discount
        ? parseFloat(calculateDiscountedPrice(selectedPlanData.price))
        : parseFloat(selectedPlanData.price);

      // Track checkout initiation in GA4
      trackBeginCheckout({
        plan_id: selectedPlanData.id,
        plan_name: selectedPlanData.title,
        price: price,
        discount: discount,
      });

      console.log('[SelectSection2] GA4 begin_checkout event tracked:', {
        plan: selectedPlanData.id,
        price: `$${price}`,
        discount: discount,
      });
    }
  }, [selectedPlan, discount]); // Only track once when component mounts

  // Create Stripe payment intent when Stripe is selected
  useEffect(() => {
    if (paymentMethod === 'stripe') {
      createStripePaymentIntent();
    }
  }, [paymentMethod]);

  const createStripePaymentIntent = async () => {
    setIsLoadingStripe(true);
    try {
      const selectedPlanData = data_section.find((item) => item.id === selectedPlan);
      if (!selectedPlanData) return;

      const price = discount
        ? parseFloat(calculateDiscountedPrice(selectedPlanData.price))
        : parseFloat(selectedPlanData.price);

      const response = await axios.post(
        `${API_BASE_URL}/api/stripe/create-payment-intent`,
        {
          amount: price,
          plan: selectedPlan,
          vin,
          email,
          discount,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success && response.data.clientSecret) {
        setStripeClientSecret(response.data.clientSecret);
        console.log('✅ Stripe payment intent created');
      }
    } catch (error) {
      console.error('❌ Error creating Stripe payment intent:', error);
      toast.error('Failed to initialize payment. Please try again.');
    } finally {
      setIsLoadingStripe(false);
    }
  };

  return (
    <section className="w-full h-full p-5 md:p-3 lg:p-0 relative">
      {/* Loading Overlay */}
      {isProcessingPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-FIREBRICK_COLOR mb-4"></div>
            <p className="text-lg font-semibold text-LIGHT_GRAY_COLOR">
              Processing Payment...
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Please don&apos;t close this window
            </p>
          </div>
        </div>
      )}

      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full flex flex-col justify-center items-center my-10 gap-10">
            <h1 className="text-5xl font-semibold text-LIGHT_GRAY_COLOR my-10">
              {selectedPlan === "basic"
                ? "Basic Pricing Plan"
                : selectedPlan === "standard"
                ? "Standard Pricing Plan"
                : "Premium Pricing Plan"}
            </h1>

            <p className="text-center text-sm text-gray-400 mb-4">
              User VIN: <strong>{vin || "N/A"}</strong> | User Email:{" "}
              <strong>{email || "N/A"}</strong>
              {discount && (
                <span>
                  {" "}
                  | <strong>10% Discount Applied</strong>
                </span>
              )}
            </p>

            <div className="w-full flex flex-col md:flex-row gap-10 justify-center items-center ">
              {data_section
                .filter((item) => item.id === selectedPlan)
                .map((item, index) => {
                  const discountedPrice = discount
                    ? calculateDiscountedPrice(item.price)
                    : item.price;

                  return (
                    <div
                      key={item.id}
                      className={`w-full md:w-[380px] h-full flex flex-col justify-center items-center p-5 rounded-md border border-FIREBRICK_COLOR gap-5 ${
                        index === 2 ? "border-2" : ""
                      } ${isProcessingPayment ? "opacity-50" : ""}`}
                    >
                      <h1 className="text-xl font-bold text-LIGHT_GRAY_COLOR my-5">
                        {item.title}
                      </h1>

                      <div className="flex flex-col items-center my-5">
                        {discount ? (
                          <>
                            <h6 className="text-xl font-normal line-through text-gray-400">
                              $ {item.price}
                            </h6>
                            <h6 className="text-4xl font-semibold text-FIREBRICK_COLOR">
                              $ {discountedPrice}
                            </h6>
                            <p className="text-sm text-green-500 font-medium mt-1">
                              Save 10%
                            </p>
                          </>
                        ) : (
                          <h6 className="text-4xl font-semibold text-FIREBRICK_COLOR">
                            $ {item.price}
                          </h6>
                        )}
                      </div>

                      <div className="w-full flex flex-col gap-2 my-10">
                        {item.features.map((ele, i) => (
                          <div
                            key={i}
                            className="w-full flex items-center gap-3"
                          >
                            <h4 className="text-FIREBRICK_COLOR text-2xl">
                              <IoMdDoneAll />
                            </h4>
                            <h4
                              className={
                                i === item.features.length - 1
                                  ? "text-sm italic"
                                  : ""
                              }
                            >
                              {ele}
                            </h4>
                          </div>
                        ))}
                      </div>

                      <div className="w-full flex justify-center items-center z-[1] flex-col">
                        {/* Payment Method Toggle */}
                        <div className="w-full flex gap-3 mb-6">
                          <button
                            onClick={() => setPaymentMethod('paypal')}
                            disabled={isProcessingPayment}
                            className={`flex-1 py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                              paymentMethod === 'paypal'
                                ? 'border-FIREBRICK_COLOR bg-FIREBRICK_COLOR/10 text-FIREBRICK_COLOR'
                                : 'border-gray-300 text-gray-600 hover:border-gray-400'
                            } ${isProcessingPayment ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            PayPal
                          </button>

                          <button
                            onClick={() => setPaymentMethod('stripe')}
                            disabled={isProcessingPayment}
                            className={`flex-1 py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                              paymentMethod === 'stripe'
                                ? 'border-FIREBRICK_COLOR bg-FIREBRICK_COLOR/10 text-FIREBRICK_COLOR'
                                : 'border-gray-300 text-gray-600 hover:border-gray-400'
                            } ${isProcessingPayment ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            Stripe
                          </button>
                        </div>

                        {/* PayPal Payment */}
                        {paymentMethod === 'paypal' && (
                          <PayPalScriptProvider
                            options={{
                              clientId: PAYPAL_CLIENT_ID,
                              currency: "USD",
                              intent: "capture",
                            }}
                          >
                            <PayPalButtons
                            className="w-full"
                            style={{
                              layout: "vertical",
                              color: "silver",
                              shape: "rect",
                              tagline: false,
                              height: 40,
                            }}
                            onError={(err) => {
                              console.error("PayPal Error:", err);
                              toast.error(t("paymentError"));
                            }}
                            createOrder={async (data, actions) => {
                              return await actions.order.create({
                                intent: "CAPTURE",
                                purchase_units: [
                                  {
                                    amount: {
                                      currency_code: "USD",
                                      value: discountedPrice,
                                    },
                                    custom_id: `${vin}-${email}-${item.id}${
                                      discount ? "-discount" : ""
                                    }`,
                                  },
                                ],
                              });
                            }}
                            onApprove={async (data, actions) => {
                              if (!actions.order) {
                                toast.error(t("paymentError"));
                                return;
                              }

                              try {
                                const order = await actions.order.capture();
                                const orderId = data.orderID;
                                setIsProcessingPayment(true);

                                // Save transaction data for GA4 tracking on success page
                                saveTransaction({
                                  transaction_id: orderId,
                                  value: parseFloat(discountedPrice),
                                  currency: 'USD',
                                  items: [
                                    {
                                      item_id: item.id,
                                      item_name: item.title,
                                      price: parseFloat(discountedPrice),
                                      quantity: 1,
                                    },
                                  ],
                                  vin: vin,
                                  email: email,
                                  discount: discount,
                                  plan_type: item.id,
                                });

                                console.log('[SelectSection2] Transaction data saved for GA4 tracking');

                                const response = await axios.post(
                                  `${API_BASE_URL}/api/email/report/paid`,
                                  {
                                    orderId,
                                    email,
                                    vin,
                                    plan: item.id,
                                    discount,
                                  },
                                  {
                                    headers: {
                                      "Content-Type": "application/json",
                                    },
                                  }
                                );

                                // Handle 504 Gateway Timeout - payment successful, report processing in background
                                if (response.status === 504) {
                                  setIsProcessingPayment(false);
                                  window.location.href = `/${locale}/payment-success`;
                                  return;
                                }

                                setIsProcessingPayment(false);

                                // Use window.location.href for full page navigation to avoid PayPal DOM conflicts
                                window.location.href = `/${locale}/payment-success`;
                              } catch (error) {
                                console.warn(
                                  "Error capturing PayPal payment or sending report",
                                  error
                                );
                                setIsProcessingPayment(false);

                                // Check if it's an axios error
                                if (axios.isAxiosError(error)) {
                                  // Handle 504 Gateway Timeout - payment successful, report processing in background
                                  if (error.response?.status === 504) {
                                    window.location.href = `/${locale}/payment-success`;
                                    return;
                                  }

                                  // Handle network errors (no response from server)
                                  if (!error.response) {
                                    window.location.href = `/${locale}/payment-success`;
                                    return;
                                  }

                                  // Handle other HTTP errors
                                  console.error(
                                    "HTTP Error:",
                                    error.response?.status,
                                    error.response?.data
                                  );
                                } else {
                                  // Handle non-axios errors (like TypeError: Failed to fetch)
                                  if (
                                    error instanceof Error &&
                                    (error.message.includes("Failed to fetch") ||
                                      error.message.includes("fetch"))
                                  )  {
                                    window.location.href = `/${locale}/payment-success`;
                                    return;
                                  }
                                }
                                console.log("error from final from payment select", error);
                                // For other errors, show error message
                                toast.error(t("paymentError"));
                              }
                            }}
                          />
                          </PayPalScriptProvider>
                        )}

                        {/* Stripe Payment */}
                        {paymentMethod === 'stripe' && (
                          <div className="w-full">
                            {isLoadingStripe ? (
                              <div className="text-center py-8">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-FIREBRICK_COLOR mx-auto"></div>
                                <p className="mt-4 text-gray-600">Initializing payment...</p>
                              </div>
                            ) : stripeClientSecret ? (
                              <StripeProvider clientSecret={stripeClientSecret}>
                                <StripePayment
                                  email={email}
                                  vin={vin}
                                  plan={item.id}
                                  discount={discount}
                                  locale={locale}
                                />
                              </StripeProvider>
                            ) : (
                              <div className="text-center py-8 text-red-600">
                                Failed to initialize payment. Please try again.
                              </div>
                            )}
                          </div>
                        )}

                        <div className="border border-FIREBRICK_COLOR/40 my-4 w-full"></div>

                        <a
                          href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`bg-green-500 hover:bg-green-700 duration-200 text-white py-2 w-full text-center rounded-md font-semibold ${
                            isProcessingPayment
                              ? "pointer-events-none opacity-50"
                              : ""
                          }`}
                        >
                          {t("textOnWhatsapp")}
                        </a>

                        <a
                          href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`bg-gray-200 hover:bg-gray-300 duration-200 text-black py-2 w-full text-center rounded-md font-semibold mt-5 ${
                            isProcessingPayment
                              ? "pointer-events-none opacity-50"
                              : ""
                          }`}
                        >
                          {t("bulkOrder")}
                        </a>
                      </div>
                    </div>
                  );
                })}
            </div>

            <p className="my-10 text-sm font-semibold text-center text-LIGHT_GRAY_COLOR">
              {t("choosePlan")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectSection2;
