import { useState } from "react";

const testimonials = [
  {
    quote: "This platform has completely transformed our workflow. Our team can now resolve customer issues in half the time, and collaboration has never been smoother.",
    name: "Isabella Rodrigo",
    title: "Head of Customer Success",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
  },
  {
    quote: "We've tried many tools before, but nothing comes close. The AI-powered features save us hours every week and our customers notice the difference.",
    name: "Marcus Chen",
    title: "Support Team Lead",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    quote: "Onboarding was seamless and the integrations work perfectly. Our response time dropped by 60% in the first month alone.",
    name: "Sophie Laurent",
    title: "Operations Manager",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&q=80",
  },
];

export default function Testimonial() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="px-4 sm:px-6 py-6 sm:py-10">
      <div className="max-w-7xl mx-auto bg-indigo-600 rounded-3xl px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          <div className="w-full lg:w-3/5 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
            <p className="text-white text-lg sm:text-2xl lg:text-3xl font-medium leading-relaxed">
              "{t.quote}"
            </p>

            <div>
              <p className="text-white font-bold text-base">{t.name}</p>
              <p className="text-indigo-200 text-sm">{t.title}</p>
            </div>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all rounded-full ${i === active ? "w-6 h-2.5 bg-white" : "w-2.5 h-2.5 bg-indigo-400 hover:bg-indigo-200"}`}
                />
              ))}
            </div>
          </div>

          <div className="w-full lg:w-2/5 flex justify-center">
            <div className="relative w-56 h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-80">
              <div className="absolute inset-0 bg-indigo-400 rounded-3xl rotate-3 opacity-40" />
              <img
                src={t.avatar}
                alt={t.name}
                className="relative w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}