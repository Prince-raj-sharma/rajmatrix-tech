'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface PDF {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  thumbnail?: string;
  pages: number;
}

export default function StorePage() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/pdfs')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPdfs(data.data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="container py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold tracking-tight">PDF Store</h1>
          <p className="text-lg text-slate-600">Premium study materials &amp; notes</p>
        </div>

        {loading ? (
          <div>Loading PDFs...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pdfs.length > 0 ? pdfs.map(pdf => (
              <div key={pdf._id} className="card p-5 flex flex-col">
                <div className="h-40 bg-slate-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  {pdf.thumbnail ? (
                    <img src={pdf.thumbnail} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">📄</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg leading-tight mb-1">{pdf.title}</h3>
                  <p className="text-xs text-slate-500 mb-3">{pdf.pages} pages • {pdf.category}</p>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-4">{pdf.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t">
                  <span className="font-semibold text-xl tracking-tight">₹{pdf.price}</span>
                  <Link href={`/store/${pdf.slug}`} className="btn-primary text-sm px-4 py-1.5">Buy Now</Link>
                </div>
              </div>
            )) : (
              <p className="col-span-full text-center py-8 text-slate-500">No PDFs available. Admin can upload PDFs.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
