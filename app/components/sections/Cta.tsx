export default function CtaFinal() {
  return (
    <section className="relative py-20 px-6  overflow-hidden">
      {/* <div className="absolute top-8 left-8 w-12 h-12 bg-indigo-100 rounded-xl rotate-6 opacity-60" />
      <div className="absolute top-16 left-20 w-7 h-7 bg-indigo-100 rounded-lg rotate-12 opacity-40" />
      <div className="absolute bottom-8 left-12 w-16 h-16 bg-indigo-100 rounded-xl rotate-3 opacity-50" />
      <div className="absolute bottom-16 left-28 w-8 h-8 bg-indigo-100 rounded-lg rotate-6 opacity-30" />
      <div className="absolute top-8 right-8 w-10 h-10 bg-indigo-100 rounded-xl rotate-12 opacity-50" />
      <div className="absolute top-20 right-20 w-6 h-6 bg-indigo-100 rounded-md rotate-6 opacity-30" /> */}

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="w-full lg:w-1/2">
          <span className="inline-flex items-center gap-2  border border-slate-200 rounded-full mb-6 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Join us today
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
            Ready to deliver exceptional service with Helpdesk?
          </h2>

          <p className="text-slate-500 text-base leading-relaxed mb-8">
            Unlock a new level of efficiency and collaboration for your team. Get started today and experience faster resolutions, seamless communication, and smarter workflows—all in one platform.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full transition-colors">
              Book a demo
            </a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors">
              Try for free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="w-full lg:w-1/3 relative">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80"
              alt="Support agent"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-xl shadow-lg px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className="text-xs text-slate-600">Paula marked this ticket as done</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className="text-xs font-semibold text-slate-700">Resolved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}