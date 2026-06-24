'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (!isLogin) {
      // Registration
      if (data.password !== data.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
      if (!data.phone || !/^\d{10}$/.test(String(data.phone).replace(/\D/g, ''))) {
        setError('Please enter a valid 10-digit phone number');
        setLoading(false);
        return;
      }
    }

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin 
      ? { email: data.email, password: data.password, rememberMe: !!data.rememberMe }
      : { 
          name: data.name, 
          email: data.email, 
          phone: data.phone, 
          password: data.password, 
          confirmPassword: data.confirmPassword 
        };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        if (!isLogin) {
          // Registration success → go to OTP verification
          setSuccess('Account created! Check your email for OTP.');
          setTimeout(() => {
            router.push(`/verify-otp?email=${encodeURIComponent(result.email)}`);
          }, 1200);
        } else {
          // Login success
          if (result.user?.role === 'admin') {
            router.push('/admin');
          } else {
            router.push('/dashboard');
          }
        }
      } else {
        if (result.needsVerification) {
          router.push(`/verify-otp?email=${encodeURIComponent(result.email)}`);
        } else {
          setError(result.error || 'Authentication failed');
        }
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-9 h-9 bg-[#0A2540] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">RM</span>
            </div>
            <span className="font-semibold text-2xl tracking-tight">RajMatrix.Tech</span>
          </Link>
        </div>

        <div className="card p-8">
          <div className="flex mb-6 border-b">
            <button 
              onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }} 
              className={`flex-1 pb-3 font-medium ${isLogin ? 'border-b-2 border-[#0A2540] text-[#0A2540]' : 'text-slate-500'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }} 
              className={`flex-1 pb-3 font-medium ${!isLogin ? 'border-b-2 border-[#0A2540] text-[#0A2540]' : 'text-slate-500'}`}
            >
              Create Account
            </button>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight mb-1">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            {isLogin ? 'Sign in to access your courses and materials' : 'Join thousands of learners today'}
          </p>

          {error && <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>}
          {success && <div className="bg-emerald-50 text-emerald-700 text-sm p-3 rounded-lg mb-4">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name</label>
                  <input name="name" type="text" className="input" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone Number</label>
                  <input name="phone" type="tel" className="input" placeholder="9876543210" required maxLength={10} />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium mb-1.5">Email Address</label>
              <input name="email" type="email" className="input" placeholder="you@example.com" required />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input name="password" type="password" className="input" placeholder="••••••••" required minLength={6} />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                <input name="confirmPassword" type="password" className="input" placeholder="••••••••" required minLength={6} />
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="rememberMe" className="accent-[#0A2540]" />
                  Remember me
                </label>
                <Link href="/forgot-password" className="text-[#2563EB] hover:underline">Forgot password?</Link>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full justify-center py-3 disabled:opacity-70"
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account & Send OTP'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t text-center text-xs">
            <p className="text-slate-500">
              Admin access? <Link href="/admin/login" className="text-[#0A2540] font-medium hover:underline">Go to Admin Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
