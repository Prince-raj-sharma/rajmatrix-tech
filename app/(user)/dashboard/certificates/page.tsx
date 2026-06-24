'use client';

import { useEffect, useState } from 'react';

export default function MyCertificates() {
  const [certs, setCerts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/certificates').then(r => r.json()).then(d => {
      if (d.success) setCerts(d.data);
    });
  }, []);

  const downloadCert = (cert: any) => {
    // Simple text-based certificate (can be enhanced with PDF generation)
    const content = `
RAJMATRIX.TECH CERTIFICATE

This is to certify that

${cert.studentName}

has successfully completed the course

${cert.courseName}

on ${new Date(cert.issuedAt).toLocaleDateString()}

Certificate ID: ${cert.certificateId}

---
RajMatrix.Tech
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${cert.certificateId}.txt`;
    a.click();
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-8">My Certificates</h1>

      {certs.length === 0 && <p className="text-slate-500">No certificates yet. Complete courses to earn them.</p>}

      <div className="grid gap-4">
        {certs.map(cert => (
          <div key={cert._id} className="card p-6">
            <div className="font-semibold text-lg">{cert.courseName}</div>
            <div className="text-sm mt-1">Issued: {new Date(cert.issuedAt).toLocaleDateString()}</div>
            <div className="text-xs mt-1 text-slate-500">ID: {cert.certificateId}</div>

            <button onClick={() => downloadCert(cert)} className="btn-primary mt-4 text-sm px-5">
              Download Certificate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
