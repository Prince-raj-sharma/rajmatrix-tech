'use client';

import { useState } from 'react';

export default function ChangePassword() {
  const [oldPassword, setOld] = useState('');
  const [newPassword, setNew] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldPassword, newPassword, confirmPassword: confirm }),
    });

    const result = await res.json();
    setLoading(false);

    if (result.success) {
      setMessage('Password changed successfully!');
      setOld(''); setNew(''); setConfirm('');
    } else {
      setMessage(result.error || 'Failed to change password');
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="text-3xl font-semibold mb-8">Change Password</h1>

      {message && <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 rounded">{message}</div>}

      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div>
          <label className="block text-sm mb-1">Current Password</label>
          <input type="password" value={oldPassword} onChange={e=>setOld(e.target.value)} className="input" required />
        </div>
        <div>
          <label className="block text-sm mb-1">New Password</label>
          <input type="password" value={newPassword} onChange={e=>setNew(e.target.value)} className="input" required minLength={6} />
        </div>
        <div>
          <label className="block text-sm mb-1">Confirm New Password</label>
          <input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} className="input" required />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">Update Password</button>
      </form>
    </div>
  );
}
