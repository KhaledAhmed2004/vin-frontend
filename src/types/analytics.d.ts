/**
 * Google Analytics 4 Type Definitions
 * Defines TypeScript interfaces for GA4 gtag functions and ecommerce data
 */

// Extend Window interface to include gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// GA4 Ecommerce Item Interface
export interface GA4Item {
  item_id: string;
  item_name: string;
  price: number;
  quantity?: number;
  item_category?: string;
  item_variant?: string;
  discount?: number;
}

// Transaction Data Interface
export interface TransactionData {
  transaction_id: string;
  value: number;
  currency: string;
  items: GA4Item[];
  vin?: string;
  email?: string;
  discount?: boolean;
  plan_type?: string;
}

// Search Event Data
export interface SearchEventData {
  search_term: string;
  location: 'homepage' | 'pricing_page' | 'navbar';
}

// Plan Selection Event Data
export interface PlanSelectionData {
  plan_id: string;
  plan_name: string;
  price: number;
  vin?: string;
  email?: string;
}

// Checkout Event Data
export interface CheckoutEventData {
  plan_id: string;
  plan_name: string;
  price: number;
  discount: boolean;
}

// User Authentication Data
export interface AuthEventData {
  method: 'email' | 'google';
  user_id?: string;
}

export {};
