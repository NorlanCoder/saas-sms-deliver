const posts = [
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80",
    title: "5 support message templates to improve your team's CSAT",
  },
  {
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    title: "How Google's team boosted efficiency",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    title: "The future of workplace collaboration",
  },
];

export default function Blog() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2  border border-slate-200 rounded-full mb-6 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5" >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
              </svg>
              Resources
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
              Insights & strategies to help your team work better
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Stay ahead with our latest guides, case studies, and webinars designed to help you optimize productivity.
            </p>
          </div>

          <a
            href="#"
            className="flex-shrink-0 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-full transition-colors"
          >
            See more resources
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {posts.map((post) => (
            <div key={post.title} className="bg-slate-50 rounded-2xl border border-slate-100 shadow-sm overflow-hidden group">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-slate-900 leading-snug mb-4">
                  {post.title}
                </h3>
                <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:gap-2.5 transition-all">
                  Read more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}