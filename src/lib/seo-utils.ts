import type { Metadata } from "next";

/**
 * SEO CONFIGURATION GUIDE
 *
 * IMPORTANT: Schema markup must contain REAL data only!
 * Google penalizes fake reviews, ratings, and misleading information.
 *
 * TODO LIST - Update these with real data:
 *
 * 1. Organization Schema (generateOrganizationStructuredData):
 *    - ✅ Social media links (already updated)
 *    - ⚠️ Add real aggregateRating when you have verified customer reviews
 *
 * 2. Product Schema (generateProductSchema):
 *    - ✅ Pricing is accurate
 *    - ⚠️ Remove or update when you have real customer reviews
 *
 * 3. LocalBusiness Schema (generateLocalBusinessSchema):
 *    - ⚠️ Add real phone number if you have customer support
 *    - ⚠️ Add real address if you have a physical location
 *    - ⚠️ Update geo coordinates to match your real location
 *    - ✅ Online service hours (24/7) are accurate
 *
 * 4. Review Collection:
 *    - Set up a review collection system (Trustpilot, Google Reviews, etc.)
 *    - Only add reviews to schema after verification
 *    - Include reviewer names, dates, and authentic feedback
 *
 * Safe to use AS-IS:
 * - FAQ Schema (based on common questions)
 * - Service Schema (describes your actual service)
 * - WebSite Schema (site search functionality)
 * - HowTo Schema (actual process steps)
 * - Breadcrumb Schema (navigation structure)
 * - ItemList Schema (manufacturer list)
 */

// Define supported locales
export const SUPPORTED_LOCALES = [
  "en",
  "ar",
  "az",
  "es",
  "fa",
  "hy",
  "pt",
  "ru",
  "ur",
] as const;
export const BASE_URL = "https://www.chinavehiclehistory.com";
export const DEFAULT_LOCALE = "en";

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

// Generate hreflang URLs for all locales
export function generateAlternateUrls(
  currentPath: string = "/"
): Record<string, string> {
  const languages = SUPPORTED_LOCALES.reduce((acc, lang) => {
    const path = currentPath === "/" ? "" : currentPath;
    acc[lang] = `${BASE_URL}/${lang}${path}`;
    return acc;
  }, {} as Record<string, string>);

  // Add x-default for SEO best practices
  languages["x-default"] = `${BASE_URL}/${DEFAULT_LOCALE}${
    currentPath === "/" ? "" : currentPath
  }`;

  return languages;
}

// Generate canonical URL for current locale and path
export function generateCanonicalUrl(
  locale: string,
  currentPath: string = "/",
  originalPathname?: string
): string {
  // If originalPathname is provided (from middleware header), use it
  // This ensures canonical URL matches what user sees in browser
  if (originalPathname) {
    return `${BASE_URL}${originalPathname === "/" ? "/" : originalPathname}`;
  }

  // Default behavior: include locale
  const path = currentPath === "/" ? "" : currentPath;
  return `${BASE_URL}/${locale}${path}`;
}

// Generate OpenGraph URL
export function generateOgUrl(
  locale: string,
  currentPath: string = "/"
): string {
  return generateCanonicalUrl(locale, currentPath);
}

// Country-specific keyword additions based on top customer countries
export function getCountrySpecificKeywords(locale: string): string[] {
  const countryKeywords: Record<string, string[]> = {
    en: [
      "chinese cars russia vin check",
      "chinese cars algeria decoder",
      "chinese cars belarus vin",
      "chinese cars uae dubai",
      "chinese cars azerbaijan vin",
      "chinese cars jordan vin check",
      "chinese cars ukraine decoder",
      "chinese cars usa america vin",
      "chinese cars ethiopia vin",
      "chinese cars kazakhstan vin",
      "chinese cars canada vin check",
      "byd vin decoder russia",
      "geely vin check uae",
      "great wall vin algeria",
      "changan vin belarus",
    ],
    ar: [
      "chinese cars uae",
      "dubai chinese car vin",
      "jetour uae vin check",
      "byd middle east vin",
      "chinese cars jordan",
      "algeria chinese cars",
      "ethiopia chinese vehicles",
    ],
    ru: [
      "китайские автомобили vin",
      "казахстан chinese cars",
      "byd vin код проверка",
      "китайские машины россия",
      "проверка vin китайских авто",
      "беларусь китайские авто",
      "украина китайские машины",
    ],
    es: [
      "coches chinos vin decoder",
      "vehiculos chinos america",
      "autos chinos vin",
    ],
    pt: [
      "carros chineses brasil vin",
      "byd brasil vin check",
      "veiculos chineses vin",
    ],
    az: [
      "chinese cars azerbaijan",
      "byd azerbaijan vin",
      "çin avtomobilləri vin",
    ],
  };

  return countryKeywords[locale] || [];
}

