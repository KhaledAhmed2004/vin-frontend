# Google Analytics 4 (GA4) Implementation Plan
## China Vehicle History Report Platform

**Prepared for:** Laith
**Prepared by:** Khaled Ahmed Nayeem
**Date:** November 16, 2025
**Timeline:** 1 Week
**Cost:** $0 (Using existing GA4 setup)

---

## Executive Summary

This plan addresses your requests to:
1. **Prepare the tags** - Set up tracking for key user actions
2. **Implement A/B testing** - Test new layouts to improve conversions

**Current Status:** GA4 is installed but only tracking page views. We cannot see purchases, sign-ups, or user behavior.

**Goal:** Track revenue, understand user behavior, and test layout improvements.

---

## Phase 1: Prepare the Tags (3-4 days)

### What are "Tags"?

Tags are small pieces of code that tell GA4 when important actions happen on the website. Right now, GA4 only sees "someone visited a page" but doesn't know if they:
- Searched for a VIN
- Selected a pricing plan
- Made a purchase
- Created an account

### Tags We'll Implement

#### Priority 1: Revenue Tracking (Day 1-2)
**Why:** See how much money the site makes and which plans sell best

1. **Purchase Tag** - Fires when payment succeeds
   - Tracks: Order value, plan type (Basic/Standard/Premium), VIN
   - Location: Payment success page

2. **Checkout Started Tag** - Fires when user reaches payment page
   - Tracks: Which plan they selected, if discount applied
   - Location: Select plan page

#### Priority 2: Lead Generation (Day 3)
**Why:** See how many potential customers we're getting

3. **VIN Search Tag** - Fires when user searches for a VIN
   - Tracks: Search location (homepage, pricing page)
   - Location: Home page, pricing page

4. **Plan Selected Tag** - Fires when user picks a plan
   - Tracks: Which plan (Basic/Standard/Premium), from where
   - Location: Pricing page

#### Priority 3: User Acquisition (Day 4)
**Why:** Track new account creation and logins

5. **Sign Up Tag** - Fires when new user registers
   - Tracks: Registration method (email or Google)
   - Location: Sign up page

6. **Login Tag** - Fires when user logs in
   - Tracks: Login method
   - Location: Login page

### What You'll See in GA4 After Phase 1

- **Revenue Reports:** Total sales, sales by plan type, average order value
- **Conversion Funnel:** How many visitors → searches → plan selections → purchases
- **Drop-off Points:** Where users abandon (pricing page? payment page?)
- **User Journey:** What path leads to more purchases

---

## Phase 2: A/B Testing Setup (2-3 days)

### What is A/B Testing?

Show 50% of visitors Layout A and 50% Layout B, then measure which one gets more purchases/sign-ups.

### Recommended Tool: **Statsig** (Free)

**Why Statsig:**
- Free for our traffic volume
- Works perfectly with Next.js
- Easy GA4 integration
- No coding needed to create tests

### How It Works

1. **Developer Setup** (1 day)
   - Install Statsig SDK
   - Create layout variants in code
   - Connect to GA4

2. **You Control Tests** (No coding needed)
   - Create A/B test in Statsig dashboard
   - Set traffic split (50/50, 70/30, etc.)
   - Define success metric (purchases, sign-ups)
   - Turn test on/off anytime

3. **See Results**
   - Statsig shows which layout wins
   - Automatic statistical significance
   - GA4 shows detailed user behavior

### Example Test Scenarios

**Test 1: Pricing Page Layout**
- **Layout A:** Current 3-column cards
- **Layout B:** New design (whatever you want to test)
- **Success Metric:** % who click "Buy Report"

**Test 2: Homepage VIN Search**
- **Layout A:** Current search box
- **Layout B:** Different CTA, colors, placement
- **Success Metric:** % who perform search

**Test 3: Payment Page**
- **Layout A:** Current PayPal layout
- **Layout B:** Different button style, trust badges
- **Success Metric:** % who complete purchase

---

## Timeline & Deliverables

### Week 1: Implementation

| Day | Work | Deliverable |
|-----|------|-------------|
| **Day 1** | Purchase tracking | See revenue in GA4 |
| **Day 2** | Checkout tracking | See conversion funnel |
| **Day 3** | Search & plan selection tracking | See lead generation |
| **Day 4** | Sign up & login tracking | See user acquisition |
| **Day 5** | Statsig A/B testing setup | Ready to create tests |
| **Day 6-7** | Testing & validation | Everything working correctly |

### What You Get

**After Day 2:**
- Live revenue tracking in GA4
- Can see every purchase with amount and plan type

**After Day 4:**
- Complete user journey tracking
- Understand drop-off points

**After Day 7:**
- Ready to A/B test any layout
- Data-driven decision making

---

## Expected Business Impact

### Immediate Benefits (Week 1-2)
- **See Revenue:** Know exactly how much each plan generates
- **Find Problems:** See where users abandon (pricing page? payment page?)
- **Understand Users:** What do users search for? Which plans are popular?

### Long-term Benefits (Month 1-3)
- **Optimize Conversions:** Test layouts to increase sales 10-30%
- **Better Marketing:** Know which traffic sources convert best
- **Data-Driven Decisions:** Stop guessing, start measuring

### Real Example
If 1,000 visitors/month and 2% buy Standard plan ($14.99):
- Current revenue: $299.80/month
- A/B testing improves conversion 0.5% (2% → 2.5%)
- New revenue: $374.75/month
- **Increase: $75/month = $900/year**

---

## Technical Notes (For Your Records)

**Current GA4 Status:**
- Property ID: G-MKPW87VGP0
- Installed in: `src/app/[locale]/layout.tsx`
- Currently tracking: Page views only

**Files to Modify:**
- Create: `src/lib/analytics.ts` (tracking helper)
- Update: 6 component files (payment, pricing, home, auth)
- Create: `src/lib/transactionStorage.ts` (payment data)
- Update: `.env` (move GA4 ID to environment variable)

**No Breaking Changes:**
- All existing functionality stays the same
- No design changes (unless you want to test new layouts)
- No user-facing impact

---

## Next Steps

### Option A: Approve Full Plan
- Implement all 6 tags + A/B testing
- Timeline: 1 week
- Get complete tracking and testing capability

### Option B: Start with Revenue Tracking
- Implement only Purchase + Checkout tags (Priority 1)
- Timeline: 2 days
- See revenue immediately, add other tags later

### Option C: Modify This Plan
- Let me know what you'd like to change
- Add/remove tags
- Different A/B testing tool
- Different timeline

---

## Questions This Plan Answers

✅ **"Prepare the tags"** → 6 tags for purchases, leads, and users
✅ **"A/B testing"** → Statsig setup for layout testing
✅ **"Test new layouts"** → Framework to test anything
✅ **See what's working** → GA4 reports show everything

---

**Ready to proceed?** Let me know if you'd like to:
1. Start implementation
2. Modify the plan
3. See code examples for any part

**Questions?** Happy to explain any section in more detail.
