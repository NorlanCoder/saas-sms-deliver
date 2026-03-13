import dropboxLogo from "../../img/dropbox.png";
import facebookLogo from "../../img/facebook.png";
import hubspotLogo from "../../img/hubspot ico.png";
import whatsappLogo from "../../img/whatsapp.png";
import asanaLogo from "../../img/asana.png";
import frontLogo from "../../img/Front.webp";
import trelloLogo from "../../img/trello.png";
import instagramLogo from "../../img/instagram.png";
import clickupLogo from "../../img/clickup.png";
import dialpadLogo from "../../img/dialpad.png";

const col1 = [
  { name: "Dropbox", logo: dropboxLogo },
  { name: "WhatsApp", logo: whatsappLogo },
  { name: "Trello", logo: trelloLogo },
];

const col2 = [
  { name: "Facebook", logo: facebookLogo },
  { name: "Asana", logo: asanaLogo },
  { name: "Front", logo: frontLogo },
  { name: "Instagram", logo: instagramLogo },
];

const col3 = [
  { name: "HubSpot", logo: hubspotLogo },
  { name: "Dialpad", logo: dialpadLogo },
  { name: "ClickUp", logo: clickupLogo },
];

function AppCard({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center hover:scale-105 transition-transform duration-200">
      <img
        src={logo}
        alt={name}
        className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
      />
    </div>
  );
}

export default function Integration() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="w-full lg:w-1/2">
          <span className="inline-flex items-center gap-2  border border-slate-200 rounded-full mb-6 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5 ">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Integrations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
            500+ integrations to keep your team connected
          </h2>
          <p className="text-slate-500 text-base leading-relaxed mb-8">
            From communication to project management, we integrates with 500+
            apps, making it easier than ever to sync your workflow.
          </p>
          <div className="flex flex-row items-start gap-3">
            <a
              href="#"
              className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full transition-colors"
            >
              Book a demo
            </a>
            <a
              href="#"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-2 py-3 flex items-center gap-1.5 transition-colors"
            >
              Try for free
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="w-full lg:w-1/2 flex justify-center items-start gap-4 relative"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
          }}
        >
          <div className="flex flex-col gap-4 mt-8">
            {col1.map((app) => (
              <AppCard key={app.name} {...app} />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {col2.map((app) => (
              <AppCard key={app.name} {...app} />
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-4">
            {col3.map((app) => (
              <AppCard key={app.name} {...app} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
