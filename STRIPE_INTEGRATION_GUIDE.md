# Complete Stripe Integration Guide

**Project:** Chinese Vehicle History Reports
**Current Payment System:** PayPal
**Goal:** Add Stripe as an additional payment option alongside PayPal

---

## Table of Contents

1. [Current PayPal Implementation Analysis](#1-current-paypal-implementation-analysis)
2. [Stripe Integration Approach 1: Payment Intent (Similar to PayPal)](#2-stripe-integration-approach-1-payment-intent-similar-to-paypal)
3. [Stripe Integration Approach 2: Checkout Session (Hosted Payment)](#3-stripe-integration-approach-2-checkout-session-hosted-payment)
4. [Comparison: Approach 1 vs Approach 2](#4-comparison-approach-1-vs-approach-2)
5. [Recommended Approach](#5-recommended-approach)
6. [Step-by-Step Implementation Guide](#6-step-by-step-implementation-guide)
7. [Testing Guide](#7-testing-guide)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Current PayPal Implementation Analysis

### 1.1 How PayPal Works in Your App

**Current Flow:**

```
User Journey:
┌─────────────┐
│ Pricing     │ → User enters VIN, Email, selects plan
│ Page        │
└──────┬──────┘
       ↓
┌─────────────┐
│ Payment     │ → PayPal buttons load on same page
│ Page        │ → User clicks PayPal button
└──────┬──────┘ → PayPal modal opens (stays on your site)
       ↓
┌─────────────┐
│ PayPal      │ → User logs in and approves payment
│ Modal       │ → Payment captured immediately
└──────┬──────┘
       ↓
┌─────────────┐
│ Frontend    │ → Captures payment via PayPal SDK
│ Processing  │ → Saves transaction to sessionStorage
└──────┬──────┘ → Calls backend API with orderId
       ↓
┌─────────────┐
│ Backend     │ → Verifies PayPal orderId
│ Processing  │ → Generates report
└──────┬──────┘ → Sends email with PDF
       ↓
┌─────────────┐
│ Success     │ → Shows success message
│ Page        │ → Tracks GA4 purchase event
└─────────────┘
```

### 1.2 Key Components

**File: `src/components/Select-Plan/SelectSection2.tsx`**

**Lines 201-207: PayPal Provider Setup**
```typescript
<PayPalScriptProvider
  options={{
    clientId: NEXT_PUBLIC_PAYPAL_CLIENT_ID,
    currency: "USD",
    intent: "capture",
  }}
>
```

**Lines 221-235: Order Creation**
```typescript
createOrder: async (data, actions) => {
  return actions.order.create({
    intent: "CAPTURE",
    purchase_units: [{
      amount: {
        currency_code: "USD",
        value: discountedPrice
      },
      custom_id: `${vin}-${email}-${planId}${discount ? "-discount" : ""}`
    }]
  });
}
```

**Lines 237-290: Payment Approval Handler**
```typescript
onApprove: async (data, actions) => {
  // 1. Capture payment
  const order = await actions.order.capture();
  const orderId = data.orderID;

  setIsProcessingPayment(true);

  // 2. Save transaction to sessionStorage
  saveTransaction({
    transaction_id: orderId,
    value: parseFloat(discountedPrice),
    currency: "USD",
    items: [...],
    vin, email, discount, plan_type: planId
  });

  // 3. Call backend API
  const response = await fetch(`${API_BASE_URL}/api/email/report/paid`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      orderId,
      email,
      vin,
      plan: planId,
      discount
    }),
  });

  // 4. Handle response (graceful error handling)
  if (response.status === 504 || /* network errors */) {
    // Redirect to success anyway (payment captured)
    window.location.href = `/${locale}/payment-success`;
  }
}
```

### 1.3 Backend API Endpoint

**Endpoint:** `POST https://geniflix.com/backend/api/email/report/paid`

**Request Payload:**
```json
{
  "orderId": "PAYPAL_ORDER_ID",
  "email": "user@example.com",
  "vin": "ABC12345678901234",
  "plan": "standard",
  "discount": false
}
```

**Backend Actions:**
1. Verify `orderId` with PayPal API
2. Generate vehicle report based on plan
3. Send PDF to user's email
4. Store transaction in MongoDB
5. Return success response

### 1.4 Why PayPal Works This Way

**Advantages:**
- ✅ User stays on your website (modal, not redirect)
- ✅ Full control over UI/UX
- ✅ sessionStorage works (no page navigation)
- ✅ Easy GA4 tracking
- ✅ Immediate payment capture
- ✅ Single backend API endpoint

**Technical Details:**
- **PayPal SDK:** Client-side JavaScript library
- **Payment Capture:** Frontend captures payment, backend verifies
- **Data Persistence:** sessionStorage between payment and success page
- **Error Handling:** Graceful degradation (504/network errors → success)

---

## 2. Stripe Integration Approach 1: Payment Intent (Similar to PayPal)

### 2.1 Overview

**Goal:** Implement Stripe exactly like PayPal - user stays on your site, payment happens in embedded form, same backend API pattern.

**This approach mimics PayPal's flow:**
- Embedded payment form (card input on your page)
- Frontend creates payment intent
- Frontend confirms payment
- Same backend API call with payment ID

### 2.2 How It Works

```
User Journey (Similar to PayPal):
┌─────────────┐
│ Pricing     │ → User enters VIN, Email, selects plan
│ Page        │
└──────┬──────┘
       ↓
┌─────────────┐
│ Payment     │ → User chooses Stripe (tab or button)
│ Page        │ → Stripe card form loads (embedded on your page)
└──────┬──────┘ → User enters card details
       ↓
┌─────────────┐
│ Stripe Form │ → User clicks "Pay" button
│ (Embedded)  │ → Frontend creates PaymentIntent
└──────┬──────┘ → Frontend confirms payment
       ↓
┌─────────────┐
│ Frontend    │ → Payment confirmed
│ Processing  │ → Saves transaction to sessionStorage
└──────┬──────┘ → Calls backend API with paymentIntentId
       ↓
┌─────────────┐
│ Backend     │ → Verifies paymentIntentId with Stripe
│ Processing  │ → Generates report
└──────┬──────┘ → Sends email
       ↓
┌─────────────┐
│ Success     │ → Shows success message
│ Page        │ → Tracks GA4 purchase event
└─────────────┘
```

### 2.3 Technical Architecture

**Frontend Components:**

1. **Stripe Provider Setup** (similar to PayPal)
```typescript
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

<Elements stripe={stripePromise}>
  <StripePaymentForm />
</Elements>
```

2. **Payment Intent Creation** (similar to PayPal createOrder)
```typescript
// Frontend creates payment intent
const response = await fetch('/api/stripe/create-payment-intent', {
  method: 'POST',
  body: JSON.stringify({
    amount: discountedPrice * 100, // Stripe uses cents
    vin, email, plan: planId, discount
  })
});

const { clientSecret, paymentIntentId } = await response.json();
```

3. **Payment Confirmation** (similar to PayPal onApprove)
```typescript
const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
  payment_method: {
    card: cardElement,
    billing_details: { email }
  }
});

if (paymentIntent.status === 'succeeded') {
  // Save to sessionStorage
  saveTransaction({
    transaction_id: paymentIntent.id,
    value: parseFloat(discountedPrice),
    ...
  });

  // Call backend (SAME endpoint as PayPal)
  await fetch(`${API_BASE_URL}/api/email/report/paid`, {
    method: "POST",
    body: JSON.stringify({
      orderId: paymentIntent.id,  // Stripe payment intent ID
      email, vin, plan: planId, discount
    })
  });

  // Redirect to success
  window.location.href = `/${locale}/payment-success`;
}
```

### 2.4 Backend Changes Required

**Option A: Modify Existing Endpoint (Minimal Change)**

**Endpoint:** `POST /api/email/report/paid` (same endpoint)

**Updated Payload:**
```json
{
  "orderId": "PAYPAL_ORDER_ID or STRIPE_PAYMENT_INTENT_ID",
  "paymentMethod": "paypal" | "stripe",  // NEW FIELD
  "email": "user@example.com",
  "vin": "ABC123",
  "plan": "standard",
  "discount": false
}
```

**Backend Logic:**
```javascript
if (paymentMethod === 'paypal') {
  // Existing PayPal verification
  const paypalOrder = await verifyPayPalOrder(orderId);
  if (!paypalOrder) return error;
} else if (paymentMethod === 'stripe') {
  // NEW: Stripe verification
  const stripePayment = await stripe.paymentIntents.retrieve(orderId);
  if (stripePayment.status !== 'succeeded') return error;
}

// Rest of the code stays the same (report generation, email)
```

**Option B: New Endpoint (Keep Existing Untouched)**

**New Endpoint:** `POST /api/stripe/email/report/paid`

**Payload:** Same structure as PayPal
```json
{
  "paymentIntentId": "pi_xxx",
  "email": "user@example.com",
  "vin": "ABC123",
  "plan": "standard",
  "discount": false
}
```

**Backend Logic:** Copy entire PayPal logic, replace PayPal verification with Stripe

### 2.5 Required New Backend Endpoints

**1. Create Payment Intent**

**Endpoint:** `POST /api/stripe/create-payment-intent`

**Request:**
```json
{
  "amount": 1349,  // cents (13.49 USD)
  "vin": "ABC123",
  "email": "user@mail.com",
  "plan": "standard",
  "discount": false
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxx_secret_yyy",
  "paymentIntentId": "pi_xxx"
}
```

**Backend Code:**
```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/stripe/create-payment-intent', async (req, res) => {
  const { amount, vin, email, plan, discount } = req.body;

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount, // in cents
    currency: 'usd',
    metadata: { vin, email, plan, discount: discount ? 'true' : 'false' }
  });

  res.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id
  });
});
```

### 2.6 Frontend Implementation Details

**New File:** `src/components/Select-Plan/StripePaymentForm.tsx`

```typescript
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';

export default function StripePaymentForm({
  vin, email, planId, discountedPrice, discount
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      // 1. Create payment intent
      const intentResponse = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(parseFloat(discountedPrice) * 100),
          vin, email, plan: planId, discount
        })
      });

      const { clientSecret, paymentIntentId } = await intentResponse.json();

      // 2. Confirm payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: { email }
          }
        }
      );

      if (error) {
        toast.error(error.message);
        setProcessing(false);
        return;
      }

      if (paymentIntent.status === 'succeeded') {
        // 3. Save transaction
        saveTransaction({
          transaction_id: paymentIntent.id,
          value: parseFloat(discountedPrice),
          currency: 'USD',
          items: [{ item_id: planId, item_name: planName, price: discountedPrice }],
          vin, email, discount, plan_type: planId
        });

        // 4. Call backend
        const response = await fetch(`${API_BASE_URL}/api/email/report/paid`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: paymentIntent.id,
            paymentMethod: 'stripe',
            email, vin, plan: planId, discount
          })
        });

        // 5. Same error handling as PayPal
        if (response.status === 504 || !response.ok) {
          window.location.href = `/${locale}/payment-success`;
          return;
        }

        window.location.href = `/${locale}/payment-success`;
      }
    } catch (error) {
      console.error('Stripe error:', error);
      toast.error('Payment failed');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': { color: '#aab7c4' }
            }
          }
        }}
      />
      <button type="submit" disabled={!stripe || processing}>
        {processing ? 'Processing...' : `Pay $${discountedPrice}`}
      </button>
    </form>
  );
}
```

**Modified File:** `src/components/Select-Plan/SelectSection2.tsx`

Add payment method selection:

```typescript
const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'stripe'>('paypal');

return (
  <div>
    {/* Payment Method Tabs */}
    <div className="flex gap-4 mb-6">
      <button
        onClick={() => setPaymentMethod('paypal')}
        className={paymentMethod === 'paypal' ? 'active' : ''}
      >
        PayPal
      </button>
      <button
        onClick={() => setPaymentMethod('stripe')}
        className={paymentMethod === 'stripe' ? 'active' : ''}
      >
        Stripe
      </button>
    </div>

    {/* Conditional Rendering */}
    {paymentMethod === 'paypal' && (
      <PayPalScriptProvider {...}>
        {/* Existing PayPal buttons */}
      </PayPalScriptProvider>
    )}

    {paymentMethod === 'stripe' && (
      <Elements stripe={stripePromise}>
        <StripePaymentForm
          vin={vin}
          email={email}
          planId={planId}
          discountedPrice={discountedPrice}
          discount={discount}
        />
      </Elements>
    )}

    {/* WhatsApp option (always visible) */}
  </div>
);
```

### 2.7 Advantages of Approach 1

✅ **Similar to PayPal:** Same user experience, stays on your site
✅ **sessionStorage Works:** No page navigation, GA4 tracking easy
✅ **Same Backend Pattern:** Can reuse existing API endpoint
✅ **Full UI Control:** Customize payment form to match your design
✅ **No Redirects:** User never leaves your website

### 2.8 Disadvantages of Approach 1

❌ **Backend Changes Required:** Need to add Stripe verification logic
❌ **More Frontend Code:** Need to build payment form component
❌ **PCI Compliance:** Card data on your page (though Stripe Elements handles it)
❌ **More Complex:** Payment intent creation + confirmation flow

---

## 3. Stripe Integration Approach 2: Checkout Session (Hosted Payment)

### 3.1 Overview

**Goal:** Use Stripe's hosted checkout page - user redirects to Stripe, completes payment, redirects back to success page.

**This approach is different from PayPal:**
- User leaves your site (redirects to Stripe)
- Stripe handles entire payment UI
- Webhook notifies your backend
- Less frontend code, more backend webhooks

### 3.2 How It Works

```
User Journey (Different from PayPal):
┌─────────────┐
│ Pricing     │ → User enters VIN, Email, selects plan
│ Page        │
└──────┬──────┘
       ↓
┌─────────────┐
│ Payment     │ → User clicks "Pay with Stripe"
│ Page        │ → Frontend creates Checkout Session
└──────┬──────┘ → User redirects to Stripe (leaves your site)
       ↓
┌─────────────┐
│ Stripe      │ → User enters card details on Stripe's page
│ Checkout    │ → Payment processed by Stripe
│ (External)  │
└──────┬──────┘
       ↓
       ├─────────────────┐
       ↓                 ↓
┌─────────────┐   ┌─────────────┐
│ Stripe      │   │ Success     │ → User redirected back to your site
│ Webhook     │   │ Page        │ → Shows success message
│             │   │             │
│ (Backend)   │   │ (Frontend)  │
└──────┬──────┘   └─────────────┘
       ↓
┌─────────────┐
│ Backend     │ → Webhook receives payment confirmation
│ Processing  │ → Generates report
└──────┬──────┘ → Sends email
```

### 3.3 Technical Architecture

**Frontend Flow:**

1. **Create Checkout Session** (when user clicks "Pay with Stripe")
```typescript
const response = await fetch('/api/stripe/create-checkout-session', {
  method: 'POST',
  body: JSON.stringify({
    vin, email, plan: planId, discount,
    price: discountedPrice
  })
});

const { sessionId, url } = await response.json();

// Redirect to Stripe
window.location.href = url;
// User leaves your site
```

2. **Stripe Checkout Page**
- User sees Stripe's hosted payment page
- Enters card details
- Completes payment
- Stripe redirects to: `https://yoursite.com/payment-success?session_id=cs_xxx`

3. **Success Page**
- URL: `/{locale}/payment-success?session_id=cs_xxx`
- Display success message
- **Problem:** sessionStorage lost (due to redirect)
- **Solution:** Reconstruct transaction from URL params or skip GA4 immediate tracking

### 3.4 Backend Implementation

**1. Create Checkout Session Endpoint**

**Endpoint:** `POST /api/stripe/create-checkout-session`

**Request:**
```json
{
  "vin": "ABC123",
  "email": "user@mail.com",
  "plan": "standard",
  "discount": false,
  "price": "13.49"
}
```

**Response:**
```json
{
  "sessionId": "cs_test_xxx",
  "url": "https://checkout.stripe.com/c/pay/cs_test_xxx"
}
```

**Backend Code:**
```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/stripe/create-checkout-session', async (req, res) => {
  const { vin, email, plan, discount, price } = req.body;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: {
          name: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Vehicle Report`,
          description: `VIN: ${vin}`
        },
        unit_amount: Math.round(parseFloat(price) * 100), // cents
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url: `${process.env.FRONTEND_URL}/{locale}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/{locale}/select-plan?canceled=true`,
    customer_email: email,
    metadata: {
      vin, email, plan, discount: discount ? 'true' : 'false'
    }
  });

  res.json({
    sessionId: session.id,
    url: session.url
  });
});
```

**2. Webhook Endpoint**

**Endpoint:** `POST /api/stripe/webhook`

**Purpose:** Stripe calls this when payment succeeds

**Backend Code:**
```javascript
app.post('/api/stripe/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    // Extract metadata
    const { vin, email, plan, discount } = session.metadata;

    // Generate and send report (reuse existing logic)
    try {
      await generateReport({ vin, email, plan, discount: discount === 'true' });
      await sendReportEmail({ email, vin, plan });
      await saveToDatabase({
        sessionId: session.id,
        email, vin, plan,
        amount: session.amount_total / 100
      });
    } catch (error) {
      console.error('Report generation failed:', error);
      // Maybe retry or log
    }
  }

  res.json({ received: true });
});
```

**3. Configure Webhook in Stripe Dashboard**
- Go to Stripe Dashboard → Developers → Webhooks
- Add endpoint: `https://yoursite.com/api/stripe/webhook`
- Select event: `checkout.session.completed`
- Copy webhook secret → Add to `.env` as `STRIPE_WEBHOOK_SECRET`

