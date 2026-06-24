'use client';

import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="border-b border-white/10 bg-black/50">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-black font-bold">RM</span>
            </div>
            <div>
              <span className="font-semibold">RajMatrix</span> <span className="text-white/60">Admin</span>
            </div>
          </div>
          <div className="text-xs px-3 py-1 bg-red-500/10 text-red-400 rounded">LIVE MODE</div>
        </div>
      </div>

      <div className="container py-10">
        <h1 className="text-4xl font-semibold tracking-tighter mb-2">Admin Dashboard</h1>
        <p className="text-white/60 mb-10">Manage courses, PDFs, users, and payments.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Courses", desc: "Upload & manage courses", href: "/admin/courses", icon: "📚" },
            { title: "PDF Store", desc: "Upload & manage study materials", href: "/admin/pdfs", icon: "📄" },
            { title: "Users", desc: "View registered users", href: "/admin/users", icon: "👥" },
            { title: "Orders & Payments", desc: "Verify payments", href: "/admin/orders", icon: "💳" },
          ].map((item, idx) => (
            <Link key={idx} href={item.href} className="block bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition">
              <div className="text-3xl mb-4">{item.icon}</div>
              <div className="font-semibold text-lg">{item.title}</div>
              <div className="text-sm text-white/50 mt-1">{item.desc}</div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-xs text-white/40">
          All data is stored in MongoDB Atlas. Payments processed via Razorpay (LIVE).
        </div>
      </div>
    </div>
  );
}
