'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect,Suspense, useState } from 'react';
//import { Suspense, useState } from 'react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

function CheckoutContent() {
  const params = useSearchParams();
  const orderId = params.get('orderId');
  const amount = params.get('amount');
  const item = params.get('item') || 'Course';

  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const RAZORPAY_KEY = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_T5JyTTlgD1YWIT';

  // Dynamically load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleRealPayment = () => {
    if (!window.Razorpay || !orderId) {
      alert('Razorpay SDK not loaded or order missing');
      return;
    }

    const options = {
      key: RAZORPAY_KEY,
      amount: amount, // in paise (already from server)
      currency: 'INR',
      name: 'RajMatrix.Tech',
      description: item,
      order_id: orderId,
      handler: async function (response: any) {
        setLoading(true);
        
        // Verify payment on server
        const res = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            itemId: 'from-order', // In real app, pass real itemId
            type: 'course',
          }),
        });

        const result = await res.json();
        setLoading(false);

        if (result.success) {
          window.location.href = '/dashboard?payment=success';
        } else {
          alert('Payment verification failed: ' + (result.error || 'Unknown error'));
        }
      },
      prefill: {
        name: 'Test User',
        email: 'test@example.com',
      },
      theme: {
        color: '#0A2540',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-md w-full card p-8">
        <h1 className="text-2xl font-semibold mb-2">Complete Payment</h1>
        <p className="text-sm text-slate-600 mb-6">Secure Razorpay Checkout (LIVE)</p>

        <div className="bg-slate-100 p-4 rounded mb-6">
          <div className="flex justify-between text-sm">
            <span>Item:</span> <span className="font-medium">{item}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span>Amount:</span> <span className="font-semibold">₹{amount ? (parseInt(amount) / 100) : '0'}</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">Order: {orderId}</div>
        </div>

        <button
          onClick={handleRealPayment}
          disabled={!scriptLoaded || loading || !orderId}
          className="btn-primary w-full py-3 disabled:opacity-50"
        >
          {loading ? 'Processing...' : scriptLoaded ? 'Pay with Razorpay' : 'Loading Razorpay...'}
        </button>

        <div className="text-[10px] text-center text-slate-400 mt-4">
          Using LIVE Razorpay keys. Real payment will be processed.
        </div>
      </div>
    </div>
  );
}
export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
