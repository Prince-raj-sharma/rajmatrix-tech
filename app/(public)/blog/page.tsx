import Link from 'next/link';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Blog</h1>
            <p className="text-lg text-slate-600 mt-1">Insights from the RajMatrix team</p>
          </div>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-700">← Back</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {[
            { title: "How to Master Data Structures in 30 Days", date: "June 12, 2026", excerpt: "A practical guide to building strong foundations in DSA." },
            { title: "The 2026 System Design Playbook", date: "June 5, 2026", excerpt: "Modern approaches to system design for high-scale applications." }
          ].map((post, i) => (
            <div key={i} className="card p-7">
              <div className="text-xs text-slate-500 mb-2">{post.date}</div>
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-sm text-slate-600 mb-6">{post.excerpt}</p>
              <Link href="/blog" className="text-sm font-medium text-accent">Read article →</Link>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-400 mt-14">Full blog coming soon.</p>
      </div>
    </div>
  );
}
