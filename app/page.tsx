import Link from 'next/link';

export default function RajMatrixLanding() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Top Navbar */}
      <nav className="border-b border-slate-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center">
              <span className="text-white font-bold text-xl tracking-tighter">RM</span>
            </div>
            <div>
              <span className="font-semibold text-2xl tracking-tight">RajMatrix</span>
              <span className="font-medium text-slate-500">.Tech</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="#courses" className="nav-link">Courses</Link>
            <Link href="#store" className="nav-link">PDF Store</Link>
            <Link href="#about" className="nav-link">About</Link>
            <Link href="/blog" className="nav-link">Blog</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="/login" 
              className="btn-outline text-sm px-5 py-2"
            >
              Log in
            </Link>
            <Link 
              href="/login" 
              className="btn-primary text-sm px-6 py-2"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-bg text-white pt-20 pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-sm mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              Trusted by 12,400+ learners
            </div>
            
            <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-[1.05] mb-6">
              Master skills.<br />Build your future.
            </h1>
            <p className="text-2xl md:text-3xl text-white/80 tracking-tight font-medium mb-10 max-w-2xl mx-auto">
              Premium courses, curated PDFs and notes.<br />Real learning. Real results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses" className="btn-accent text-lg px-10 py-3.5 rounded-2xl text-white font-semibold">
                Browse Courses
              </Link>
              <Link href="/store" className="bg-white/10 hover:bg-white/20 transition border border-white/30 text-white font-semibold px-10 py-3.5 rounded-2xl text-lg flex items-center justify-center">
                Explore Study Materials
              </Link>
            </div>

            <div className="mt-10 flex justify-center items-center gap-8 text-sm text-white/70">
              <div>✓ 150+ Premium Courses</div>
              <div>✓ 320+ Study PDFs</div>
              <div>✓ Lifetime Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="border-b border-slate-100 bg-slate-50 py-5">
        <div className="container">
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-slate-400 text-sm font-medium tracking-[1px]">
            <div>INDIAN INSTITUTE OF TECHNOLOGY</div>
            <div>ISRO • DRDO</div>
            <div>GOOGLE • MICROSOFT</div>
            <div>AMAZON • ADOBE</div>
          </div>
        </div>
      </div>

      {/* FEATURED COURSES */}
      <section id="courses" className="section container">
        <div className="flex items-end justify-between mb-9">
          <div>
            <span className="badge badge-blue mb-2">FEATURED</span>
            <h2 className="text-4xl font-semibold tracking-tight">Premium Courses</h2>
            <p className="text-lg text-slate-600 mt-1">Handpicked by experts. Designed for mastery.</p>
          </div>
          <Link href="/courses" className="btn-outline hidden md:block">View All Courses →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Advanced Data Structures & Algorithms", instructor: "Dr. Priya Sharma", price: "₹4,999", category: "Computer Science", rating: "4.9", students: "12.4k" },
            { title: "Full-Stack Web Development with Next.js", instructor: "Arjun Patel", price: "₹6,499", category: "Web Development", rating: "4.8", students: "8.9k" },
            { title: "Machine Learning Mastery", instructor: "Dr. Ananya Rao", price: "₹7,999", category: "AI & ML", rating: "4.9", students: "15.2k" }
          ].map((course, i) => (
            <div key={i} className="card item-card overflow-hidden group">
              <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center">
                <div className="text-white/30 text-6xl font-bold tracking-[-4px]">RM</div>
                <div className="absolute top-4 right-4 badge badge-blue text-xs">{course.category}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm mb-2 text-slate-500">
                  <span>⭐ {course.rating}</span>
                  <span>•</span>
                  <span>{course.students} students</span>
                </div>
                <h3 className="font-semibold text-xl tracking-tight leading-tight mb-2 pr-4 group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-600 mb-5">by {course.instructor}</p>
                
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-semibold tracking-tight">{course.price}</span>
                  </div>
                  <Link href="/courses" className="btn-primary text-sm px-5 py-2">Enroll Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center md:hidden">
          <Link href="/courses" className="btn-outline">View All Courses →</Link>
        </div>
      </section>

      {/* PDF STORE */}
      <section id="store" className="section bg-slate-50 border-y border-slate-100">
        <div className="container">
          <div className="flex items-end justify-between mb-9">
            <div>
              <span className="badge badge-green mb-2">STUDY MATERIALS</span>
              <h2 className="text-4xl font-semibold tracking-tight">Premium PDF Store</h2>
              <p className="text-lg text-slate-600">Curated notes, guides &amp; cheat sheets.</p>
            </div>
            <Link href="/store" className="btn-outline hidden md:block">Browse All PDFs →</Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: "DSA Quick Reference Guide", category: "Computer Science", price: "₹299" },
              { title: "System Design Interview Handbook", category: "Interviews", price: "₹449" },
              { title: "Machine Learning Formulas Cheat Sheet", category: "AI/ML", price: "₹249" },
              { title: "React & Next.js Best Practices", category: "Frontend", price: "₹349" },
              { title: "GATE CS Complete Notes 2026", category: "Exams", price: "₹799" }
            ].map((pdf, index) => (
              <div key={index} className="card item-card p-5 flex flex-col">
                <div className="flex-1">
                  <div className="bg-slate-100 h-36 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-1">📄</div>
                      <div className="text-[10px] text-slate-400 tracking-widest">PDF • {pdf.category}</div>
                    </div>
                  </div>
                  <h4 className="font-semibold leading-tight text-[15px] tracking-tight mb-1">{pdf.title}</h4>
                </div>
                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="font-semibold">{pdf.price}</div>
                  <Link href="/store" className="text-xs font-medium px-3 py-1.5 rounded bg-white border hover:bg-slate-50">Buy</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-4xl font-semibold tracking-tight">Learn in 3 simple steps</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { step: "01", title: "Choose & Purchase", desc: "Browse premium courses and study PDFs. Pay instantly with Razorpay." },
            { step: "02", title: "Get Instant Access", desc: "Access all videos and PDFs instantly from your personalized dashboard." },
            { step: "03", title: "Track & Master", desc: "Follow your progress, complete lessons, and earn completion certificates." }
          ].map((item, i) => (
            <div key={i} className="flex gap-5">
              <div className="text-4xl font-mono font-semibold text-slate-300 w-12">{item.step}</div>
              <div>
                <h4 className="font-semibold text-xl tracking-tight mb-2">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section bg-slate-900 text-white">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-4xl font-semibold tracking-tight">Real students.<br />Real results.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "The DSA course helped me crack my FAANG interview. Best investment I've made.", name: "Rohan Mehta", role: "Software Engineer @ Google" },
              { quote: "The GATE notes were incredibly well-organized. Cleared with AIR 34.", name: "Anjali Nair", role: "IIT Bombay" },
              { quote: "I love the progress tracking. Helped me stay consistent throughout my learning journey.", name: "Vikram Singh", role: "ML Engineer @ Microsoft" }
            ].map((t, i) => (
              <div key={i} className="bg-slate-800/60 border border-white/10 rounded-2xl p-8">
                <p className="text-lg text-white/90 mb-8 leading-relaxed">“{t.quote}”</p>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-white/60">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-semibold tracking-tight text-center mb-12">Frequently asked questions</h2>
          
          <div className="space-y-3">
            {[
              ["Do I get lifetime access?", "Yes. All purchases give you lifetime access to the content, including future updates."],
              ["Can I download the PDFs?", "Yes. Purchased PDFs can be downloaded and used offline."],
              ["What payment methods are supported?", "Razorpay supports UPI, cards, net banking, and all major wallets."],
              ["Do you offer refunds?", "We offer a 7-day full refund if you are unsatisfied with your purchase."],
              ["Are the courses recorded or live?", "All courses are high-quality pre-recorded with lifetime access."]
            ].map(([q, a], idx) => (
              <details key={idx} className="group border border-slate-200 rounded-2xl px-6 py-5 open:bg-slate-50">
                <summary className="font-medium cursor-pointer flex justify-between items-center text-lg">
                  {q}
                  <span className="text-xl group-open:rotate-45 transition">＋</span>
                </summary>
                <p className="mt-3 text-slate-600 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section bg-slate-50 border-t">
        <div className="container text-center">
          <h2 className="text-5xl font-semibold tracking-tighter mb-4">Ready to start learning?</h2>
          <p className="text-xl text-slate-600 mb-8">Join thousands of students mastering their careers today.</p>
          
          <Link href="/login" className="btn-primary text-lg px-9 py-4 rounded-2xl inline-flex">
            Create your free account
          </Link>
          <p className="text-sm text-slate-500 mt-4">No credit card required to browse. Payment only when you buy.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-12 bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RM</span>
                </div>
                <span className="font-semibold">RajMatrix.Tech</span>
              </div>
              <p className="text-sm text-slate-500 max-w-xs">Premium education platform for serious learners.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-8 text-sm">
              <div>
                <div className="font-semibold mb-4">Platform</div>
                <div className="space-y-1.5 text-slate-600">
                  <Link href="/courses">Courses</Link><br />
                  <Link href="/store">PDF Store</Link><br />
                  <Link href="/blog">Blog</Link>
                </div>
              </div>
              <div>
                <div className="font-semibold mb-4">Company</div>
                <div className="space-y-1.5 text-slate-600">
                  <Link href="/about">About</Link><br />
                  <Link href="/contact">Contact</Link><br />
                  <a href="#">Careers</a>
                </div>
              </div>
              <div>
                <div className="font-semibold mb-4">Legal</div>
                <div className="space-y-1.5 text-slate-600">
                  <a href="#">Privacy</a><br />
                  <a href="#">Terms</a><br />
                  <a href="#">Refund Policy</a>
                </div>
              </div>
              <div>
                <div className="font-semibold mb-4">Support</div>
                <div className="space-y-1.5 text-slate-600">
                  <Link href="/contact">Help Center</Link><br />
                  <a href="#">Community</a><br />
                  <a href="#">Status</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t text-center text-xs text-slate-400">
            © {new Date().getFullYear()} RajMatrix Technologies Pvt. Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