### 3.5 Frontend Implementation

**New File:** `src/components/Select-Plan/StripeCheckoutButton.tsx`

```typescript
import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function StripeCheckoutButton({
  vin, email, planId, discountedPrice, discount
}) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vin, email, plan: planId, discount,
          price: discountedPrice
        })
      });

      const { url } = await response.json();

      // Redirect to Stripe Checkout
      window.location.href = url;
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to initiate payment');
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className="stripe-checkout-button"
    >
      {loading ? 'Redirecting...' : `Pay $${discountedPrice} with Stripe`}
    </button>
  );
}
```

**Modified File:** `src/components/Select-Plan/SelectSection2.tsx`

```typescript
import StripeCheckoutButton from './StripeCheckoutButton';

return (
  <div>
    {/* PayPal Section */}
    <div className="payment-section">
      <h3>Pay with PayPal</h3>
      <PayPalScriptProvider {...}>
        {/* Existing PayPal buttons */}
      </PayPalScriptProvider>
    </div>

    <div className="divider">OR</div>

    {/* Stripe Section */}
    <div className="payment-section">
      <h3>Pay with Stripe</h3>
      <StripeCheckoutButton
        vin={vin}
        email={email}
        planId={planId}
        discountedPrice={discountedPrice}
        discount={discount}
      />
    </div>

    {/* WhatsApp option */}
  </div>
);
```

