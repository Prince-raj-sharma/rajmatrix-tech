'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0A2540] flex items-center justify-center">
            <span className="text-white font-bold text-xl tracking-tighter">RM</span>
          </div>
          <div>
            <span className="font-semibold text-2xl tracking-tight">RajMatrix</span>
            <span className="font-medium text-slate-500">.Tech</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/courses" className="nav-link">Courses</Link>
          <Link href="/store" className="nav-link">PDF Store</Link>
          <Link href="/blog" className="nav-link">Blog</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-outline text-sm px-5 py-2">Log in</Link>
          <Link href="/login" className="btn-primary text-sm px-6 py-2">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}