// SEO metadata generator for different page types
export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  currentPath?: string;
  locale: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
  originalPathname?: string; // Add this to pass original URL from middleware
}

export function generateSEOMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords,
    currentPath = "/",
    locale,
    ogTitle = title,
    ogDescription = description,
    noIndex = false,
    originalPathname, // Accept originalPathname
  } = config;

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    keywords,
    alternates: {
      canonical: generateCanonicalUrl(locale, currentPath, originalPathname), // Pass it to generateCanonicalUrl
      languages: generateAlternateUrls(currentPath),
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
    },
    twitter: {
      title: ogTitle,
      description: ogDescription,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
      },
    },
  };
}

// Helper to check if locale is RTL
export function isRTLLocale(locale: string): boolean {
  return ["ar", "ur", "fa"].includes(locale);
}

// Generate structured data for organization
export function generateOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "China Vehicle History Report | Chinese vin decoder",
    url: BASE_URL,
    logo: `${BASE_URL}/assets/logo/logo.jpeg`,
    description:
      "Free China VIN check, Chinese VIN decoder, and vehicle history reports for BYD, Great Wall, Geely, Changan and all Chinese vehicles",
    sameAs: [
      "https://www.linkedin.com/company/orient-inspect",
      "https://www.instagram.com/orientinspect/",
      "https://www.facebook.com/orientinspect",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    // TODO: Add aggregateRating only when you have real, verified reviews
    // TODO: Add offers structure if needed for Organization schema
  };
}

// Generate FAQ structured data
export function generateFAQStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How to check Chinese VIN number?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Enter your 17-character Chinese VIN number into our free VIN decoder at chinavehiclehistory.com. We instantly decode VINs for all major Chinese brands including BYD, Great Wall, Geely, Changan, Jetour, Chery, SAIC Motor, and Dongfeng. The process takes 2 minutes: locate your VIN on the dashboard or door jamb, enter it on our website, and view detailed vehicle information instantly.",
        },
      },
      {
        "@type": "Question",
        name: "What Chinese car brands do you support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We support all major Chinese vehicle manufacturers including BYD (Atto, Seal, Han, Dolphin, Tang, Song), Geely (Coolray, Atlas, Zeekr, Lynk & Co), Great Wall Motors (Haval, Ora, Tank, Wey, Poer), Changan (CS75, CS95, UNI-T), Jetour (X70, X90, Dashing), Chery (Tiggo, Arrizo), SAIC Motor (MG, Roewe, Maxus), Dongfeng, FAW Group, and BAIC. We also support Volvo and Polestar vehicles manufactured in China.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Chinese VIN check free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we provide free basic Chinese VIN decoding that shows manufacturer, model, and production information. For detailed vehicle history reports, we offer three affordable options: Basic Report ($1.99) with vehicle specifications, Standard Report ($14.99) with title information and accident reports, and Premium Report ($24.99) with all standard features plus maintenance records.",
        },
      },
      {
        "@type": "Question",
        name: "How accurate are Chinese VIN decoder results?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our Chinese VIN decoder uses official manufacturer databases and China's GB/T 16737-1997 VIN standard to provide highly accurate results. We decode manufacturer codes, model information, production year, assembly plant location, and vehicle specifications directly from the VIN structure used by Chinese automakers.",
        },
      },
      {
        "@type": "Question",
        name: "What countries do you support for Chinese VIN checks?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide Chinese VIN decoder service worldwide. Our top customer countries include Russia, Algeria, Belarus, United Arab Emirates (UAE), Azerbaijan, Jordan, Ukraine, United States (USA), Ethiopia, Kazakhstan, and Canada. Our service works for any Chinese-manufactured vehicle regardless of location, including BYD electric vehicles in America, MG vehicles in Middle East and Africa, and Geely cars in Eastern Europe and Central Asia.",
        },
      },
    ],
  };
}

// Generate Service structured data
export function generateServiceStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Chinese VIN Check and Vehicle History Reports",
    description:
      "Professional Chinese vehicle VIN decoding and comprehensive history reports for BYD, Geely, Great Wall, Changan and all major Chinese car brands. Get detailed vehicle specifications, title information, accident reports, and maintenance records.",
    provider: {
      "@type": "Organization",
      name: "China Vehicle History Report | Chinese vin decoder",
      url: BASE_URL,
    },
    serviceType: "Vehicle History Service",
    areaServed: [
      {
        "@type": "Country",
        name: "Russia",
      },
      {
        "@type": "Country",
        name: "Algeria",
      },
      {
        "@type": "Country",
        name: "Belarus",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
      {
        "@type": "Country",
        name: "Azerbaijan",
      },
      {
        "@type": "Country",
        name: "Jordan",
      },
      {
        "@type": "Country",
        name: "Ukraine",
      },
      {
        "@type": "Country",
        name: "United States",
      },
      {
        "@type": "Country",
        name: "Ethiopia",
      },
      {
        "@type": "Country",
        name: "Kazakhstan",
      },
      {
        "@type": "Country",
        name: "Canada",
      },
      {
        "@type": "Country",
        name: "Worldwide",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chinese Vehicle VIN Check Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Free Chinese VIN Check",
            description: "Free basic VIN decoding for Chinese vehicles",
          },
          price: "0",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Basic Vehicle History Report",
            description: "Vehicle specifications and basic history",
          },
          price: "1.99",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Standard Vehicle History Report",
            description:
              "Full specifications, title information, and accident reports",
          },
          price: "14.99",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Premium Vehicle History Report",
            description:
              "Complete history including all standard features plus maintenance records",
          },
          price: "24.99",
          priceCurrency: "USD",
        },
      ],
    },
  };
}

