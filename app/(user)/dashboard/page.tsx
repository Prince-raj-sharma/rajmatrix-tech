'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Track your learning journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-6">
          <div className="text-sm text-slate-500">Enrolled Courses</div>
          <div className="text-4xl font-semibold mt-1">2</div>
          <Link href="/dashboard/courses" className="text-sm text-accent mt-4 inline-block">View my courses →</Link>
        </div>
        <div className="card p-6">
          <div className="text-sm text-slate-500">PDFs Purchased</div>
          <div className="text-4xl font-semibold mt-1">3</div>
          <Link href="/dashboard/pdfs" className="text-sm text-accent mt-4 inline-block">View PDFs →</Link>
        </div>
        <div className="card p-6">
          <div className="text-sm text-slate-500">Overall Progress</div>
          <div className="text-4xl font-semibold mt-1">47%</div>
          <div className="progress mt-4"><div className="progress-bar w-[47%]"></div></div>
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-3 text-lg">Continue Learning</h2>
        <div className="card p-5 flex items-center justify-between">
          <div>
            <div className="font-medium">Advanced Data Structures &amp; Algorithms</div>
            <div className="text-sm text-slate-500">32% complete</div>
          </div>
          <Link href="/courses/advanced-dsa" className="btn-primary text-sm">Resume</Link>
        </div>
      </div>
    </div>
  );
}
