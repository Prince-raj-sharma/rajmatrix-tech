'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Suspense, useState } from 'react';

function VerifyOTPContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email') || '';

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendLoading, setResendLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const result = await res.json();

      if (result.success) {
        router.push('/dashboard');
      } else {
        setError(result.error || 'Verification failed');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();

      if (result.success) {
        alert('New OTP sent to your email');
      } else {
        setError(result.error || 'Failed to resend OTP');
      }
    } catch {
      setError('Failed to resend');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md card p-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-2">Verify Your Email</h1>
        <p className="text-sm text-slate-600 mb-6">Enter the 6-digit OTP sent to <strong>{email}</strong></p>

        {error && <div className="bg-red-50 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            className="input text-center text-3xl tracking-[12px] font-mono"
            maxLength={6}
            required
          />

          <button type="submit" disabled={loading || otp.length !== 6} className="btn-primary w-full py-3">
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className="text-center mt-6">
          <button 
            onClick={handleResend} 
            disabled={resendLoading}
            className="text-sm text-[#2563EB] hover:underline disabled:opacity-50"
          >
            {resendLoading ? 'Sending...' : "Didn't receive OTP? Resend"}
          </button>
        </div>

        <p className="text-center mt-4 text-xs text-slate-500">
          <Link href="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTPContent />
    </Suspense>
  );
}
