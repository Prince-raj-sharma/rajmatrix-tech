'use client';

import { useEffect, useState } from 'react';

export default function AdminAnalytics() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then(r => r.json())
      .then(data => setStats(data.data));
  }, []);

  if (!stats) return <div className="p-8 text-white">Loading analytics...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-semibold mb-8">Admin Analytics</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="text-sm text-white/60">{key.replace(/([A-Z])/g, ' $1')}</div>
            <div className="text-4xl font-semibold mt-2">{value as number}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
