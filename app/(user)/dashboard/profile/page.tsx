'use client';

import { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/auth/profile')
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setUser(data.user);
          setName(data.user.name);
          setPhone(data.user.phone);
        }
        setLoading(false);
      });
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    });

    const result = await res.json();
    setSaving(false);

    if (result.success) {
      setMessage('Profile updated successfully!');
      setUser(result.user);
    } else {
      setMessage(result.error || 'Update failed');
    }
  };

  if (loading) return <div className="p-8">Loading profile...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-semibold mb-8">My Profile</h1>

      {message && <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 rounded">{message}</div>}

      <form onSubmit={handleUpdate} className="card p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="input" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input value={user?.email} className="input bg-slate-100" disabled />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} className="input" required />
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      <div className="mt-8">
        <a href="/dashboard/change-password" className="btn-outline">Change Password →</a>
      </div>
    </div>
  );
}
