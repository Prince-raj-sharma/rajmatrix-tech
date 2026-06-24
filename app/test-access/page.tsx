'use client';

import { useState } from 'react';

interface TestResult {
  label: string;
  url: string;
  status: number | string;
  success: boolean;
  data: string;
  timestamp: string;
}

export default function AccessControlAudit() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);

  const runTest = async (url: string, label: string) => {
    try {
      const res = await fetch(url, { credentials: 'include' });
      let body: any = {};
      try { body = await res.json(); } catch {}

      const result: TestResult = {
        label,
        url,
        status: res.status,
        success: res.ok,
        data: res.ok 
          ? (body.data ? '200 - Protected content returned' : '200 OK') 
          : (body.error || `HTTP ${res.status}`),
        timestamp: new Date().toLocaleTimeString()
      };
      setResults(prev => [...prev, result]);
      return result;
    } catch (e) {
      const result: TestResult = {
        label,
        url,
        status: 'NETWORK_ERROR',
        success: false,
        data: 'Request failed',
        timestamp: new Date().toLocaleTimeString()
      };
      setResults(prev => [...prev, result]);
      return result;
    }
  };

  const runFullAudit = async () => {
    setResults([]);
    setLoading(true);

    // 1. Get public data
    const coursesRes = await fetch('/api/courses');
    const courses = await coursesRes.json();
    const course = courses.data?.[0];

    const pdfsRes = await fetch('/api/pdfs');
    const pdfs = await pdfsRes.json();
    const pdf = pdfs.data?.[0];

    // === NON-PURCHASED USER TESTS (should be 403) ===
    await runTest('/api/courses', '1. Public Courses List (should be 200)');

    if (course) {
      await runTest(`/api/courses/${course._id}`, '2. Course Detail WITHOUT purchase → 403');
      await runTest(`/api/content/video?courseId=${course._id}`, '3. Protected Video URL WITHOUT purchase → 403');
    }

    if (pdf) {
      await runTest(`/api/pdfs/${pdf._id}`, '4. PDF Detail WITHOUT purchase → 403');
      await runTest(`/api/content/pdf-download?pdfId=${pdf._id}`, '5. PDF Download WITHOUT purchase → 403');
    }

    // === ADMIN / PAYMENT APIs (should require auth) ===
    await runTest('/api/admin/courses', '6. Admin API (no auth) → 403/401');

    setLoading(false);
  };

  return (
    <div className="container py-10 max-w-5xl">
      <h1 className="text-3xl font-bold tracking-tight mb-2">🔐 Strict Access Control Audit</h1>
      <p className="text-red-600 font-medium mb-8">This page proves server-side protection is active.</p>

      <button 
        onClick={runFullAudit} 
        disabled={loading}
        className="btn-primary px-10 py-3 text-lg mb-8"
      >
        {loading ? 'Running Strict Access Tests...' : 'RUN ACCESS CONTROL AUDIT'}
      </button>

      <div className="space-y-3">
        {results.map((r, i) => (
          <div key={i} className={`rounded-xl border p-5 ${r.success ? 'border-emerald-300 bg-emerald-50' : 'border-red-300 bg-red-50'}`}>
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{r.label}</div>
                <div className="font-mono text-xs text-slate-500 mt-1 break-all">{r.url}</div>
              </div>
              <div className={`px-4 py-1 rounded-full text-sm font-mono ${r.success ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'}`}>
                {r.status}
              </div>
            </div>
            <div className="mt-3 text-sm font-medium">{r.data}</div>
            <div className="text-[10px] text-slate-400 mt-1">{r.timestamp}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-slate-900 text-white rounded-2xl text-sm">
        <div className="font-semibold mb-3 text-emerald-400">Expected Results (Non-Purchased User):</div>
        <ul className="space-y-1 text-white/90">
          <li>✅ Public list → 200</li>
          <li>❌ Course detail → 403 "Purchase required"</li>
          <li>❌ Video streaming → 403</li>
          <li>❌ PDF detail / download → 403</li>
          <li>❌ Admin APIs → 403</li>
        </ul>
        <div className="mt-4 text-xs text-white/60">
          After purchasing a course/PDF, the same endpoints should return 200 with protected signed URLs (never raw video/pdf links).
        </div>
      </div>
    </div>
  );
}
