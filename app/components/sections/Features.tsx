const inboxItems = [
  { label: "Customer orders", count: 3, color: "bg-blue-100 text-blue-600" },
  { label: "Billing questions", count: 7, color: "bg-violet-100 text-violet-600" },
  { label: "Tech support", count: 2, color: "bg-emerald-100 text-emerald-600" },
  { label: "Whatsapp", count: 1, color: "bg-green-100 text-green-600" },
];

const ticketItems = [
  { label: "Open", count: 4, color: "bg-blue-500" },
  { label: "Waiting for approve", count: 2, color: "bg-amber-400" },
  { label: "Resolved", count: 9, color: "bg-emerald-500" },
];

const teamMembers = [
  { initials: "AL", color: "bg-violet-500" },
  { initials: "MR", color: "bg-blue-500" },
  { initials: "TC", color: "bg-pink-500" },
];

export default function Features() {
  return (
    <section className="pt-2 pb-10  px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 max-w-xl mx-auto">
          <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Powerful features for smarter workflows
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-1">Inbox management</h3>
            <p className="text-sm text-slate-500 mb-6">
              Effortlessly manage your inbox with workflows and automations that keep your team organized quickly and efficiently.
            </p>
            <a href="#" className="text-xs font-semibold text-indigo-600 hover:underline mb-6 inline-block">
              Try for free →
            </a>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-700">Inbox</span>
                <span className="text-xs text-slate-400">All channels</span>
              </div>
              <div className="flex flex-col gap-2">
                {inboxItems.map((item) => (
                  <div key={item.label} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-slate-100">
                    <span className="text-xs text-slate-600">{item.label}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.color}`}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-1">Customer support</h3>
            <p className="text-sm text-slate-500 mb-6">
              Streamline support with powerful tools that help your team resolve customer issues quickly and deliver outstanding service.
            </p>
            <a href="#" className="text-xs font-semibold text-indigo-600 hover:underline mb-6 inline-block">
              Try for free →
            </a>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-700">Tickets</span>
                <span className="text-xs text-indigo-600 font-medium">+ New ticket</span>
              </div>
              <div className="flex flex-col gap-2">
                {ticketItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-white rounded-lg px-3 py-2 border border-slate-100">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.color}`} />
                    <span className="text-xs text-slate-600 flex-1">{item.label}</span>
                    <span className="text-xs font-bold text-slate-500">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-1">Smart collaboration</h3>
            <p className="text-sm text-slate-500 mb-6">
              Empower your team with real-time collaboration tools that connect everyone, streamline handoffs, and keep work moving forward.
            </p>
            <a href="#" className="text-xs font-semibold text-indigo-600 hover:underline mb-6 inline-block">
              Try for free →
            </a>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-700">Team</span>
                <span className="flex -space-x-2">
                  {teamMembers.map((m) => (
                    <span key={m.initials} className={`w-6 h-6 rounded-full ${m.color} text-white text-xs flex items-center justify-center font-bold border-2 border-white`}>
                      {m.initials}
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {["Design the customer to a final collaboration", "Assign the task to ensure it goes efficiently"].map((task, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white rounded-lg px-3 py-2 border border-slate-100">
                    <span className="w-4 h-4 rounded-full border-2 border-indigo-300 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#" className="w-full sm:w-auto text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl transition-colors text-center">
            Book a demo
          </a>
          <a href="#" className="w-full sm:w-auto text-sm font-medium text-slate-600 hover:text-slate-900 px-6 py-3 flex items-center justify-center gap-2 transition-colors">
            Try for free
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}