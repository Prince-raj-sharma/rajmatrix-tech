'use client';

import Link from 'next/link';

export default function MyPDFs() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-8 tracking-tight">My PDFs</h1>
      <div className="grid gap-4">
        <div className="card p-6 flex justify-between items-center">
          <div>
            <div className="font-medium">DSA Quick Reference Guide 2026</div>
            <div className="text-sm text-emerald-600">Purchased • Download available</div>
          </div>
          <a href="https://res.cloudinary.com/di93b92ow/raw/upload/v1/rajmatrix/pdfs/dsa-guide.pdf" 
             target="_blank" className="btn-outline text-sm">Download PDF</a>
        </div>
      </div>
    </div>
  );
}