### 3.6 Success Page Handling

**Modified File:** `src/app/[locale]/payment-success/page.tsx`

```typescript
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { consumeTransaction, trackPurchase } from '@/lib/analytics';

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id'); // Stripe
  const [trackingComplete, setTrackingComplete] = useState(false);

  useEffect(() => {
    if (trackingComplete) return;

    // Check if Stripe payment
    if (sessionId) {
      // Stripe Checkout - reconstruct transaction or skip GA4
      // Option 1: Fetch session details from backend
      fetch(`/api/stripe/session/${sessionId}`)
        .then(res => res.json())
        .then(data => {
          trackPurchase({
            transaction_id: sessionId,
            value: data.amount_total / 100,
            currency: 'USD',
            items: [{ item_id: data.metadata.plan, ... }],
            vin: data.metadata.vin,
            email: data.metadata.email,
            plan_type: data.metadata.plan
          });
          setTrackingComplete(true);
        });
    } else {
      // PayPal payment - existing flow
      const transactionData = consumeTransaction();
      if (transactionData) {
        trackPurchase(transactionData);
        setTrackingComplete(true);
      }
    }
  }, [sessionId, trackingComplete]);

  return (
    <div>
      {/* Same success UI */}
      <h1>Payment Successful!</h1>
      <p>Your report will be sent to your email.</p>
    </div>
  );
}
```

