// import image1 from "../../img/111.png";
// import image2 from "../../img/222.png";

// export default function Hero() {
//   return (
//     <section className="relative overflow-hidden bg-slate-50 pt-24 sm:pt-28 pb-0">

//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
//           <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight max-w-3xl mb-4 sm:mb-5">
//             AI-powered support platform for teams
//           </h1>
//           <p className="text-slate-500 text-base sm:text-lg max-w-lg mb-7 sm:mb-8">
//             Boost team collaboration and resolve customer issues faster with AI-driven support, all in one platform.
//           </p>
//           <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
//             <a href="#" className="w-full sm:w-auto text-center text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full transition-colors">
//               Book a demo
//             </a>
//             <a href="#" className="text-base font-medium text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-colors">
//               Try for free
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <path d="M5 12h14M12 5l7 7-7 7" />
//               </svg>
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row items-end gap-3 px-4 sm:px-6 lg:px-0">
//         <div className="w-full lg:w-[58vw] shrink-0 h-56 sm:h-80 lg:h-[560px] overflow-hidden lg:rounded-4xl rounded-2xl lg:rounded-l-none">
//           <img
//             src={image1}
//             alt="Support team"
//             className="w-full h-full object-cover object-center"
//           />
//         </div>

//         <div className="w-full lg:flex-1 shrink-0 h-48 sm:h-72 lg:h-[500px] overflow-hidden rounded-2xl lg:mr-6">
//           <img
//             src={image2}
//             alt="Chat widget"
//             className="w-full h-full object-cover object-top shadow-xl"
//           />
//         </div>
//       </div>

//     </section>
//   );
// }

import image1 from "../../img/111.png";
import image2 from "../../img/222.png";

const messages = [
  {
    name: "Kyle Lawyer",
    tag: "RE: SUPPORT",
    time: "now",
    avatar: null,
    text: "Hi, I placed an order last week, and it's still not here. Can someone give me an update?",
  },
  {
    name: "Debra",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&q=80",
    text: "@Paulo can you checkout this logistic query from Kyle?",
  },
  {
    name: "Paulo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&q=80",
    text: "@Debra This is done. I just reached out to the logistics team and it's resolved.",
    reactions: true,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-24 sm:pt-28 pb-0">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight max-w-3xl mb-4 sm:mb-5">
            AI-powered support platform for teams
          </h1>
          <p className="text-slate-500 text-base sm:text-lg max-w-lg mb-7 sm:mb-8">
            Boost team collaboration and resolve customer issues faster with AI-driven support, all in one platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a href="#" className="w-full sm:w-auto text-center text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full transition-colors">
              Book a demo
            </a>
            <a href="#" className="text-base font-medium text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-colors">
              Try for free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-stretch gap-1.5 pl-1.5 pr-4 sm:pr-6 lg:pr-6">

        <div className="relative w-full lg:w-[58%] shrink-0 h-56 sm:h-80 lg:h-[540px] overflow-hidden rounded-3xl lg:rounded-4xl">
          <img src={image1} alt="Support team" className="w-full h-full object-cover object-center" />

          <div className="absolute top-3 right-3 w-28 sm:w-36 lg:w-44 rounded-2xl overflow-hidden border-2 border-white shadow-lg aspect-video">
            <img src={image2} alt="Team member" className="w-full h-full object-cover" />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-400" />
            <span className="w-3 h-3 rounded-full bg-indigo-300" />
            <span className="w-3 h-3 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="w-full lg:flex-1 bg-white rounded-3xl lg:rounded-4xl shadow-sm border border-slate-100 flex flex-col justify-between overflow-hidden">
          <div className="p-4 flex flex-col gap-4 flex-1">
            {messages.map((msg, i) => (
              <div key={i} className="flex items-start gap-3">
                {msg.avatar ? (
                  <img src={msg.avatar} alt={msg.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                ) : (
                  <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-slate-800">{msg.name}</span>
                    {msg.tag && (
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                        {msg.tag}
                      </span>
                    )}
                    {msg.time && <span className="text-xs text-slate-400 ml-auto">{msg.time}</span>}
                  </div>
                  <p className="text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2 leading-relaxed">
                    {msg.text}
                  </p>
                  {msg.reactions && (
                    <div className="flex items-center gap-2 mt-1.5 px-1">
                      <span className="text-xs bg-slate-100 rounded-full px-2 py-0.5">🔥 1</span>
                      <span className="text-xs bg-slate-100 rounded-full px-2 py-0.5">😊</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 px-4 py-3 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            <span className="text-xs text-slate-500 truncate">Marcello moved this conversation to</span>
            <span className="flex items-center gap-1 text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-lg ml-auto shrink-0">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              Fulfilment
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}