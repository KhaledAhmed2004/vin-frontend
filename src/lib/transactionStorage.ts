/**
 * Transaction Storage Utility
 *
 * Purpose: Persist transaction data from payment page to success page using sessionStorage
 * Pattern: Save once, consume once (data is cleared after retrieval)
 *
 * Why needed:
 * - PayPal redirect causes loss of component state
 * - Need to track purchase on success page, not payment page
 * - sessionStorage survives page redirects but clears on tab close
 */

import { TransactionData } from '@/types/analytics';

const STORAGE_KEY = 'ga4_transaction';

/**
 * Save transaction data to sessionStorage
 * Called from payment page before redirect
 */
export const saveTransaction = (data: TransactionData): void => {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      console.log('[TransactionStorage] Saved transaction:', data.transaction_id);
    }
  } catch (error) {
    console.error('[TransactionStorage] Error saving transaction:', error);
  }
};

/**
 * Retrieve and consume transaction data
 * Called from success page to track purchase
 * Data is removed after retrieval (consume-once pattern)
 */
export const consumeTransaction = (): TransactionData | null => {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const data = sessionStorage.getItem(STORAGE_KEY);

      if (data) {
        // Remove from storage immediately (consume once)
        sessionStorage.removeItem(STORAGE_KEY);

        const parsedData = JSON.parse(data) as TransactionData;
        console.log('[TransactionStorage] Consumed transaction:', parsedData.transaction_id);

        return parsedData;
      }
    }
  } catch (error) {
    console.error('[TransactionStorage] Error consuming transaction:', error);
  }

  return null;
};

/**
 * Check if transaction data exists (for debugging)
 */
export const hasTransaction = (): boolean => {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return sessionStorage.getItem(STORAGE_KEY) !== null;
    }
  } catch (error) {
    console.error('[TransactionStorage] Error checking transaction:', error);
  }

  return false;
};

/**
 * Clear transaction data (for cleanup/testing)
 */
export const clearTransaction = (): void => {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.removeItem(STORAGE_KEY);
      console.log('[TransactionStorage] Cleared transaction data');
    }
  } catch (error) {
    console.error('[TransactionStorage] Error clearing transaction:', error);
  }
};
