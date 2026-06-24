'use client';

import { useState } from 'react';

export default function AdminCertificates() {
  const [courseId, setCourseId] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleGenerate = async () => {
    if (!courseId || !userId) return alert('Course ID and User ID required');

    setLoading(true);
    const res = await fetch('/api/admin/certificates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId, userId }),
    });
    const data = await res.json();
    setLoading(false);

    if (data.success) {
      setMessage(`✅ Certificate generated: ${data.certificate.certificateId}`);
    } else {
      setMessage('Error: ' + data.error);
    }
  };

  return (
    <div className="p-8 text-white max-w-md">
      <h1 className="text-3xl font-semibold mb-8">Generate Certificate Manually</h1>

      {message && <div className="mb-6 p-4 bg-emerald-950 rounded">{message}</div>}

      <div className="space-y-4">
        <input className="input" placeholder="Course ID" value={courseId} onChange={e => setCourseId(e.target.value)} />
        <input className="input" placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} />

        <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full py-3 bg-white text-black">
          Generate Certificate
        </button>
      </div>
    </div>
  );
}
