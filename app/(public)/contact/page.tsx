'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container max-w-2xl py-20">
        <h1 className="text-4xl font-semibold tracking-tight">Get in touch</h1>
        <p className="mt-2 text-slate-600">Have questions? We’re here to help.</p>

        {submitted ? (
          <div className="mt-10 p-8 bg-emerald-50 rounded-3xl border border-emerald-200">
            <p className="text-emerald-800">Thank you. We’ll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input className="input" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" className="input" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea className="input h-32 resize-y" required></textarea>
            </div>
            <button type="submit" className="btn-primary px-8">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}
