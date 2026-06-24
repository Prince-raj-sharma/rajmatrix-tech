export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container max-w-3xl py-20">
        <h1 className="text-5xl font-semibold tracking-tighter mb-4">About RajMatrix.Tech</h1>
        <p className="text-xl text-slate-600 mb-8">We believe that quality education should be accessible, structured, and practical.</p>
        
        <div className="prose text-slate-600">
          <p>RajMatrix.Tech is a modern education platform built for serious learners who want real results. We curate the highest-quality content in Computer Science, AI, System Design, and more.</p>
          <p>Our instructors are industry professionals and professors from top Indian institutions and global tech companies.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="font-semibold">12,400+</div>
            <div className="text-sm text-slate-600">Students</div>
          </div>
          <div>
            <div className="font-semibold">150+</div>
            <div className="text-sm text-slate-600">Premium Courses</div>
          </div>
          <div>
            <div className="font-semibold">320+</div>
            <div className="text-sm text-slate-600">Study Materials</div>
          </div>
        </div>
      </div>
    </div>
  );
}