**Alternative (Simpler):** Skip immediate GA4 tracking for Stripe, track from webhook using Measurement Protocol API.

### 3.7 Advantages of Approach 2

✅ **No Backend API Modification:** Existing `/api/email/report/paid` untouched
✅ **Stripe Handles UI:** Less frontend code
✅ **PCI Compliance:** Stripe fully handles card data
✅ **Simpler Frontend:** Just redirect, no complex form
✅ **Webhook Reliability:** Payment confirmed even if user closes browser

### 3.8 Disadvantages of Approach 2

❌ **User Leaves Site:** Redirects to Stripe, not embedded
❌ **sessionStorage Lost:** GA4 tracking more complex
❌ **Webhook Required:** Must set up and secure webhook endpoint
❌ **Less Control:** Can't customize Stripe checkout UI much
❌ **Different UX:** Not consistent with PayPal (modal vs redirect)

---

## 4. Comparison: Approach 1 vs Approach 2

| Feature | Approach 1: Payment Intent | Approach 2: Checkout Session |
|---------|----------------------------|------------------------------|
| **User Experience** | Stays on your site | Redirects to Stripe |
| **UI Control** | Full control (custom form) | Limited (Stripe's UI) |
| **Consistency with PayPal** | Very similar (modal/embedded) | Different (redirect) |
| **Frontend Complexity** | Higher (payment form component) | Lower (just redirect button) |
| **Backend Complexity** | Medium (modify existing API or new endpoint) | Higher (webhook setup) |
| **Backend API Changes** | Required (add Stripe verification) | Optional (webhook handles all) |
| **sessionStorage** | Works (no navigation) | Lost (redirect) |
| **GA4 Tracking** | Easy (same as PayPal) | Complex (reconstruct or webhook) |
| **PCI Compliance** | Stripe Elements handles it | Fully Stripe-hosted |
| **Error Handling** | Same as PayPal (frontend control) | Webhook-based (async) |
| **Testing** | Easier (all frontend) | Need webhook testing tools |
| **User Trust** | Stays on your domain | Stripe checkout (recognizable) |
| **Mobile Experience** | Good (responsive form) | Excellent (Stripe optimized) |

---

## 5. Recommended Approach

### 5.1 Recommendation: **Approach 1 (Payment Intent)**

**Why?**

1. **Consistency:** Matches your existing PayPal implementation
2. **User Experience:** User stays on your site, no jarring redirects
3. **sessionStorage Works:** GA4 tracking works exactly like PayPal
4. **Backend Flexibility:** You control when to call backend API
5. **Error Handling:** Same graceful degradation as PayPal

**Trade-off:** Requires backend API modification, but minimal:
- Add `paymentMethod` field to existing endpoint
- Add Stripe payment verification (parallel to PayPal)
- All other logic (report generation, email) unchanged

### 5.2 When to Use Approach 2

**Use Checkout Session if:**
- ❌ Backend API modification absolutely not allowed
- ✅ You want Stripe to handle all payment UI/UX
- ✅ You don't mind user redirecting to Stripe
- ✅ GA4 tracking can be done via webhook (Measurement Protocol)

---

## 6. Step-by-Step Implementation Guide

**We'll implement Approach 1 (Payment Intent) as it's recommended.**

---

### Phase 1: Setup & Dependencies

#### Step 1.1: Install Stripe Packages

**Command:**
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

**What it does:**
- `@stripe/stripe-js`: Stripe JavaScript SDK (loads Stripe.js)
- `@stripe/react-stripe-js`: React components for Stripe (Elements, CardElement)

---

#### Step 1.2: Add Environment Variables

**File:** `.env`

**Add:**
```bash
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
```

**Get the key:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Developers → API keys
3. Copy "Publishable key" (pk_test_... for testing)
4. Later, use pk_live_... for production

---

#### Step 1.3: Create Stripe Configuration File

**New File:** `src/lib/stripe.ts`

```typescript
import { loadStripe, Stripe } from '@stripe/stripe-js';

// Load Stripe.js
let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
    );
  }
  return stripePromise;
};
```

**What it does:**
- Loads Stripe.js library (singleton pattern)
- Returns Stripe instance for use in components

---

### Phase 2: Backend Implementation

#### Step 2.1: Install Stripe Backend SDK

**Command (on backend server):**
```bash
npm install stripe
```

---

#### Step 2.2: Add Backend Environment Variable

**File:** `backend/.env`

**Add:**
```bash
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
```

**Get the key:**
1. Stripe Dashboard → API keys
2. Copy "Secret key" (sk_test_... for testing)
3. **NEVER** expose this in frontend

---

#### Step 2.3: Create Payment Intent Endpoint

**New File:** `backend/routes/stripe.js`

```javascript
const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

/**
 * Create Payment Intent
 * POST /api/stripe/create-payment-intent
 */
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, vin, email, plan, discount } = req.body;

    // Validate inputs
    if (!amount || !vin || !email || !plan) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert dollars to cents
      currency: 'usd',
      metadata: {
        vin,
        email,
        plan,
        discount: discount ? 'true' : 'false'
      },
      description: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Vehicle Report - VIN: ${vin}`
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('Stripe payment intent error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

**Register route in main backend file:**

**File:** `backend/server.js` or `backend/app.js`

```javascript
const stripeRoutes = require('./routes/stripe');
app.use('/api/stripe', stripeRoutes);
```

**What it does:**
- Creates Stripe PaymentIntent with amount
- Stores VIN, email, plan in metadata
- Returns clientSecret (needed for frontend confirmation)

---

#### Step 2.4: Modify Existing Report API

**File:** `backend/routes/reports.js` (or wherever `/api/email/report/paid` is)

**Option A: Modify Existing Endpoint**

```javascript
// Existing endpoint
router.post('/email/report/paid', async (req, res) => {
  try {
    const { orderId, paymentMethod, email, vin, plan, discount } = req.body;

    // NEW: Check payment method
    if (paymentMethod === 'stripe') {
      // Verify Stripe payment
      const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
      const paymentIntent = await stripe.paymentIntents.retrieve(orderId);

      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({ error: 'Payment not successful' });
      }

      // Payment verified, continue to report generation
    } else {
      // Existing PayPal verification
      const paypalOrder = await verifyPayPalOrder(orderId);
      if (!paypalOrder) {
        return res.status(400).json({ error: 'Invalid PayPal order' });
      }
    }

    // EXISTING CODE (unchanged)
    // Generate report
    const report = await generateReport({ vin, email, plan, discount });

    // Send email
    await sendReportEmail({ email, report });

    // Save to database
    await saveTransaction({ orderId, paymentMethod, email, vin, plan, amount });

    res.json({ success: true, message: 'Report sent' });
  } catch (error) {
    console.error('Report error:', error);
    res.status(500).json({ error: error.message });
  }
});
```

**Option B: Create Separate Endpoint (Keeps Existing Untouched)**

```javascript
// New endpoint for Stripe only
router.post('/email/report/paid/stripe', async (req, res) => {
  try {
    const { paymentIntentId, email, vin, plan, discount } = req.body;

    // Verify Stripe payment
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ error: 'Payment not successful' });
    }

    // Copy entire PayPal report generation logic here
    const report = await generateReport({ vin, email, plan, discount });
    await sendReportEmail({ email, report });
    await saveTransaction({
      orderId: paymentIntentId,
      paymentMethod: 'stripe',
      email, vin, plan
    });

    res.json({ success: true, message: 'Report sent' });
  } catch (error) {
    console.error('Stripe report error:', error);
    res.status(500).json({ error: error.message });
  }
});
```

**Recommendation:** Use Option A (modify existing) if backend is yours, Option B if backend modification is risky.

---

### Phase 3: Frontend Components

#### Step 3.1: Create Stripe Payment Form Component

**New File:** `src/components/Select-Plan/StripePaymentForm.tsx`

```typescript
'use client';

import React, { useState } from 'react';
import {
  useStripe,
  useElements,
  CardElement,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement
} from '@stripe/react-stripe-js';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { saveTransaction } from '@/lib/transactionStorage';
import { API_BASE_URL } from '@/services/api';

interface StripePaymentFormProps {
  vin: string;
  email: string;
  planId: string;
  planName: string;
  discountedPrice: string;
  discount: boolean;
  locale: string;
}

export default function StripePaymentForm({
  vin,
  email,
  planId,
  planName,
  discountedPrice,
  discount,
  locale
}: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      // Step 1: Create payment intent
      const intentResponse = await fetch(`${API_BASE_URL}/api/stripe/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(discountedPrice),
          vin,
          email,
          plan: planId,
          discount
        })
      });

      if (!intentResponse.ok) {
        throw new Error('Failed to create payment intent');
      }

      const { clientSecret, paymentIntentId } = await intentResponse.json();

      // Step 2: Confirm payment
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        throw new Error('Card element not found');
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              email: email
            }
          }
        }
      );

      if (confirmError) {
        setError(confirmError.message || 'Payment failed');
        toast.error(confirmError.message || 'Payment failed');
        setProcessing(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Step 3: Save transaction to sessionStorage (for GA4 tracking)
        saveTransaction({
          transaction_id: paymentIntent.id,
          value: parseFloat(discountedPrice),
          currency: 'USD',
          items: [{
            item_id: planId,
            item_name: planName,
            price: parseFloat(discountedPrice),
            quantity: 1
          }],
          vin,
          email,
          discount,
          plan_type: planId
        });

        // Step 4: Call backend API (same as PayPal)
        try {
          const response = await fetch(`${API_BASE_URL}/api/email/report/paid`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: paymentIntent.id,
              paymentMethod: 'stripe', // NEW FIELD
              email,
              vin,
              plan: planId,
              discount
            })
          });

          // Same error handling as PayPal (graceful degradation)
          if (response.status === 504) {
            // Timeout - redirect to success anyway
            window.location.href = `/${locale}/payment-success`;
            return;
          }

          if (!response.ok) {
            // Other errors - still redirect to success (payment captured)
            window.location.href = `/${locale}/payment-success`;
            return;
          }

          // Success
          window.location.href = `/${locale}/payment-success`;
        } catch (apiError: any) {
          // Network error - redirect to success anyway
          if (!apiError.response || apiError.message.includes('Failed to fetch')) {
            window.location.href = `/${locale}/payment-success`;
            return;
          }

          // Other errors
          toast.error('An error occurred. Please contact support.');
        }
      }
    } catch (err: any) {
      console.error('Stripe payment error:', err);
      setError(err.message || 'Payment processing failed');
      toast.error(err.message || 'Payment processing failed');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stripe-payment-form">
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Card Information
        </label>
        <div className="border rounded-lg p-3">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  fontFamily: 'system-ui, sans-serif',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
        {error && (
          <p className="text-red-500 text-sm mt-2">{error}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {processing ? 'Processing...' : `Pay $${discountedPrice}`}
      </button>

      <p className="text-xs text-gray-500 mt-3 text-center">
        Your payment is secured by Stripe
      </p>
    </form>
  );
}
```

**What it does:**
1. Renders Stripe card input form
2. Creates payment intent on form submit
3. Confirms payment with Stripe
4. Saves transaction to sessionStorage (same as PayPal)
5. Calls backend API with paymentIntentId
6. Handles errors gracefully (same as PayPal)
7. Redirects to success page

---

#### Step 3.2: Modify Payment Page

**File:** `src/components/Select-Plan/SelectSection2.tsx`

**Add imports at top:**

```typescript
import { Elements } from '@stripe/react-stripe-js';
import { getStripe } from '@/lib/stripe';
import StripePaymentForm from './StripePaymentForm';
```

**Add state for payment method selection:**

```typescript
// Add after existing useState declarations (around line 21)
const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'stripe'>('paypal');
```

**Modify JSX (around line 200):**

**Replace:**
```typescript
<PayPalScriptProvider ...>
  <PayPalButtons ... />
</PayPalScriptProvider>
```

**With:**
```typescript
{/* Payment Method Selection */}
<div className="mb-6">
  <h3 className="text-lg font-semibold mb-4">Choose Payment Method</h3>
  <div className="flex gap-4 mb-6">
    <button
      type="button"
      onClick={() => setPaymentMethod('paypal')}
      className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${
        paymentMethod === 'paypal'
          ? 'border-blue-600 bg-blue-50 text-blue-700'
          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
      }`}
    >
      PayPal
    </button>
    <button
      type="button"
      onClick={() => setPaymentMethod('stripe')}
      className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${
        paymentMethod === 'stripe'
          ? 'border-blue-600 bg-blue-50 text-blue-700'
          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
      }`}
    >
      Credit Card (Stripe)
    </button>
  </div>
