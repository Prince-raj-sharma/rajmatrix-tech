'use client';

import Link from 'next/link';

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 border-r bg-white p-6">
        <div className="font-semibold text-xl mb-8">RajMatrix</div>
        
        <nav className="space-y-1 text-sm">
          <Link href="/dashboard" className="block px-3 py-2 hover:bg-slate-100 rounded">Dashboard</Link>
          <Link href="/dashboard/courses" className="block px-3 py-2 hover:bg-slate-100 rounded">My Courses</Link>
          <Link href="/dashboard/pdfs" className="block px-3 py-2 hover:bg-slate-100 rounded">My PDFs</Link>
          <Link href="/dashboard/orders" className="block px-3 py-2 hover:bg-slate-100 rounded">Order History</Link>
          <Link href="/dashboard/profile" className="block px-3 py-2 hover:bg-slate-100 rounded">Profile</Link>
          <Link href="/dashboard/change-password" className="block px-3 py-2 hover:bg-slate-100 rounded">Change Password</Link>
        </nav>

        <div className="mt-10 pt-6 border-t">
          <a href="/api/auth/logout" className="text-sm text-red-600">Logout</a>
        </div>
      </div>

      <div className="flex-1 p-8 bg-slate-50">
        {children}
      </div>
    </div>
  );
}
