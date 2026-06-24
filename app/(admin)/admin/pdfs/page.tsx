'use client';

import { useState } from 'react';

export default function AdminPDFs() {
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', pages: '' });
  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert('Please select a PDF file');

    setLoading(true);
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    formData.append('file', file);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    const res = await fetch('/api/admin/pdfs', { method: 'POST', body: formData });
    const result = await res.json();
    setLoading(false);

    if (result.success) {
      setMessage('✅ PDF uploaded successfully to Cloudinary!');
      setForm({ title: '', description: '', price: '', category: '', pages: '' });
      setFile(null);
      setThumbnail(null);
    } else {
      setMessage('Error: ' + result.error);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto text-white">
      <h1 className="text-3xl font-semibold mb-8">Upload New PDF</h1>
      {message && <div className="p-4 bg-emerald-950 mb-6 rounded">{message}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <input className="input bg-white/10 text-white" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
        <textarea className="input bg-white/10 text-white h-20" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required />
        
        <div className="grid grid-cols-2 gap-4">
          <input className="input bg-white/10 text-white" type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
          <input className="input bg-white/10 text-white" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required />
        </div>

        <input className="input bg-white/10 text-white" type="number" placeholder="Pages" value={form.pages} onChange={e=>setForm({...form,pages:e.target.value})} />

        <div>
          <label className="text-xs text-white/70">PDF File</label>
          <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files?.[0]||null)} required />
        </div>

        <div>
          <label className="text-xs text-white/70">Thumbnail (optional)</label>
          <input type="file" accept="image/*" onChange={e=>setThumbnail(e.target.files?.[0]||null)} />
        </div>

        <button disabled={loading} className="btn-primary w-full py-3 bg-white text-black">
          {loading ? 'Uploading...' : 'Upload PDF'}
        </button>
      </form>
    </div>
  );
}
