'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('princerajpiyush84@gmail.com');
  const [password, setPassword] = useState('Prince@123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success && data.user?.role === 'admin') {
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid admin credentials or not an admin');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xl font-semibold">
            <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center">
              <span className="text-slate-950 font-bold">RM</span>
            </div>
            RajMatrix
          </div>
          <p className="text-white/60 mt-2 text-sm tracking-widest">ADMIN ACCESS</p>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
          <h2 className="text-xl font-medium mb-1">Admin Sign In</h2>
          <p className="text-white/50 text-sm mb-6">This route is hidden from public navigation.</p>

          {error && <div className="bg-red-500/10 text-red-400 p-3 rounded mb-4 text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input bg-white/10 border-white/20 text-white" 
              required 
            />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input bg-white/10 border-white/20 text-white" 
              required 
            />
            
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full bg-white text-black hover:bg-white/90 justify-center py-3 disabled:opacity-70"
            >
              {loading ? 'Signing in...' : 'Sign in to Admin Panel'}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center text-xs text-white/40">
          Protected route. Normal users are redirected.
        </div>
      </div>
    </div>
  );
}