</div>

{/* PayPal Payment */}
{paymentMethod === 'paypal' && (
  <div className="payment-section">
    <PayPalScriptProvider
      options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
        currency: "USD",
        intent: "capture",
      }}
    >
      <PayPalButtons
        style={{
          layout: "vertical",
          color: "silver",
          shape: "rect",
          height: 40,
        }}
        createOrder={/* existing createOrder function */}
        onApprove={/* existing onApprove function */}
        onError={/* existing onError function */}
      />
    </PayPalScriptProvider>
  </div>
)}

{/* Stripe Payment */}
{paymentMethod === 'stripe' && (
  <div className="payment-section">
    <Elements stripe={getStripe()}>
      <StripePaymentForm
        vin={vin}
        email={email}
        planId={planId}
        planName={selectedPlan?.title || ''}
        discountedPrice={discountedPrice}
        discount={discount}
        locale={locale}
      />
    </Elements>
  </div>
)}

{/* WhatsApp Option (keep existing) */}
```

**What it does:**
- Adds tabs to switch between PayPal and Stripe
- Conditionally renders PayPal or Stripe based on selection
- Keeps all existing PayPal logic unchanged
- WhatsApp option remains visible

---

### Phase 4: Testing

#### Step 4.1: Test Stripe Payment (Test Mode)

**Test Card Numbers:**

| Card Number | Result |
|-------------|--------|
| 4242 4242 4242 4242 | Success |
| 4000 0000 0000 9995 | Declined |
| 4000 0025 0000 3155 | Requires 3D Secure |

**Test Details:**
- Expiry: Any future date (e.g., 12/34)
- CVC: Any 3 digits (e.g., 123)
- ZIP: Any 5 digits (e.g., 12345)

**Test Flow:**
1. Go to pricing page
2. Enter VIN and email
3. Select a plan
4. On payment page, select "Credit Card (Stripe)" tab
5. Enter test card: 4242 4242 4242 4242
6. Enter expiry: 12/34, CVC: 123
7. Click "Pay $XX.XX"
8. Should redirect to success page
9. Check email for report PDF

---

#### Step 4.2: Verify PayPal Still Works

**Test Flow:**
1. Same steps as above
2. On payment page, select "PayPal" tab
3. Complete PayPal payment (sandbox account)
4. Verify success page and email

**Expected:** PayPal flow completely unchanged

---

#### Step 4.3: Test Error Scenarios

**Stripe Declined Card:**
- Card: 4000 0000 0000 9995
- Should show error message
- User stays on payment page

**Stripe Backend Timeout:**
- Simulate slow backend (add delay in backend code)
- Should redirect to success page anyway (payment captured)

**PayPal Error:**
- Close PayPal modal
- Should show error toast

---

### Phase 5: GA4 Tracking Verification

#### Step 5.1: Test GA4 Events

**Stripe Payment:**
1. Complete Stripe payment
2. Open browser console
3. Check for GA4 events:
   - `begin_checkout` (payment page load)
   - `purchase` (success page)

**PayPal Payment:**
1. Complete PayPal payment
2. Verify same GA4 events fire
3. Check GA4 dashboard (Realtime report)

---

#### Step 5.2: Verify Revenue Tracking

**In GA4 Dashboard:**
1. Go to Reports → Realtime
2. Complete a test Stripe payment
3. Check "Conversions by Event name"
4. Should see `purchase` event with revenue value

---

### Phase 6: Production Deployment

#### Step 6.1: Switch to Live Stripe Keys

**Frontend `.env`:**
```bash
# Change from pk_test_... to pk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
```

**Backend `.env`:**
```bash
# Change from sk_test_... to sk_live_...
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
```

**Get live keys:**
1. Stripe Dashboard → Toggle "Test mode" to OFF
2. Developers → API keys
3. Copy live keys

---

#### Step 6.2: Update PayPal to Live

**If still in sandbox:**
```bash
# Change from sandbox client ID to live
NEXT_PUBLIC_PAYPAL_CLIENT_ID=AXxxx_live_client_id
```

---

#### Step 6.3: Test in Production

**Test with real (small amount) payment:**
1. Use real card or PayPal account
2. Pay for Basic plan ($1.99)
3. Verify email delivery
4. Verify GA4 tracking
5. Refund the test payment in Stripe/PayPal dashboard

---

## 7. Testing Guide

### 7.1 Test Checklist

**Stripe Testing:**
- [ ] Test successful payment (4242 4242 4242 4242)
- [ ] Test declined card (4000 0000 0000 9995)
- [ ] Test all three plans (Basic, Standard, Premium)
- [ ] Test with 10% discount
- [ ] Test without discount
- [ ] Verify email delivery
- [ ] Verify GA4 `purchase` event
- [ ] Verify transaction saved in database
- [ ] Test backend timeout scenario (should still succeed)
- [ ] Test mobile responsive design

**PayPal Testing:**
- [ ] Test PayPal flow (should be unchanged)
- [ ] Verify PayPal sandbox payment
- [ ] Verify email delivery (PayPal)
- [ ] Verify GA4 tracking (PayPal)

**Cross-Browser Testing:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iPhone)
- [ ] Mobile Chrome (Android)

**Accessibility:**
- [ ] Test with keyboard navigation
- [ ] Test with screen reader
- [ ] Verify focus states

---

### 7.2 Common Issues & Solutions

**Issue:** Stripe payment intent creation fails

**Solution:**
- Check backend logs for Stripe API errors
- Verify STRIPE_SECRET_KEY is correct
- Check amount is valid (> 0.50 USD minimum)

---

**Issue:** Payment succeeds but email not sent

**Solution:**
- Check backend logs for email service errors
- Verify backend received correct VIN and email
- Check spam folder

---

**Issue:** GA4 purchase event not firing

**Solution:**
- Check sessionStorage has transaction data
- Verify `consumeTransaction()` is called on success page
- Check browser console for errors
- Verify GA4 Measurement ID is correct

---

**Issue:** PayPal stopped working after Stripe integration

**Solution:**
- Verify `paymentMethod` conditional rendering
- Check PayPal code is inside `paymentMethod === 'paypal'` block
- Verify PayPal client ID still correct

---

## 8. Troubleshooting

### 8.1 Stripe-Specific Issues

**Problem:** "No such payment intent: pi_xxx"

**Cause:** Payment intent ID mismatch or not created

**Fix:**
- Check payment intent is created before confirmation
- Log `paymentIntentId` from create-payment-intent response
- Verify it matches the ID used in confirmation

---

**Problem:** Card element not rendering

**Cause:** Stripe.js not loaded or Elements provider missing

**Fix:**
```typescript
// Ensure Elements wraps the component
<Elements stripe={getStripe()}>
  <StripePaymentForm />
