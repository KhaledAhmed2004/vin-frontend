"use client";
import React, { useState, useRef, useEffect } from "react";
import { IoMdDoneAll } from "react-icons/io";
import { toast } from "react-toastify";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams, useRouter } from "next/navigation";
import { trackSearch, trackSelectItem, trackViewItemList } from "@/lib/analytics";

/**
 * Pricing Page Section 2
 *
 * GA4 Tracking:
 * - view_item_list: When pricing plans are displayed (page load)
 * - select_item: When user clicks "Buy Report" button
 * - search: When user searches for VIN on this page
 */
const PSection2: React.FC = () => {

  const searchParams = useSearchParams();
  const vinFromFullReport = searchParams.get("vin") || "";
  const emailFromFullReport = searchParams.get("email") || ""; 
 
  const [email, setEmail] = useState(emailFromFullReport);
  const [vin, setVin] = useState(vinFromFullReport);
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: string;
  }>({});
  const locale = useLocale();
  const router = useRouter();
  const emailRef = useRef<HTMLInputElement>(null);
  const vinRef = useRef<HTMLInputElement>(null);
  const t = useTranslations("Pricing.PSection2"); // Localization hook

  const whatsappMessage = encodeURIComponent(
    t("whatsappMessage") // Localized message
  );
  const phoneNumber = "+962776424784"; // Replace with your phone number in international format

  const data_section = [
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

  // Track view_item_list when pricing page loads
  useEffect(() => {
    // Track that user viewed pricing plans
    const items = data_section.map(plan => ({
      item_id: plan.id,
      item_name: plan.title,
      price: parseFloat(plan.price),
    }));

    trackViewItemList(items);

    console.log('[Pricing Page] GA4 view_item_list event tracked:', items.length, 'plans');
  }, []); // Only track once on mount

  const validateInputs = () => {
    // Get current values directly from the DOM
    const currentEmail = emailRef.current?.value || "";
    const currentVin = vinRef.current?.value || "";

    const errors: { [key: string]: string } = {};

    // console.log("Validating inputs - Email:", currentEmail, "VIN:", currentVin);

    if (!currentEmail.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentEmail)) {
      errors.email = "Please enter a valid email address";
    }

    if (!currentVin.trim()) {
      errors.vin = "VIN is required";
    } else if (currentVin.length !== 17) {
      errors.vin = "VIN must be exactly 17 characters";
    }

    console.log("Validation errors:", errors);
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleBuyReport = (planId: string) => {
    const currentEmail = emailRef.current?.value || "";
    const currentVin = vinRef.current?.value || "";

    // Check which field is empty first and scroll to it
    if (!currentEmail.trim()) {
      emailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      emailRef.current?.focus();
      toast.error("Please enter your email address");
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentEmail)) {
      emailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      emailRef.current?.focus();
      toast.error("Please enter a valid email address");
      return;
    }

    if (!currentVin.trim()) {
      vinRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      vinRef.current?.focus();
      toast.error("Please enter your VIN number");
      return;
    } else if (currentVin.length !== 17) {
      vinRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      vinRef.current?.focus();
      toast.error("VIN must be exactly 17 characters");
      return;
    }

    // Validation passed - track events
    const selectedPlan = data_section.find(p => p.id === planId);

    if (selectedPlan) {
      // Track plan selection in GA4
      trackSelectItem({
        plan_id: planId,
        plan_name: selectedPlan.title,
        price: parseFloat(selectedPlan.price),
        vin: currentVin,
        email: currentEmail,
      });

      console.log('[Pricing Page] GA4 select_item event tracked:', {
        plan: planId,
        price: `$${selectedPlan.price}`,
      });
    }

    // Track VIN search if performed on this page
    if (currentVin && !vinFromFullReport) {
      trackSearch({
        search_term: currentVin,
        location: 'pricing_page',
      });

      console.log('[Pricing Page] GA4 search event tracked:', {
        vin: currentVin,
        location: 'pricing_page',
      });
    }

    // Navigate to payment page
    const url = `/${locale}/select-plan?vin=${encodeURIComponent(currentVin)}&email=${encodeURIComponent(currentEmail)}&plan=${planId}`;
    router.push(url);
  };

  return (
    <section className="w-full h-full p-5 md:p-3 lg:p-0 relative">
      <div className="w-full h-full">
        <div className="w-full h-full max-w-[1400px] mx-auto">
          <div className="w-full h-full flex flex-col justify-center items-center my-10 gap-10">
            <h2 className="text-5xl font-semibold text-LIGHT_GRAY_COLOR my-10">
              {t("pricingTitle")} {/* Localized pricing title */}
            </h2>

            {/* Email and VIN Input Section */}
            <div className="w-full max-w-md flex flex-col gap-4 mb-8">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-LIGHT_GRAY_COLOR mb-2"
                >
                  Email Address *
                </label>
                <input
                  ref={emailRef}
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Clear email error when user starts typing
                    if (validationErrors.email) {
                      setValidationErrors((prev) => ({ ...prev, email: "" }));
                    }
                  }}
                  placeholder="Enter your email address"
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-FIREBRICK_COLOR ${
                    validationErrors.email
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                {validationErrors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vin"
                  className="block text-sm font-medium text-LIGHT_GRAY_COLOR mb-2"
                >
                  VIN Number *
                </label>
                <input
                  ref={vinRef}
                  type="text"
                  id="vin"
                  value={vin}
                  onChange={(e) => {
                    setVin(e.target.value.toUpperCase());
                    // Clear VIN error when user starts typing
                    if (validationErrors.vin) {
                      setValidationErrors((prev) => ({ ...prev, vin: "" }));
                    }
                  }}
                  placeholder="Enter 17-character VIN"
                  maxLength={17}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-FIREBRICK_COLOR ${
                    validationErrors.vin ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {validationErrors.vin && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.vin}
                  </p>
                )}
              </div>
            </div>

            <div className="w-full flex flex-col-reverse md:flex-row gap-10 justify-center items-center ">
              {data_section.map((item, index) => (
                <div
                  key={index}
                  className={`w-full md:w-[380px] h-full flex flex-col justify-center items-center p-5 rounded-md border border-FIREBRICK_COLOR gap-5 ${
                    index === 2 ? "border-2" : ""
                  }`}
                >
                  <h3 className="text-xl font-bold text-LIGHT_GRAY_COLOR my-5">
                    {item.title}
                  </h3>

                  <h6 className="text-4xl font-semibold my-5 text-FIREBRICK_COLOR">
                    $ {item.price}
                  </h6>

                  <div className="w-full flex flex-col gap-2 my-10">
                    {item.features.map((ele, i) => (
                      <div key={i} className="w-full flex items-center gap-3">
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
                    <button
                      onClick={() => handleBuyReport(item.id)}
                      className="w-full bg-FIREBRICK_COLOR hover:bg-red-700 duration-200 text-white py-3 rounded-md font-semibold"
                    >
                      Buy {item.id} Report
                    </button>

                    <div className="border border-FIREBRICK_COLOR/40 my-4 w-full"></div>

                    <a
                      href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 hover:bg-green-700 duration-200 text-white py-2 w-full text-center rounded-md font-semibold"
                    >
                      {t("textOnWhatsapp")} {/* Localized WhatsApp text */}
                    </a>

                    <a
                      href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-200 hover:bg-gray-300 duration-200 text-black py-2 w-full text-center rounded-md font-semibold mt-5"
                    >
                      {t("bulkOrder")} {/* Localized bulk order text */}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <p className="my-10 text-sm font-semibold text-center text-LIGHT_GRAY_COLOR">
              {t("choosePlan")} {/* Localized plan description */}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PSection2;
