/**
 * Google Analytics 4 (GA4) Event Tracking Library
 *
 * Central helper library for all GA4 event tracking in the application.
 * Provides type-safe functions for tracking user actions and ecommerce events.
 *
 * Why centralized:
 * - Consistency: All tracking uses same format
 * - Type safety: TypeScript catches errors before runtime
 * - Maintainability: Easy to update tracking logic in one place
 * - Debugging: Console logs can be toggled globally
 */

import {
  TransactionData,
  SearchEventData,
  PlanSelectionData,
  CheckoutEventData,
  AuthEventData,
  GA4Item,
} from '@/types/analytics';

// Enable/disable debug logging
const DEBUG = process.env.NODE_ENV === 'development';

/**
 * Helper function to safely call gtag
 * Checks if gtag exists before calling (handles ad blockers, SSR)
 */
const safeGtag = (...args: any[]): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag(...args);
    if (DEBUG) {
      console.log('[GA4]', args);
    }
  } else if (DEBUG) {
    console.warn('[GA4] gtag not available:', args);
  }
};

/**
 * PRIORITY 1: REVENUE TRACKING
 */

/**
 * Track completed purchase (ecommerce purchase event)
 *
 * When to call: On payment success page load (after PayPal redirect)
 * What it tracks: Transaction ID, revenue, items purchased, VIN, discount
 *
 * GA4 Event: 'purchase'
 * Required for: Revenue reports, conversion tracking, ROI analysis
 */
export const trackPurchase = (data: TransactionData): void => {
  safeGtag('event', 'purchase', {
    transaction_id: data.transaction_id,
    value: data.value,
    currency: data.currency,
    items: data.items,
    // Custom parameters
    vin: data.vin,
    email: data.email,
    discount_applied: data.discount,
    plan_type: data.plan_type,
  });

  if (DEBUG) {
    console.log('[GA4 Purchase]', {
      id: data.transaction_id,
      revenue: `$${data.value}`,
      plan: data.plan_type,
    });
  }
};

/**
 * Track checkout initiation (begin_checkout event)
 *
 * When to call: When payment page loads (select-plan page)
 * What it tracks: Which plan selected, price, discount status
 *
 * GA4 Event: 'begin_checkout'
 * Required for: Conversion funnel, drop-off analysis
 */
export const trackBeginCheckout = (data: CheckoutEventData): void => {
  safeGtag('event', 'begin_checkout', {
    currency: 'USD',
    value: data.price,
    items: [
      {
        item_id: data.plan_id,
        item_name: data.plan_name,
        price: data.price,
        quantity: 1,
      },
    ],
    discount_applied: data.discount,
  });

  if (DEBUG) {
    console.log('[GA4 Begin Checkout]', {
      plan: data.plan_id,
      price: `$${data.price}`,
      discount: data.discount,
    });
  }
};

/**
 * Track payment info addition (when user interacts with PayPal)
 *
 * When to call: When PayPal button is clicked
 * What it tracks: Payment method selected
 *
 * GA4 Event: 'add_payment_info'
 * Required for: Payment funnel analysis
 */
export const trackAddPaymentInfo = (paymentType: string = 'paypal'): void => {
  safeGtag('event', 'add_payment_info', {
    payment_type: paymentType,
  });

  if (DEBUG) {
    console.log('[GA4 Add Payment Info]', paymentType);
  }
};

/**
 * PRIORITY 2: LEAD GENERATION TRACKING
 */

/**
 * Track VIN search (search event)
 *
 * When to call: When user searches for a VIN
 * What it tracks: Search term (VIN), location of search
 *
 * GA4 Event: 'search'
 * Required for: Lead generation metrics, user intent analysis
 */
export const trackSearch = (data: SearchEventData): void => {
  safeGtag('event', 'search', {
    search_term: data.search_term,
    search_location: data.location,
  });

  if (DEBUG) {
    console.log('[GA4 Search]', {
      vin: data.search_term,
      from: data.location,
    });
  }
};

/**
 * Track plan selection (select_item event)
 *
 * When to call: When user clicks "Buy Report" on pricing page
 * What it tracks: Which plan selected, price, user info
 *
 * GA4 Event: 'select_item'
 * Required for: Plan popularity analysis, conversion funnel
 */