</Elements>

// Check Stripe.js loaded
const stripe = useStripe();
if (!stripe) {
  return <div>Loading...</div>;
}
```

---

**Problem:** "Invalid API Key"

**Cause:** Wrong Stripe key or test/live key mismatch

**Fix:**
- Verify `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` starts with `pk_`
- Verify `STRIPE_SECRET_KEY` starts with `sk_`
- Ensure test keys (pk_test_, sk_test_) are used together
- Ensure live keys (pk_live_, sk_live_) are used together

---

### 8.2 Backend Issues

**Problem:** CORS errors when calling backend API

**Cause:** Backend not allowing frontend origin

**Fix:**
```javascript
// Backend server.js
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

---

**Problem:** 500 Internal Server Error on payment intent creation

**Cause:** Missing Stripe secret key or invalid amount

**Fix:**
- Check `process.env.STRIPE_SECRET_KEY` exists
- Verify amount is an integer (cents)
- Check backend logs for specific error

---

### 8.3 sessionStorage Issues

**Problem:** GA4 tracking missing transaction data

**Cause:** sessionStorage cleared or not saved

**Fix:**
- Ensure `saveTransaction()` is called BEFORE redirect
- Check browser allows sessionStorage (not in private mode)
- Verify `consumeTransaction()` is called on success page