// Generate Product schema for VIN Decoder service
// NOTE: Only add aggregateRating and reviews when you have real, verified customer data
export function generateProductSchema() {
  // Money-back guarantee return policy
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "US",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
    refundType: "https://schema.org/FullRefund",
    description:
      "100% Money-Back Guarantee: If you're not satisfied with your report, we offer a full refund within 30 days of purchase. No questions asked. Contact us via email at laith@fanniai.com or WhatsApp at +962776424784 to process your refund request.",
  };

  // Digital product delivery details
  const shippingDetails = {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0",
      currency: "USD",
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "Worldwide",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 0,
        unitCode: "MIN",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 2,
        unitCode: "MIN",
      },
    },
  };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Chinese VIN Decoder & Vehicle History Report",
    description:
      "Professional Chinese vehicle VIN decoding service with comprehensive history reports for BYD, Geely, Great Wall, Changan and all Chinese car brands",
    image: [
      `${BASE_URL}/Premium_Report_page-0001.jpg`,
      `${BASE_URL}/pricing/mbr.jpg`,
    ],
    brand: {
      "@type": "Brand",
      name: "China Vehicle History Report | Chinese vin decoder",
    },
    offers: [
      {
        "@type": "Offer",
        name: "Basic Report",
        price: "1.99",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/en/pricing`,
        priceValidUntil: "2025-12-31",
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: shippingDetails,
      },
      {
        "@type": "Offer",
        name: "Standard Report",
        price: "14.99",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/en/pricing`,
        priceValidUntil: "2025-12-31",
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: shippingDetails,
      },
      {
        "@type": "Offer",
        name: "Premium Report",
        price: "24.99",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/en/pricing`,
        priceValidUntil: "2025-12-31",
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: shippingDetails,
      },
    ],
    // TODO: Add real aggregateRating when you have verified reviews
    // TODO: Add real review array when you collect customer reviews
  };
}

// Generate BreadcrumbList schema for navigation
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Generate LocalBusiness schema - Only use if you have a physical location
// NOTE: Update with real business address, phone, and coordinates
// Remove this function if you're a purely online service
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService", // Changed from LocalBusiness since it's an online service
    "@id": `${BASE_URL}/#business`,
    name: "China Vehicle History Report | Chinese vin decoder",
    image: `${BASE_URL}/assets/logo/logo.jpeg`,
    url: BASE_URL,
    // telephone: "+962776424784", // WhatsApp support available
    priceRange: "$0 - $25",
    // Remove physical address if not applicable
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [
      "https://www.linkedin.com/company/orient-inspect",
      "https://www.instagram.com/orientinspect/",
      "https://www.facebook.com/orientinspect",
    ],
  };
}

// Generate WebSite schema with SearchAction
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "China Vehicle History Report | Chinese vin decoder",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/en?vin={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// Generate HowTo schema for VIN checking
export function generateHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Check Chinese VIN Number",
    description:
      "Step-by-step guide to decode and check Chinese vehicle VIN numbers for BYD, Geely, Great Wall and other Chinese car brands",
    image: `${BASE_URL}/assets/logo/logo.jpeg`,
    totalTime: "PT2M",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "0",
    },
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Locate Your VIN",
        text: "Find your 17-character VIN number on your vehicle's dashboard, door jamb, or registration documents",
        // Remove image if you don't have real how-to images
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Enter VIN",
        text: "Enter your complete VIN number into our free Chinese VIN decoder tool",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "View Results",
        text: "Instantly view your vehicle's manufacturer, model, specifications, and history information",
      },
    ],
  };
}

// Generate ItemList schema for manufacturers
export function generateManufacturerListSchema(
  manufacturers: Array<{ name: string; slug: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Chinese Vehicle Manufacturers",
    description:
      "Complete list of Chinese car brands supported for VIN decoding and history reports",
    numberOfItems: manufacturers.length,
    itemListElement: manufacturers.map((manufacturer, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BASE_URL}/en/manufacturer/${manufacturer.slug}`,
      name: manufacturer.name,
    })),
  };
}
