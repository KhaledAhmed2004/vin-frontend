'use client'
import React from "react";
import { CheckCircle2 } from "lucide-react";
import APIPricingHeader from "./PricingHeader";
import { useTranslations } from "next-intl";


export function APIPricingCards() {
  const  t  = useTranslations("BusinessApi");
  const pricingPlans = [
    {
      title: t("priceCard.plans.0.title"),
      price: t("priceCard.plans.0.price"),
      priceDetails: t("priceCard.plans.0.priceDetails"),
      features: [
        t("priceCard.plans.0.features.0"),
        t("priceCard.plans.0.features.1"),
        t("priceCard.plans.0.features.2"),
      ],
      billingDetails: {
        fees: 100,
        credit: 250
      },
      highlight: false
    },
    {
      title: t("priceCard.plans.1.title"),
      price: t("priceCard.plans.1.price"),
      priceDetails: t("priceCard.plans.1.priceDetails"),
      features: [
        t("priceCard.plans.1.features.0"),
        t("priceCard.plans.1.features.1"),
        t("priceCard.plans.1.features.2"),
      ],
      billingDetails: {
        fees: 100,
        credit: 400
      },
      highlight: true
    },
    {
      title: t("priceCard.plans.2.title"),
      price: t("priceCard.plans.2.price"),
      priceDetails: t("priceCard.plans.2.priceDetails"),
      features: [
        t("priceCard.plans.2.features.0"),
        t("priceCard.plans.2.features.1"),
        t("priceCard.plans.2.features.2"),
        t("priceCard.plans.2.features.3"),
      ],
      billingDetails: {
        fees: 100,
        credit: 900
      },
      highlight: false
    }
  ];
  
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+962776424784", "_blank");
  };

  return (
    <div className="py-16 px-4 max-w-6xl mx-auto">
      <div className="my-16">
        <APIPricingHeader />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {pricingPlans.map((plan) => (
          <div 
            key={plan.title}
            className={`
              relative border rounded-2xl p-6 
              ${plan.highlight 
                ? 'border-red-500 dark:border-red-400 shadow-xl bg-gradient-to-br from-white to-red-50 dark:from-gray-900 dark:to-red-900/20' 
                : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'}
              transform transition-all duration-300 hover:-translate-y-2
            `}
          >
            {plan.highlight && (
              <div className="absolute top-0  ltr:right-0 rtl:left-0 m-4 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
                {t("priceCard.plans.1.highlight")}
              </div>
            )}
            <h3 className={`
              text-2xl font-bold mb-4 
              ${plan.highlight 
                ? 'text-red-600 dark:text-red-400' 
                : 'text-gray-900 dark:text-white'}
            `}>
              {plan.title}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">
                {plan.price}
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {plan.priceDetails}
              </span>
            </div>
            <div className="mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {t("priceCard.plans.0.billingDetails.fees")}: ${plan.billingDetails.fees} + ${plan.billingDetails.credit} {t("priceCard.plans.0.billingDetails.credit")}
              </p>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li 
                  key={feature} 
                  className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-500 dark:text-red-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <button 
              onClick={handleWhatsAppClick} 
              className={`
                w-full py-3 px-4 rounded-full text-center font-bold transition-all duration-300
                ${plan.highlight 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'border border-red-500 text-red-500 hover:bg-red-50'}
              `}
            >
              {t("priceCard.ctaButton")}
              
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