---

### 8.4 Payment Flow Issues

**Problem:** Payment succeeds but success page shows error

**Cause:** Backend API call failing after payment

**Fix:**
- This is expected if backend times out
- Check graceful error handling (should redirect to success anyway)
- Verify report generation happens asynchronously

---

**Problem:** User charged but no report sent

**Cause:** Backend report generation failed

**Fix:**
- Check backend logs for report generation errors
- Verify VIN is valid and in database
- Check email service is working
- Manually trigger report send with payment intent ID

---

## 9. Final Checklist

### Pre-Launch Checklist

**Environment Variables:**
- [ ] Frontend: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` set
- [ ] Backend: `STRIPE_SECRET_KEY` set
- [ ] Test mode keys for staging
- [ ] Live keys for production

**Backend:**
- [ ] `/api/stripe/create-payment-intent` endpoint working
- [ ] `/api/email/report/paid` accepts `paymentMethod` field
- [ ] Stripe payment verification implemented
- [ ] Error handling and logging in place

**Frontend:**
- [ ] Stripe packages installed
- [ ] `StripePaymentForm` component created
- [ ] Payment method selection UI implemented
- [ ] sessionStorage transaction saving working
- [ ] GA4 tracking verified

**Testing:**
- [ ] Stripe test payments successful
- [ ] PayPal payments still working
- [ ] Email delivery verified
- [ ] GA4 revenue tracking verified
- [ ] Mobile responsive design tested
- [ ] Error scenarios tested

**Documentation:**
- [ ] Update README with Stripe setup instructions
- [ ] Document test card numbers for QA
- [ ] Add Stripe to payment system documentation

---

## 10. Summary

### What We're Adding

**New Payment Option:**
- Stripe credit card payments (embedded form)
- Alongside existing PayPal
- User chooses payment method via tabs

**Backend Changes:**
- New endpoint: `POST /api/stripe/create-payment-intent`
- Modified endpoint: `POST /api/email/report/paid` (adds `paymentMethod` field)
- Stripe payment verification (parallel to PayPal)

**Frontend Changes:**
- New component: `StripePaymentForm.tsx`
- Modified component: `SelectSection2.tsx` (payment method tabs)
- New config: `stripe.ts`

**Zero Changes:**
- Pricing page (unchanged)
- Success page (unchanged, works for both)
- GA4 tracking (same pattern)
- Report generation (same backend logic)
- Email delivery (same)

### Key Principles

1. **Consistency:** Stripe follows same pattern as PayPal
2. **Graceful Degradation:** Payment captured = success (backend errors ignored)
3. **User Experience:** User stays on your site, no redirects
4. **Data Persistence:** sessionStorage for GA4 tracking
5. **Backward Compatibility:** PayPal flow completely unchanged

---

## Need Help?

**Stripe Documentation:**
- [Payment Intents API](https://stripe.com/docs/payments/payment-intents)
- [React Stripe.js](https://stripe.com/docs/stripe-js/react)

**Testing:**
- [Test Cards](https://stripe.com/docs/testing)

**Support:**
- [Stripe Support](https://support.stripe.com)

---

**Ready to implement? Follow Phase 1-6 step by step!**