export const trackSelectItem = (data: PlanSelectionData): void => {
  safeGtag('event', 'select_item', {
    item_list_id: 'pricing_plans',
    item_list_name: 'Pricing Plans',
    items: [
      {
        item_id: data.plan_id,
        item_name: data.plan_name,
        price: data.price,
      },
    ],
    vin: data.vin,
    email: data.email,
  });

  if (DEBUG) {
    console.log('[GA4 Select Item]', {
      plan: data.plan_id,
      price: `$${data.price}`,
    });
  }
};

/**
 * Track viewing pricing plans list (view_item_list event)
 *
 * When to call: When pricing page loads
 * What it tracks: All available plans displayed
 *
 * GA4 Event: 'view_item_list'
 * Required for: Top-of-funnel tracking
 */
export const trackViewItemList = (items: GA4Item[]): void => {
  safeGtag('event', 'view_item_list', {
    item_list_id: 'pricing_plans',
    item_list_name: 'Pricing Plans',
    items: items,
  });

  if (DEBUG) {
    console.log('[GA4 View Item List]', items.length, 'plans');
  }
};

/**
 * PRIORITY 3: USER ACQUISITION TRACKING
 */

/**
 * Track user sign up (sign_up event)
 *
 * When to call: After successful user registration
 * What it tracks: Registration method (email or Google)
 *
 * GA4 Event: 'sign_up'
 * Required for: User acquisition metrics, growth tracking
 */
export const trackSignUp = (data: AuthEventData): void => {
  safeGtag('event', 'sign_up', {
    method: data.method,
    user_id: data.user_id,
  });

  if (DEBUG) {
    console.log('[GA4 Sign Up]', {
      method: data.method,
    });
  }
};

/**
 * Track user login (login event)
 *
 * When to call: After successful user login
 * What it tracks: Login method (email or Google)
 *
 * GA4 Event: 'login'
 * Required for: User engagement metrics, returning user analysis
 */
export const trackLogin = (data: AuthEventData): void => {
  safeGtag('event', 'login', {
    method: data.method,
    user_id: data.user_id,
  });

  if (DEBUG) {
    console.log('[GA4 Login]', {
      method: data.method,
    });
  }
};

/**
 * ADDITIONAL TRACKING FUNCTIONS
 */

/**
 * Track custom event (generic event tracking)
 *
 * When to call: For any custom events not covered by standard events
 * What it tracks: Custom event name and parameters
 *
 * GA4 Event: custom
 * Required for: Flexible tracking of unique user actions
 */
export const trackCustomEvent = (eventName: string, params?: Record<string, any>): void => {
  safeGtag('event', eventName, params);

  if (DEBUG) {
    console.log('[GA4 Custom Event]', eventName, params);
  }
};

/**
 * Track form validation errors
 *
 * When to call: When user encounters validation error
 * What it tracks: Form name, field name, error message
 *
 * GA4 Event: 'form_error'
 * Required for: Form optimization, UX improvements
 */
export const trackFormError = (formName: string, fieldName: string, errorMessage: string): void => {
  safeGtag('event', 'form_error', {
    form_name: formName,
    field_name: fieldName,
    error_message: errorMessage,
  });

  if (DEBUG) {
    console.log('[GA4 Form Error]', {
      form: formName,
      field: fieldName,
      error: errorMessage,
    });
  }
};

/**
 * Set user properties (for segmentation)
 *
 * When to call: After user authentication
 * What it sets: User properties for GA4 audience segmentation
 */
export const setUserProperties = (properties: Record<string, any>): void => {
  safeGtag('set', 'user_properties', properties);

  if (DEBUG) {
    console.log('[GA4 User Properties]', properties);
  }
};

/**
 * Track page view (for SPAs)
 *
 * When to call: On route change in Next.js
 * What it tracks: Page path, page title
 *
 * Note: Next.js App Router handles this automatically, but this function
 * is available for manual tracking if needed
 */
export const trackPageView = (path: string, title?: string): void => {
  safeGtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
  });

  if (DEBUG) {
    console.log('[GA4 Page View]', path);
  }
};
