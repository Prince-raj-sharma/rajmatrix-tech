'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import VideoPlayer from '@/components/course/VideoPlayer';

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const listRes = await fetch('/api/courses');
        const listData = await listRes.json();
        const metadata = listData.data?.find((c: any) => c.slug === slug);
        if (!metadata) {
          setError('Course not found');
          setLoading(false);
          return;
        }
        setCourse(metadata);

        // Try to fetch full protected data
        const detailRes = await fetch(`/api/courses/${metadata._id}`);
        if (detailRes.status === 403) {
          setError('Purchase required or access expired');
          setLoading(false);
          return;
        }
        const detailData = await detailRes.json();
        if (detailData.success) {
          setCourse(detailData.data);
          // Try to get enrollment info for validity display
          const enrollRes = await fetch('/api/user/enrollments');
          if (enrollRes.ok) {
            const eData = await enrollRes.json();
            const myEnroll = eData.data?.find((e: any) => e.courseId === metadata._id);
            setEnrollment(myEnroll);
          }
        }
      } catch (e) {
        setError('Failed to load course');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const handlePurchase = async () => {
    if (!course) return;
    const res = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: course.price,
        itemId: course._id,
        type: 'course',
        itemTitle: course.title,
      }),
    });
    const data = await res.json();
    if (data.success) {
      window.location.href = `/payments/checkout?orderId=${data.orderId}&amount=${data.amount}&item=${encodeURIComponent(course.title)}`;
    }
  };

  if (loading) return <div className="container py-20">Loading...</div>;
  if (!course) return <div className="container py-20">{error || 'Course not found'}</div>;

  const hasAccess = !!course.videoUrl;
  const remaining = enrollment?.remainingDays;

  return (
    <div className="container max-w-5xl py-10">
      <Link href="/courses" className="text-sm">← Back to Courses</Link>

      <div className="mt-6 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h1 className="text-4xl font-semibold tracking-tight">{course.title}</h1>
          <p className="mt-1 text-lg text-slate-600">by {course.instructor}</p>

          <div className="mt-4 text-sm">
            {course.validityType === 'lifetime' ? (
              <span className="text-emerald-600">Lifetime Access</span>
            ) : (
              <span>Validity: {course.validityDays} days</span>
            )}
            {course.certificateEnabled && <span className="ml-3 text-blue-600">• Certificate on completion</span>}
          </div>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Video Content</h3>
            {hasAccess ? (
              <VideoPlayer videoUrl={course.videoUrl} title={course.title} />
            ) : (
              <div className="bg-slate-900 text-white rounded-2xl aspect-video flex flex-col items-center justify-center p-8 text-center">
                <div className="text-4xl mb-4">🔒</div>
                <p className="font-medium">Protected Content</p>
                <p className="text-sm text-white/70 mt-2">Purchase to unlock secure streaming</p>
                <button onClick={handlePurchase} className="mt-6 bg-white text-black px-6 py-2 rounded font-semibold text-sm">
                  Purchase — ₹{course.price}
                </button>
              </div>
            )}
          </div>

          {enrollment && remaining !== null && (
            <div className="mt-4 text-sm bg-yellow-50 text-yellow-800 p-3 rounded">
              You have <strong>{remaining} days</strong> remaining on this course.
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-6">
            <div className="text-4xl font-semibold tracking-tighter mb-1">₹{course.price}</div>
            <div className="text-sm text-emerald-600 mb-6">Lifetime access • All updates included</div>

            <button onClick={handlePurchase} className="btn-primary w-full py-3 mb-3 text-base">
              Enroll Now
            </button>

            <div className="text-xs text-center text-slate-500">30-day money back guarantee</div>
          </div>
        </div>
      </div>
    </div>
  );
}
