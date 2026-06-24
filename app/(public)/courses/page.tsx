'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  duration: string;
  level: string;
  instructor: string;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses')
      .then(res => res.json())
      .then(data => {
        if (data.success) setCourses(data.data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="container py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold tracking-tight">All Premium Courses</h1>
          <p className="text-lg text-slate-600 mt-1">Learn from industry experts with lifetime access</p>
        </div>

        {loading ? (
          <div className="text-center py-20">Loading courses...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.length > 0 ? (
              courses.map((course) => (
                <div key={course._id} className="card item-card overflow-hidden">
                  <div className="h-48 bg-slate-900 relative">
                    {course.thumbnail ? (
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/30 text-6xl font-bold">RM</div>
                    )}
                    <div className="absolute top-4 right-4 badge badge-blue text-xs">{course.category}</div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs mb-2 text-slate-500">
                      <span>{course.duration}</span> • <span>{course.level}</span>
                    </div>
                    <h3 className="font-semibold text-xl leading-tight mb-1.5">{course.title}</h3>
                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-semibold tracking-tighter">₹{course.price}</span>
                        <span className="text-xs text-slate-500 ml-1">by {course.instructor}</span>
                      </div>
                      <Link href={`/courses/${course.slug}`} className="btn-primary text-sm px-5 py-2">Enroll</Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center py-10 text-slate-500">No courses available yet. Admin can add courses.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
