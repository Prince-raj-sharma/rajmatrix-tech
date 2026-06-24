'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditCourse() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState<any>({});
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/courses/${id}`).then(r => r.json()).then(data => {
      if (data.success) setForm(data.data);
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v !== undefined && v !== null) formData.append(k, String(v));
    });
    if (thumbnail) formData.append('thumbnail', thumbnail);
    if (video) formData.append('video', video);

    const res = await fetch(`/api/admin/courses/${id}`, {
      method: 'PUT',
      body: formData,
    });
    const result = await res.json();
    setLoading(false);

    if (result.success) {
      alert('Course updated!');
      router.push('/admin/courses');
    } else {
      alert('Error: ' + result.error);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto text-white">
      <h1 className="text-3xl font-semibold mb-8">Edit Course</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input className="input" value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" />
        <textarea className="input h-24" value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" />

        <div className="grid grid-cols-2 gap-4">
          <input className="input" type="number" value={form.price || ''} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Price" />
          <input className="input" value={form.instructor || ''} onChange={e => setForm({ ...form, instructor: e.target.value })} placeholder="Instructor" />
        </div>

        {/* Validity */}
        <div>
          <label className="text-sm">Validity</label>
          <select className="input" value={form.validityType} onChange={e => setForm({ ...form, validityType: e.target.value })}>
            <option value="lifetime">Lifetime</option>
            <option value="days">Limited Days</option>
          </select>
          {form.validityType === 'days' && (
            <input className="input mt-2" type="number" value={form.validityDays} onChange={e => setForm({ ...form, validityDays: parseInt(e.target.value) })} placeholder="Days" />
          )}
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" checked={!!form.certificateEnabled} onChange={e => setForm({ ...form, certificateEnabled: e.target.checked })} />
          <span>Certificate Enabled</span>
        </div>

        <div>
          <label className="text-sm block mb-1">New Thumbnail (optional)</label>
          <input type="file" accept="image/*" onChange={e => setThumbnail(e.target.files?.[0] || null)} />
        </div>

        <div>
          <label className="text-sm block mb-1">New Video (optional)</label>
          <input type="file" accept="video/*" onChange={e => setVideo(e.target.files?.[0] || null)} />
        </div>

        <button disabled={loading} className="btn-primary w-full py-3 bg-white text-black">Update Course</button>
      </form>
    </div>
  );
}
