# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 14 application for Chinese Vehicle History Reports with VIN decoding capabilities. The application provides vehicle history reports, VIN checks, and detailed car information for Chinese vehicle brands (BYD, Geely, Great Wall, Changan, etc.).

**Key Technologies:**
- Next.js 14 (App Router)
- TypeScript
- Redux Toolkit with Redux Persist
- Firebase Authentication
- next-intl for internationalization
- Tailwind CSS with shadcn/ui components
- PayPal integration for payments
- OpenReplay for session tracking

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint the codebase
npm run lint
```

## Architecture

### Routing & Internationalization

The app uses **Next.js App Router** with a locale-based routing structure (`[locale]`). All routes are nested under `src/app/[locale]/`.

**Supported locales:** `en`, `ar`, `es`, `pt`, `az`, `hy`, `ur`, `fa`, `ru`

**RTL Support:** Arabic (`ar`), Urdu (`ur`), and Farsi (`fa`) locales render right-to-left. The middleware (`src/middleware.ts`) handles locale routing and automatically rewrites non-locale paths to `/en` internally while preserving clean URLs.

**Translation files:** Located in `/messages/{locale}.json`

**Routing configuration:** `src/i18n/routing.ts` defines locale settings using `next-intl`

### State Management (Redux)

The app uses Redux Toolkit with persistence via `redux-persist` (localStorage).

**Store location:** `src/redux/store.ts`

**Slices:**
- `auth` - User authentication state (Firebase auth), user profile, loading states
- `vin` - VIN search data, free/paid reports, report loading states

**Usage:**
- Import typed hooks from `src/redux/hooks.ts`: `useAppDispatch()` and `useAppSelector()`
- Async operations use thunks (located in `src/redux/features/{slice}/[slice]Thunk.ts`)

### Authentication Flow

Authentication uses **Firebase Authentication** (email/password and Google OAuth) with a backend API for session management.

**Firebase config:** `src/lib/firebase.ts`

**Auth service:** `src/services/authService.ts` handles:
- User registration (creates Firebase user → saves to MongoDB backend)
- Login (authenticates with Firebase → sends ID token to backend for session cookie)
- Google OAuth login
- Logout (signs out Firebase → clears backend session)

**Backend integration:** The backend receives Firebase ID tokens for verification and creates HTTP-only session cookies.

### API Integration

**Backend proxies configured in `next.config.mjs`:**
- `/api/*` → `http://142.93.172.196:5000/*`
- `/api2/*` → `http://142.93.172.196:5001/*`

**API base URL:** Configured in `src/services/api.ts` as `https://geniflix.com/backend`

### Component Structure

```
src/
├── app/[locale]/          # Next.js App Router pages
│   ├── (auth)/           # Auth pages (login, signup)
│   ├── blog/
│   ├── freevin/[vinId]/  # Dynamic VIN report pages
│   ├── manufacturer/     # Manufacturer pages
│   ├── pricing/
│   ├── report/           # Report details pages
│   ├── select-plan/
│   └── user/             # Protected user pages (dashboard)
├── components/
│   ├── auth/             # Login/Signup components
│   ├── authpages/        # Dashboard, Reports, MiniReport
│   ├── business_api/     # API-related components
│   ├── layout/           # Navbar, Footer
│   ├── pages/            # Home, Pricing, Blog, Manufactures
│   ├── Select-Plan/      # Plan selection components
│   ├── ui/               # shadcn/ui components
│   └── utils/
├── redux/
│   ├── features/
│   │   ├── auth/         # Auth slice, thunks, reducers
│   │   └── vin/          # VIN slice, thunks, reducers
│   ├── store.ts
│   └── hooks.ts          # Typed Redux hooks
├── services/
│   ├── api.ts            # API base URLs
│   └── authService.ts    # Firebase auth operations
├── i18n/
│   ├── routing.ts        # Locale configuration
│   └── request.ts        # Server-side i18n utilities
├── hooks/                # Custom hooks
├── lib/                  # Utilities (Firebase, SEO utils, etc.)
├── types/                # TypeScript type definitions
└── middleware.ts         # Next.js middleware for i18n routing
```

### Report Types

The application handles two types of vehicle reports:

1. **Free Reports** - Basic VIN checks accessible without payment
2. **Paid Reports** - Comprehensive vehicle history with full details

**Report components are organized by type:**
- `src/components/authpages/Report/ReportDetails/FreeReport.tsx` & `FreeSections/`
- `src/components/authpages/Report/ReportDetails/PaidReport.tsx` & `PaidSections/`

### Styling

- **Tailwind CSS** with custom configuration (`tailwind.config.ts`)
- **RTL plugin** (`tailwindcss-rtl`) for right-to-left language support
- **shadcn/ui** components (`components.json` configured with "new-york" style)
- Custom color palette defined for brand colors (FIREBRICK, DARK_SLATE_GRAY, etc.)
- Custom animations: gradient-x, slide-up, float, fade-in

### Path Aliases

TypeScript path aliases are configured in `tsconfig.json`:
- `@/*` maps to `./src/*`

## Important Notes

- The middleware handles both localized routes (`/en/pricing`) and non-localized routes (`/pricing`) by rewriting to `/en` internally
- Redux state persists to localStorage, so auth and VIN data survive page refreshes
- Firebase authentication tokens are sent to the backend API for session management
- The app supports multiple API backends via Next.js rewrites
- All user-facing pages support 9 languages with full RTL support for Arabic, Urdu, and Farsi
- Protected routes (e.g., `/user/dashboard`) require authentication
- PayPal integration is used for payment processing
- OpenReplay is integrated for session replay and analytics

## Payment System Architecture

The application implements a comprehensive payment system using PayPal integration with alternative WhatsApp payment options. This section details the complete payment flow from start to finish.

### Payment Configuration

**PayPal Integration:**
- Package: `@paypal/react-paypal-js` v8.5.0
- Client ID: Configured via `NEXT_PUBLIC_PAYPAL_CLIENT_ID` environment variable
- Currency: USD
- Intent: capture

**Backend API:** `https://geniflix.com/backend` (configured in [src/services/api.ts](src/services/api.ts))

### Pricing Plans

The application offers three report tiers:

1. **Basic Plan - $1.99**
   - Vehicle specifications only
   - Entry-level report for basic vehicle information

2. **Standard Plan - $14.99** (Most Popular)
   - Vehicle specifications
   - Title information
   - Accident reports
   - Theft records
   - Water/Fire damage indicators
   - Taxi/Commercial usage history
   - Parts damage verification
   - Odometer verification

3. **Premium Plan - $24.99**
   - All standard features
   - Maintenance records and service history
   - Additional premium data flags

**Discount System:** 10% discount can be applied via URL parameter `?discount=true`, reducing prices proportionally.

### Complete Payment Flow

#### Step 1: Entry Points

**From Home Page:**
- Component: [src/components/pages/Home/HSections/HSection4.tsx:51](src/components/pages/Home/HSections/HSection4.tsx#L51)
- User clicks "View Pricing Plans" button
- Navigates to `/{locale}/pricing`

**From Report Details (Upsell):**
- Component: [src/components/authpages/Report/ReportDetails/PaidSections/PaidSection3.tsx](src/components/authpages/Report/ReportDetails/PaidSections/PaidSection3.tsx)
- Shows locked premium features with "Standard Report Only" or "Premium Report Only" labels
- Links navigate to: `/{locale}/select-plan?vin={vin}&email={email}&plan={planType}`

#### Step 2: Pricing Page (`/pricing`)

**Route:** [src/app/[locale]/pricing/page.tsx](src/app/[locale]/pricing/page.tsx)

**Main Component:** [src/components/pages/Pricing/PSections/PSection2.tsx](src/components/pages/Pricing/PSections/PSection2.tsx)

**User Actions:**
1. **Input VIN** (17-character validation) - Line 14
2. **Input Email** (format validation) - Line 15
3. **Select Plan** (Basic/Standard/Premium) - Lines 30-62

**Validation Logic** (Lines 90-121):
```typescript
- Email: Must match email format regex
- VIN: Must be exactly 17 characters
- On error: Scrolls to invalid field, shows focus ring, displays toast error
- On success: Navigates to /{locale}/select-plan?vin={vin}&email={email}&plan={planId}
```

#### Step 3: Select Plan Page (Payment Page)

**Route:** [src/app/[locale]/select-plan/page.tsx](src/app/[locale]/select-plan/page.tsx)

**Main Payment Component:** [src/components/Select-Plan/SelectSection2.tsx](src/components/Select-Plan/SelectSection2.tsx) - **CRITICAL COMPONENT**

**URL Parameters Extracted** (Lines 22-25):
- `vin`: Vehicle identification number
- `email`: User's email for report delivery
- `plan`: Selected plan (basic/standard/premium)
- `discount`: Boolean flag for 10% discount application

**PayPal Provider Setup** (Lines 174-179):
```typescript
<PayPalScriptProvider
  options={{
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID,
    currency: "USD",
    intent: "capture",
  }}
>
```

**PayPal Buttons Configuration** (Lines 181-189):
- Style: vertical layout, silver color, rectangular shape, 40px height

#### Step 4: Payment Processing

**Order Creation** (Lines 194-209):
```typescript
createOrder: async (data, actions) => {
  return actions.order.create({
    intent: "CAPTURE",
    purchase_units: [{
      amount: {
        currency_code: "USD",
        value: discountedPrice // Calculated with 10% discount if applicable
      },
      custom_id: `${vin}-${email}-${planId}${discount ? "-discount" : ""}`
    }]
  });
}
```

**Custom Order ID Format:** `VIN-EMAIL-PLAN[-discount]`
- Example: `LSGC5AD52HG123456-user@email.com-standard-discount`
- Used for backend tracking and verification

**Payment Approval & Backend Integration** (Lines 210-290):

1. **Capture Payment** (Lines 217-219):
   ```typescript
   const order = await actions.order.capture();
   const orderId = data.orderID;
   setIsProcessingPayment(true); // Prevents double-submission
   ```

2. **Backend API Call** (Lines 221-235):
   ```typescript
   POST ${API_BASE_URL}/api/email/report/paid

   Payload: {
     orderId: string,    // PayPal order ID for verification
     email: string,      // Report delivery email
     vin: string,        // Vehicle VIN for report generation
     plan: string,       // basic/standard/premium
     discount: boolean   // Discount flag for price verification
   }
   ```

3. **Backend Processing:**
   - Verifies PayPal order with PayPal API
   - Generates vehicle history report based on plan tier
   - Sends PDF report to user's email
   - Stores transaction record in MongoDB

4. **Robust Error Handling** (Lines 237-289):

   **504 Gateway Timeout (Lines 238-261):**
   - Payment captured successfully but report generation takes time
   - **Action:** Redirect to success page anyway
   - **Reason:** Report will be sent via email asynchronously

   **Network Errors (Lines 264-267):**
   - No response from server
   - **Action:** Redirect to success page
   - **Reason:** Payment already captured, backend processes asynchronously

   **Fetch Errors (Lines 277-284):**
   - Failed to fetch errors
   - **Action:** Redirect to success page
   - **Reason:** Ensures user knows payment succeeded

   **Other Errors (Lines 287-288):**
   - Show error toast
   - Payment may have failed

5. **Success Redirect:**
   ```typescript
   router.push(`/${locale}/payment-success`);
   ```

**PayPal Error Handler** (Lines 190-193):
```typescript
onError: (err) => {
  console.error("PayPal Error:", err);
  toast.error(translations.paymentError);
}
```

#### Step 5: Payment Success Page

**Route:** [src/app/[locale]/payment-success/page.tsx](src/app/[locale]/payment-success/page.tsx)

**Features:**
- Large green checkmark icon for success confirmation
- Success message from translations (`Pricing.SuccessModal.title` and `.message`)
- Two navigation buttons:
  1. **Return to Home** → `/{locale}`
  2. **Go to Dashboard** → `/{locale}/user/dashboard` (to view purchased reports)

#### Step 6: Report Access

**User Reports Retrieved via Redux:**
- Thunk: [src/redux/features/vin/vinThunk.ts:9](src/redux/features/vin/vinThunk.ts#L9)
- Endpoint: `GET ${API_BASE_URL}/api/reports/${email}`
- Response: `{ freeReports: [], paidReports: [] }`

**Report Details:**
- Component: [src/components/authpages/Report/ReportDetails/ReportDetails.tsx:40](src/components/authpages/Report/ReportDetails/ReportDetails.tsx#L40)
- Endpoint: `GET ${API_BASE_URL}/api/reports/details/${reportId}?email=${email}`

**Dashboard Display:**
- Route: [src/app/[locale]/user/dashboard/page.tsx](src/app/[locale]/user/dashboard/page.tsx)
- Shows all purchased reports with access to full details

### Alternative Payment Method: WhatsApp

**Location:** [src/components/Select-Plan/SelectSection2.tsx:296-320](src/components/Select-Plan/SelectSection2.tsx#L296-L320)

**Features:**
- WhatsApp number: `+962776424784`
- Pre-filled message with VIN and plan details
- Two CTAs:
  1. **"Text on WhatsApp"** - Direct payment via WhatsApp chat
  2. **"Bulk Order"** - For multiple report purchases
- Disabled during PayPal payment processing to prevent confusion
- Fully localized for all supported languages

### State Management for Payments

**Payment Processing State:**
- **Location:** Component local state in [SelectSection2.tsx:19-20](src/components/Select-Plan/SelectSection2.tsx#L19-L20)
- **State:** `isProcessingPayment` (boolean)
- **Purpose:** Prevents double-submission, shows loading overlay
- **NOT stored in Redux** - ephemeral UI state only

**User Reports State (Redux):**
- **Slice:** [src/redux/features/vin/vinSlice.ts](src/redux/features/vin/vinSlice.ts)
- **State:**
  ```typescript
  userPaidReports: any[]       // Line 15
  userFreeReports: any[]       // Line 16
  userReportsLoading: boolean  // Line 17
  userReportsError: any        // Line 18
  ```
- **Actions:**
  - `fetchUserReportsByEmail` - Loads all user reports (Lines 65-78)
  - Dispatched from dashboard to populate user's report list

**User Email (Redux):**
- **Slice:** [src/redux/features/auth/authSlice.ts:8](src/redux/features/auth/authSlice.ts#L8)
- **Purpose:** Used for payment and report retrieval if user is authenticated
- **Persistence:** Stored in localStorage via redux-persist

### Payment Flow Diagram

```
┌─────────────┐
│  Home Page  │
│  "Pricing"  │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────┐
│  Pricing Page (/pricing)        │
│  • Enter VIN (17 chars)         │
│  • Enter Email (validated)      │
│  • Select Plan (Basic/Std/Prem) │
└──────┬──────────────────────────┘
       │ Validation ✓
       ▼
┌────────────────────────────────────────┐
│  Select Plan (/select-plan)            │
│  • Show selected plan                  │
│  • Display PayPal buttons              │
│  • Alternative: WhatsApp payment       │
└──────┬─────────────────────────────────┘
       │ User clicks PayPal
       ▼
┌────────────────────────────────────────┐
│  PayPal Modal (SDK)                    │
│  • User logs into PayPal               │
│  • User approves payment               │
└──────┬─────────────────────────────────┘
       │ Payment captured
       ▼
┌────────────────────────────────────────┐
│  Frontend Processing                   │
│  1. actions.order.capture()            │
│  2. Set loading state                  │
│  3. POST /api/email/report/paid        │
│     - orderId (PayPal)                 │
│     - email, vin, plan, discount       │
└──────┬─────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│  Backend Processing                    │
│  1. Verify PayPal order                │
│  2. Generate report (Basic/Std/Prem)   │
│  3. Send PDF to email                  │
│  4. Store transaction in MongoDB       │
└──────┬─────────────────────────────────┘
       │ (Async - may take time)
       │
       ▼
┌────────────────────────────────────────┐
│  Redirect to Success Page              │
│  • Show success message                │
│  • "Go to Dashboard" button            │
│  • "Return to Home" button             │
└──────┬─────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│  Dashboard (/user/dashboard)           │
│  • List all paid reports               │
│  • Click to view report details        │
│  • Download PDF (if available)         │
└────────────────────────────────────────┘
```

### Key Payment Files Reference

| File | Purpose | Key Lines |
|------|---------|-----------|
| [src/components/Select-Plan/SelectSection2.tsx](src/components/Select-Plan/SelectSection2.tsx) | Main payment component with PayPal integration | 174-290 (PayPal setup & processing) |
| [src/components/pages/Pricing/PSections/PSection2.tsx](src/components/pages/Pricing/PSections/PSection2.tsx) | Pricing cards with plan selection | 90-121 (validation & navigation) |
| [src/app/[locale]/payment-success/page.tsx](src/app/[locale]/payment-success/page.tsx) | Payment confirmation page | Full file |
| [src/redux/features/vin/vinSlice.ts](src/redux/features/vin/vinSlice.ts) | Report state management | 15-18 (report arrays) |
| [src/redux/features/vin/vinThunk.ts](src/redux/features/vin/vinThunk.ts) | Report fetching logic | 9 (API call) |
| [src/services/api.ts](src/services/api.ts) | Backend URL configuration | Line 6 |

### Payment Error Handling Strategy

The payment system implements graceful degradation:

1. **Payment Captured = Success:** Once PayPal captures payment, the transaction is considered successful
2. **Backend Timeout is OK:** If report generation takes >30 seconds, user still sees success page
3. **Async Report Delivery:** Reports are always sent via email, so immediate API response isn't critical
4. **User Never Sees Backend Failures:** All backend errors result in success page redirect (payment already captured)
5. **Frontend Errors Only:** Only PayPal SDK errors (payment not captured) show error messages

This approach ensures users never think payment failed when it actually succeeded.

### Testing Payment Flow

**Test Accounts:** Use PayPal sandbox credentials (configured in PayPal developer dashboard)

**Test Scenarios:**
1. Happy path: Complete payment and verify email delivery
2. Discount: Add `?discount=true` to select-plan URL and verify 10% discount applied
3. Backend timeout: Verify user still reaches success page even if API is slow
4. Invalid VIN/Email: Test validation on pricing page
5. WhatsApp flow: Test WhatsApp link generation with different plans

## Environment Variables

The application requires Firebase and PayPal configuration in `.env`:
```
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=
```
