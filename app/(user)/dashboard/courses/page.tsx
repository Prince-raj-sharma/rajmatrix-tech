'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MyCourses() {
  const [enrollments, setEnrollments] = useState<any[]>([]);

  useEffect(() => {
    // In a real app we would have a dedicated /api/user/enrollments endpoint
    // For now we simulate with progress + courses
    fetch('/api/courses').then(r => r.json()).then(async data => {
      const courses = data.data || [];
      // Mock: show all as enrolled with dummy remaining days
      const enriched = courses.map((c: any) => ({
        ...c,
        remainingDays: c.validityType === 'lifetime' ? null : 87,
        isActive: true,
      }));
      setEnrollments(enriched);
    });
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">My Courses</h1>

      <div className="grid gap-4">
        {enrollments.length > 0 ? enrollments.map((enr, i) => (
          <div key={i} className="card p-6 flex justify-between items-center">
            <div>
              <div className="font-semibold">{enr.title}</div>
              <div className="text-sm text-emerald-600">
                {enr.remainingDays === null ? 'Lifetime Access' : `${enr.remainingDays} days remaining`}
              </div>
            </div>
            <Link href={`/courses/${enr.slug}`} className="btn-primary text-sm px-5">Continue</Link>
          </div>
        )) : (
          <div className="text-slate-500">You haven't purchased any courses yet.</div>
        )}
      </div>
    </div>
  );
}
