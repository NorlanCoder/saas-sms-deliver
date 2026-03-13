const plans = [
  {
    name: "Starter",
    desc: "Perfect for teams just getting started.",
    price: "$8.99",
    cta: "Try for free",
    ctaStyle: "border",
    features: [
      "Up to 5 users per month",
      "Core integrations for your team",
      "Email & chat support",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    desc: "Advanced features for growing teams",
    price: "$24.99",
    cta: "Try for free",
    ctaStyle: "solid",
    features: [
      "Unlimited users",
      "Core integrations for your team",
      "Email & chat support",
      "Dedicated account manager",
      "Enterprise-grade security",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    desc: "Custom solutions for large teams",
    price: "$32.99",
    cta: "Contact sales",
    ctaStyle: "border",
    features: [
      "Unlimited users",
      "Core integrations for your team",
      "Email & chat support",
      "Dedicated account manager",
      "Enterprise-grade security",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative mx-6 rounded-4xl py-24 px-6 bg-[#0f1033] overflow-hidden">
      {/* <div className="absolute top-6 right-10 flex gap-2 opacity-40">
        <div className="w-10 h-10 bg-indigo-800 rounded-lg" />
        <div className="w-10 h-10 bg-indigo-700 rounded-lg mt-4" />
      </div>
      <div className="absolute bottom-10 left-8 flex gap-2 opacity-30">
        <div className="w-10 h-10 bg-indigo-800 rounded-lg mt-4" />
        <div className="w-10 h-10 bg-indigo-700 rounded-lg" />
      </div> */}

      <div className="max-w-7xl  mx-auto">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-indigo-900 text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-xl">
            Simple pricing plans that scale with you
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 ${
                plan.highlighted
                  ? "bg-indigo-600 shadow-2xl shadow-indigo-900 md:-mt-4 md:scale-105 z-10"
                  : "bg-[#1a1d4a] border border-indigo-900/50"
              }`}
            >
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className={`text-sm ${plan.highlighted ? "text-indigo-200" : "text-slate-400"}`}>
                  {plan.desc}
                </p>
              </div>

              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className={`text-sm mb-1 ${plan.highlighted ? "text-indigo-200" : "text-slate-400"}`}>
                  /month
                </span>
              </div>

              <a
                href="#"
                className={`w-full text-center text-sm font-semibold py-3 rounded-xl transition-colors ${
                  plan.ctaStyle === "solid"
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "border border-slate-500 text-white hover:border-white"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted ? "white" : "#818cf8"} strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={`text-sm ${plan.highlighted ? "text-indigo-100" : "text-slate-300"}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#" className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full transition-colors">
            Book a demo
          </a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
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