'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function PDFDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [pdf, setPdf] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/pdfs');
      const data = await res.json();
      const found = data.data?.find((p: any) => p.slug === slug);
      setPdf(found);
      setLoading(false);
    }
    load();
  }, [slug]);

  const handlePurchase = async () => {
    if (!pdf) return;
    const res = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: pdf.price,
        itemId: pdf._id,
        type: 'pdf',
        itemTitle: pdf.title,
      }),
    });
    const data = await res.json();
    if (data.success) {
      window.location.href = `/payments/checkout?orderId=${data.orderId}&amount=${data.amount}&item=${encodeURIComponent(pdf.title)}`;
    }
  };

  const handleDownload = async () => {
    setError('');
    const res = await fetch(`/api/content/pdf-download?pdfId=${pdf._id}`);
    const data = await res.json();
    
    if (data.success) {
      setDownloadUrl(data.downloadUrl);
      // Trigger download
      window.open(data.downloadUrl, '_blank');
    } else {
      setError(data.error || 'Access denied');
    }
  };

  if (loading) return <div className="container py-20">Loading...</div>;
  if (!pdf) return <div className="container py-20">PDF not found</div>;

  return (
    <div className="container max-w-3xl py-10">
      <Link href="/store" className="text-sm">← Back to Store</Link>

      <div className="mt-6">
        <h1 className="text-4xl font-semibold tracking-tight">{pdf.title}</h1>
        <p className="text-lg text-slate-600 mt-1">{pdf.description}</p>

        <div className="mt-8 card p-8">
          <div className="text-3xl font-semibold mb-6">₹{pdf.price}</div>

          <button 
            onClick={handlePurchase}
            className="btn-primary w-full py-3 mb-4"
          >
            Purchase PDF
          </button>

          <button 
            onClick={handleDownload}
            className="btn-outline w-full py-3"
          >
            Download (if purchased)
          </button>

          {error && <p className="text-red-600 mt-3 text-sm">{error}</p>}
          {downloadUrl && <p className="text-emerald-600 mt-3 text-sm">Download link generated (expires soon)</p>}
        </div>
      </div>
    </div>
  );
}
