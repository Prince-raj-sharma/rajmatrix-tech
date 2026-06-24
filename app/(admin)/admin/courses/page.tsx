'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminCourses() {
  const [courses, setCourses] = useState<any[]>([]);

  const fetchCourses = async () => {
    const res = await fetch('/api/admin/courses');
    const data = await res.json();
    if (data.success) setCourses(data.data);
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this course? This cannot be undone.')) return;
    const res = await fetch(`/api/admin/courses/${id}`, { method: 'DELETE' });
    if (res.ok) {
      alert('Course deleted');
      fetchCourses();
    }
  };

  return (
    <div className="p-8 text-white">
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-semibold">Manage Courses</h1>
        <Link href="/admin/courses" className="btn-primary px-6">+ New Course</Link>
      </div>

      <div className="grid gap-4">
        {courses.length === 0 && <p className="text-white/60">No courses yet.</p>}
        {courses.map(course => (
          <div key={course._id} className="bg-white/5 p-6 rounded-2xl flex justify-between items-center">
            <div>
              <div className="font-semibold text-lg">{course.title}</div>
              <div className="text-sm text-white/60">
                ₹{course.price} • {course.validityType === 'lifetime' ? 'Lifetime' : `${course.validityDays} Days`} • {course.certificateEnabled ? 'Certificate' : 'No Certificate'}
              </div>
              <div className="text-xs mt-1">Category: {course.categoryType === 'custom' ? course.customCategoryName : course.category}</div>
            </div>
            <div className="flex gap-3">
              <Link href={`/admin/courses/edit/${course._id}`} className="btn-outline px-5 py-1.5 text-sm">Edit</Link>
              <button onClick={() => handleDelete(course._id)} className="px-5 py-1.5 bg-red-600 hover:bg-red-700 rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
