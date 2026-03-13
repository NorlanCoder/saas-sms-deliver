import googleLogo from "../../img/google.png";
import hubspotLogo from "../../img/hubspot.png";
import airbnbLogo from "../../img/airbnb.png";
import airtaskerLogo from "../../img/airtasker.png";
import stripeLogo from "../../img/stripe.png";
import slackLogo from "../../img/slack.png";

const stats = [
  { value: "50k+", label: "Teams use our platform daily" },
  { value: "99%", label: "Customer satisfaction worldwide" },
  { value: "94%", label: "Average CSAT Score" },
  { value: "500+", label: "Integrations available" },
];

const partners = [
  { name: "Google", logo: googleLogo , taille : "h-50 w-auto max-w-[120px]"},
  { name: "HubSpot", logo: hubspotLogo, taille : "h-60 w-auto max-w-[120px]"},
  { name: "Airbnb", logo: airbnbLogo , taille: "h-60 w-auto max-w-[120px]"},
  { name: "Airtasker", logo: airtaskerLogo , taille: "h-60 w-auto max-w-[120px]"},
  { name: "Stripe", logo: stripeLogo , taille: "h-10 w-auto max-w-[120px]"},
  { name: "Slack", logo: slackLogo , taille: "h-60 w-auto max-w-[120px]"},
];

export default function About() {
  return (
    <section className="py-2 mt-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start mb-16 justify-between">
          <div className="w-full lg:w-1/2">
            <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              About us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
              Simplifying work to help teams do more
            </h2>
            <p className="text-black/60 text-base leading-relaxed mb-6">
              We believe productivity isn't about doing more — it's about doing what matters. Our platform is designed to break down silos, enhance communication, and drive efficiency, helping teams work smarter.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 rounded-full transition-colors">
              Learn more about us
            </a>
          </div>

          <div className="w-full lg:w-1/3 grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.value} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
                <p className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-8">
            {partners.map((partner) => (
              <div key={partner.name} className="group flex items-center justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={` ${partner.taille} object-contain grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}