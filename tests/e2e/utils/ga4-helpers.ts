/**
 * GA4 Test Utilities
 *
 * Helper functions for testing GA4 event tracking in Playwright tests
 */

import { Page, expect } from '@playwright/test';

/**
 * Interface for GA4 event captured from dataLayer
 */
export interface GA4Event {
  event: string;
  [key: string]: any;
}

/**
 * Wait for GA4 gtag to be available on the page
 */
export async function waitForGA4Ready(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    return typeof window.gtag === 'function' && Array.isArray(window.dataLayer);
  }, { timeout: 10000 });
}

/**
 * Capture all GA4 events from dataLayer
 * Sets up a listener before events fire
 */
export async function setupGA4EventListener(page: Page): Promise<void> {
  await page.evaluate(() => {
    // Store original dataLayer.push
    const originalPush = window.dataLayer.push;

    // Create array to store captured events
    (window as any).__capturedGA4Events = [];

    // Override dataLayer.push to capture events
    window.dataLayer.push = function(...args: any[]) {
      // Store the event
      (window as any).__capturedGA4Events.push(...args);

      // Call original push
      return originalPush.apply(window.dataLayer, args);
    };
  });
}

/**
 * Get all captured GA4 events
 */
export async function getCapturedGA4Events(page: Page): Promise<GA4Event[]> {
  const events = await page.evaluate(() => {
    return (window as any).__capturedGA4Events || [];
  });

  return events.filter((event: any) => event && typeof event === 'object' && event.event);
}

/**
 * Wait for a specific GA4 event to fire
 */
export async function waitForGA4Event(
  page: Page,
  eventName: string,
  timeout: number = 5000
): Promise<GA4Event> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    const events = await getCapturedGA4Events(page);
    const matchingEvent = events.find(e => e.event === eventName);

    if (matchingEvent) {
      console.log(`✓ GA4 event '${eventName}' captured:`, matchingEvent);
      return matchingEvent;
    }

    // Wait 100ms before checking again
    await page.waitForTimeout(100);
  }

  throw new Error(`GA4 event '${eventName}' did not fire within ${timeout}ms`);
}

/**
 * Assert that a GA4 event was fired with expected properties
 */
export async function assertGA4Event(
  page: Page,
  eventName: string,
  expectedProperties?: Record<string, any>
): Promise<void> {
  const event = await waitForGA4Event(page, eventName);

  // Check event name
  expect(event.event).toBe(eventName);

  // Check expected properties if provided
  if (expectedProperties) {
    for (const [key, value] of Object.entries(expectedProperties)) {
      if (value !== undefined) {
        expect(event[key]).toBe(value);
      }
    }
  }

  console.log(`✓ GA4 event '${eventName}' validated successfully`);
}

/**
 * Clear captured GA4 events (useful between test steps)
 */
export async function clearCapturedGA4Events(page: Page): Promise<void> {
  await page.evaluate(() => {
    (window as any).__capturedGA4Events = [];
  });
}

/**
 * Get console logs related to GA4 (for debugging)
 */
export function setupConsoleListener(page: Page): void {
  page.on('console', msg => {
    const text = msg.text();
    if (text.includes('[GA4]') || text.includes('GA4')) {
      console.log('📊 GA4 Log:', text);
    }
  });
}

/**
 * Mock GA4 (useful for testing without sending real events)
 */
export async function mockGA4(page: Page): Promise<void> {
  await page.addInitScript(() => {
    (window as any).dataLayer = [];
    (window as any).gtag = function(...args: any[]) {
      (window as any).dataLayer.push(args);
    };
  });
}

/**
 * Check if GA4 measurement ID is configured
 */
export async function checkGA4Config(page: Page): Promise<string | null> {
  return await page.evaluate(() => {
    const scripts = Array.from(document.querySelectorAll('script'));
    const gaScript = scripts.find(s => s.src.includes('googletagmanager.com/gtag/js'));
    if (gaScript) {
      const match = gaScript.src.match(/id=([^&]+)/);
      return match ? match[1] : null;
    }
    return null;
  });
}
