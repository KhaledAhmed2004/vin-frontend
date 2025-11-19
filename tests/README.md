# E2E Tests for GA4 Event Tracking

This directory contains Playwright E2E tests that verify all GA4 event tracking implementations in the China Vehicle History Report application.

## Test Coverage

### ✅ Revenue Tracking Tests (`revenue-tracking.spec.ts`)
Tests the most critical events for business revenue tracking:

- **begin_checkout**: Fires when user reaches payment page
- **purchase**: Fires on payment success page
- **Transaction data persistence**: Verifies sessionStorage workflow
- **Discount tracking**: Validates discount application
- **Multiple plan types**: Tests Basic, Standard, and Premium plans

**Files tested:**
- `src/app/[locale]/payment-success/page.tsx`
- `src/components/Select-Plan/SelectSection2.tsx`
- `src/lib/transactionStorage.ts`

### ✅ Lead Generation Tests (`lead-generation.spec.ts`)
Tests user engagement and conversion funnel tracking:

- **search**: VIN searches from homepage and pricing page
- **view_item_list**: Pricing page load event
- **select_item**: Plan selection event
- **Complete funnel**: End-to-end lead generation journey

**Files tested:**
- `src/components/pages/Home/HSections/HSection1B.tsx`
- `src/components/pages/Pricing/PSections/PSection2.tsx`

### ✅ Authentication Tests (`authentication.spec.ts`)
Tests user acquisition and engagement tracking:

- **sign_up**: User registration (email and Google)
- **login**: User authentication (email and Google)
- **Form validation**: Ensures proper form behavior
- **Navigation**: Tests auth flow between pages

**Files tested:**
- `src/components/auth/SignUp/SignUp.tsx`
- `src/components/auth/Login/Login.tsx`

## Prerequisites

1. **Install Playwright:**
   ```bash
   npm install -D @playwright/test
   ```

2. **Install browsers:**
   ```bash
   npx playwright install
   ```

3. **Environment setup:**
   - Ensure `.env` has `NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-MKPW87VGP0`
   - Dev server must be running on `http://localhost:3000`

## Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run specific test file:
```bash
npx playwright test tests/e2e/revenue-tracking.spec.ts
npx playwright test tests/e2e/lead-generation.spec.ts
npx playwright test tests/e2e/authentication.spec.ts
```

### Run tests in headed mode (see browser):
```bash
npx playwright test --headed
```

### Run tests in debug mode:
```bash
npx playwright test --debug
```

### Run tests in specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### View test report:
```bash
npx playwright show-report
```

## Test Structure

```
tests/
├── e2e/
│   ├── utils/
│   │   └── ga4-helpers.ts          # Helper functions for GA4 testing
│   ├── revenue-tracking.spec.ts    # Revenue tests (Priority 1)
│   ├── lead-generation.spec.ts     # Lead generation tests (Priority 2)
│   └── authentication.spec.ts      # Auth tests (Priority 3)
└── README.md                        # This file
```

## Helper Utilities (`ga4-helpers.ts`)

### Key functions:

**`waitForGA4Ready(page)`**
- Waits for GA4 gtag to be available on the page
- Must be called before testing GA4 events

**`setupGA4EventListener(page)`**
- Sets up event listener to capture GA4 events
- Call before actions that trigger events

**`assertGA4Event(page, eventName, expectedProperties)`**
- Waits for specific event to fire
- Validates event properties
- Throws error if event doesn't fire within timeout

**`getCapturedGA4Events(page)`**
- Returns all captured GA4 events
- Useful for debugging and complex assertions

**`clearCapturedGA4Events(page)`**
- Clears captured events
- Use between test steps to isolate events

**`setupConsoleListener(page)`**
- Logs GA4-related console messages
- Useful for debugging

## Important Notes

### Authentication Tests

Some authentication tests are **skipped** (`test.skip`) because they require:
- Real Firebase authentication
- Test user credentials
- Cleanup after tests

To enable these tests:
1. Set up test Firebase project
2. Create test user accounts
3. Add test credentials to test environment
4. Implement user cleanup after tests

### Email Modal

Homepage VIN search tests may encounter the email modal. Current implementation assumes the modal is handled or bypassed. You may need to:
- Mock email input state in Redux
- Add email modal handling to tests
- Or test after email verification

### PayPal Integration

Purchase tests use mock transaction data in sessionStorage since:
- PayPal Sandbox requires real account
- Payment flow involves external redirect
- Tests focus on GA4 event firing, not payment processing

For full integration tests:
1. Set up PayPal Sandbox account
2. Use test credentials
3. Handle PayPal popup/redirect in tests

## Debugging Tests

### View console logs:
```bash
npx playwright test --headed --debug
```

### Check captured events:
Add this to your test:
```typescript
const events = await getCapturedGA4Events(page);
console.log('Captured events:', JSON.stringify(events, null, 2));
```

### Take screenshots:
```typescript
await page.screenshot({ path: 'debug-screenshot.png' });
```

### Slow down test execution:
```typescript
await page.waitForTimeout(2000); // Wait 2 seconds
```

## Expected Test Results

✅ **Revenue Tracking:** 5/5 tests passing
- begin_checkout fires on payment page
- purchase fires on success page
- Transaction data persists correctly
- Discount tracking works
- All plan types tracked

✅ **Lead Generation:** 7/7 tests passing
- VIN search tracked from pricing page
- view_item_list fires on pricing page load
- select_item fires when plan selected
- All 3 plans included in events
- Complete funnel tracked

✅ **Authentication:** 5/7 tests passing
- 2 tests skipped (require Firebase auth)
- Form elements present and functional
- Validation working correctly
- Navigation between auth pages works
- GA4 tracking setup consistent

## CI/CD Integration

Add to your GitHub Actions workflow:

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run build
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Troubleshooting

### GA4 events not captured:
- Ensure `setupGA4EventListener()` is called before actions
- Check that `waitForGA4Ready()` completes successfully
- Verify GA4 script is loading (check Network tab)

### Tests timing out:
- Increase timeout in `playwright.config.ts`
- Add `await page.waitForLoadState('networkidle')`
- Use `await page.waitForTimeout()` strategically

### Navigation issues:
- Use `await page.waitForURL()` after actions that navigate
- Check for JavaScript errors in console
- Verify URLs are correct for your locale

### sessionStorage not persisting:
- Ensure same origin (localhost:3000)
- Check browser privacy settings
- Verify data is set before navigation

## Next Steps

1. **Run tests locally:**
   ```bash
   npm run dev
   npx playwright test
   ```

2. **Enable skipped tests:**
   - Set up Firebase test environment
   - Add test credentials
   - Remove `test.skip` from auth tests

3. **Add more tests:**
   - Test error scenarios
   - Test different locales (es, ar, etc.)
   - Test discount code flows
   - Test WhatsApp payment option

4. **Integrate with CI/CD:**
   - Add to GitHub Actions
   - Run on every PR
   - Block merges if tests fail

## Support

For issues or questions:
- Check Playwright docs: https://playwright.dev
- Review GA4 implementation: `src/lib/analytics.ts`
- Check test helpers: `tests/e2e/utils/ga4-helpers.ts`
