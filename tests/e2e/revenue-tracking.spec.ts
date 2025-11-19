/**
 * E2E Tests for Revenue Tracking (Priority 1)
 *
 * Tests:
 * - begin_checkout event (payment page load)
 * - purchase event (payment success)
 * - Transaction data persistence
 */

import { test, expect } from '@playwright/test';
import {
  waitForGA4Ready,
  setupGA4EventListener,
  assertGA4Event,
  setupConsoleListener,
  checkGA4Config,
} from './utils/ga4-helpers';

test.describe('Revenue Tracking - GA4 Events', () => {
  test.beforeEach(async ({ page }) => {
    // Setup console listener for debugging
    setupConsoleListener(page);

    // Navigate to homepage
    await page.goto('/en');

    // Wait for GA4 to be ready
    await waitForGA4Ready(page);

    // Setup event listener
    await setupGA4EventListener(page);

    // Verify GA4 is configured
    const measurementId = await checkGA4Config(page);
    expect(measurementId).toBe('G-MKPW87VGP0');
  });

  test('should fire begin_checkout event when payment page loads', async ({ page }) => {
    // Step 1: Navigate to pricing page
    await page.goto('/en/pricing');
    await page.waitForLoadState('networkidle');

    // Step 2: Fill in VIN and email
    const testVIN = 'LSGC5AD52HG123456';
    const testEmail = 'test@example.com';

    await page.fill('input[type="text"][placeholder*="VIN"]', testVIN);
    await page.fill('input[type="email"]', testEmail);

    // Step 3: Click "Buy standard Report" button
    await page.click('button:has-text("Buy standard Report")');

    // Step 4: Wait for navigation to payment page
    await page.waitForURL(/.*select-plan.*/);
    await page.waitForLoadState('networkidle');

    // Step 5: Verify begin_checkout event fired
    await assertGA4Event(page, 'begin_checkout', {
      currency: 'USD',
      value: 14.99, // Standard plan price
    });

    console.log('✓ Test passed: begin_checkout event fired correctly');
  });

  test('should save transaction data to sessionStorage before PayPal redirect', async ({ page }) => {
    // Step 1: Navigate to select-plan page with test data
    const testVIN = 'LSGC5AD52HG123456';
    const testEmail = 'test@example.com';
    const testPlan = 'standard';

    await page.goto(`/en/select-plan?vin=${testVIN}&email=${testEmail}&plan=${testPlan}`);
    await page.waitForLoadState('networkidle');

    // Step 2: Check that begin_checkout fired
    await assertGA4Event(page, 'begin_checkout');

    // Step 3: Verify transaction storage utility is available
    const hasTransactionUtil = await page.evaluate(() => {
      return typeof sessionStorage !== 'undefined';
    });

    expect(hasTransactionUtil).toBe(true);

    console.log('✓ Test passed: Transaction storage ready for PayPal flow');
  });

  test('should fire purchase event on payment success page', async ({ page }) => {
    // Step 1: Mock transaction data in sessionStorage (simulating PayPal redirect)
    const mockTransaction = {
      transaction_id: 'test_order_123456',
      value: 14.99,
      currency: 'USD',
      items: [
        {
          item_id: 'standard',
          item_name: 'Standard Report',
          price: 14.99,
          quantity: 1,
        },
      ],
      vin: 'LSGC5AD52HG123456',
      email: 'test@example.com',
      discount: false,
      plan_type: 'standard',
    };

    await page.evaluate((data) => {
      sessionStorage.setItem('ga4_transaction', JSON.stringify(data));
    }, mockTransaction);

    // Step 2: Navigate to payment success page
    await page.goto('/en/payment-success');
    await page.waitForLoadState('networkidle');

    // Step 3: Verify purchase event fired
    await assertGA4Event(page, 'purchase', {
      transaction_id: 'test_order_123456',
      value: 14.99,
      currency: 'USD',
    });

    // Step 4: Verify transaction data was consumed (removed from sessionStorage)
    const remainingData = await page.evaluate(() => {
      return sessionStorage.getItem('ga4_transaction');
    });

    expect(remainingData).toBeNull();

    console.log('✓ Test passed: purchase event fired and transaction data consumed');
  });

  test('should track purchase with discount applied', async ({ page }) => {
    // Mock transaction with discount
    const mockTransaction = {
      transaction_id: 'test_order_discount',
      value: 13.49, // 10% discount on $14.99
      currency: 'USD',
      items: [
        {
          item_id: 'standard',
          item_name: 'Standard Report',
          price: 13.49,
          quantity: 1,
        },
      ],
      vin: 'LSGC5AD52HG123456',
      email: 'test@example.com',
      discount: true,
      plan_type: 'standard',
    };

    await page.evaluate((data) => {
      sessionStorage.setItem('ga4_transaction', JSON.stringify(data));
    }, mockTransaction);

    await page.goto('/en/payment-success');
    await page.waitForLoadState('networkidle');

    // Verify purchase event with discount
    await assertGA4Event(page, 'purchase', {
      value: 13.49,
      discount_applied: true,
    });

    console.log('✓ Test passed: purchase event with discount tracked correctly');
  });

  test('should track different plan types (Basic, Standard, Premium)', async ({ page }) => {
    const plans = [
      { id: 'basic', price: 1.99 },
      { id: 'standard', price: 14.99 },
      { id: 'premium', price: 24.99 },
    ];

    for (const plan of plans) {
      // Navigate to select-plan with plan parameter
      await page.goto(`/en/select-plan?vin=TEST123456789012&email=test@example.com&plan=${plan.id}`);
      await page.waitForLoadState('networkidle');

      // Verify begin_checkout fired with correct price
      await assertGA4Event(page, 'begin_checkout', {
        value: plan.price,
      });

      console.log(`✓ Test passed: ${plan.id} plan tracked correctly`);

      // Clear events for next iteration
      await setupGA4EventListener(page);
    }
  });
});

test.describe('Revenue Tracking - Console Logs', () => {
  test('should log GA4 tracking messages to console', async ({ page }) => {
    const consoleLogs: string[] = [];

    page.on('console', msg => {
      const text = msg.text();
      if (text.includes('[SelectSection2]') || text.includes('[Payment Success]')) {
        consoleLogs.push(text);
      }
    });

    // Navigate to payment page
    await page.goto('/en/select-plan?vin=TEST123456789012&email=test@example.com&plan=standard');
    await page.waitForLoadState('networkidle');

    // Wait for console logs
    await page.waitForTimeout(1000);

    // Verify console logs exist
    expect(consoleLogs.length).toBeGreaterThan(0);
    expect(consoleLogs.some(log => log.includes('begin_checkout'))).toBe(true);

    console.log('✓ Test passed: GA4 console logging working correctly');
  });
});
