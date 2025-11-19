'use client';

import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const BACKEND_API = process.env.NEXT_PUBLIC_BACKEND_API || 'http://142.93.172.196:5000';

interface StripePaymentProps {
  email: string;
  vin: string;
  plan: string;
  discount: boolean;
  locale: string;
}

export default function StripePayment({
  email,
  vin,
  plan,
  discount,
  locale,
}: StripePaymentProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      // Confirm the payment with Stripe
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      });

      if (error) {
        console.error('Payment error:', error);
        toast.error(error.message || 'Payment failed');
        setIsProcessing(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        console.log('✅ Payment succeeded:', paymentIntent.id);

        // Payment successful, notify backend to generate report
        try {
          const response = await axios.post(
            `${BACKEND_API}/api/stripe/confirm-payment`,
            {
              paymentIntentId: paymentIntent.id,
              email,
              vin,
              plan,
              discount,
            },
            {
              withCredentials: true,
              headers: { 'Content-Type': 'application/json' },
            }
          );

          if (response.data.success) {
            console.log('✅ Report generated successfully');
            window.location.href = `/${locale}/payment-success`;
          } else {
            toast.error('Failed to generate report');
            setIsProcessing(false);
          }
        } catch (backendError: any) {
          console.error('Backend error:', backendError);

          // Same error handling philosophy as PayPal:
          // Payment already succeeded, so always redirect to success page
          // Report will be processed in background and emailed to user
          console.log('⚠️ Backend error, but payment succeeded - redirecting to success');
          window.location.href = `/${locale}/payment-success`;
        }
      }
    } catch (error: any) {
      console.error('Unexpected error:', error);
      toast.error('An unexpected error occurred');
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stripe-payment-form">
      <PaymentElement />

      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isProcessing ? 'Processing...' : 'Pay with Card'}
      </button>

      {isProcessing && (
        <p className="text-center text-sm text-gray-600 mt-3">
          Please wait, processing your payment...
        </p>
      )}
    </form>
  );
}
