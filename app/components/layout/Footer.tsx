const columns = [
  {
    title: "Products",
    links: ["Shared inbox", "Ticketing", "Knowledge base", "Team collaboration", "Integrations"],
  },
  {
    title: "Use cases",
    links: ["Customer support", "Inbox management", "Smart collaboration", "Omni-channel", "Omni-channel"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Become a partner", "Contact support", "Customer referral"],
  },
  {
    title: "Legal",
    links: ["Customer stories", "Blog", "Developers", "Academy", "API"],
  },
];

const socials = ["Twitter", "Instagram", "Linkedin"];

export default function Footer() {
  return (
    <footer className="bg-[#0f1033] px-6 pt-16 pb-8 m-6 rounded-4xl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-5">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1 flex flex-col items-start sm:items-end gap-4">
            <div className="flex items-center gap-4">
              {socials.map((s) => (
                <a key={s} href="#" className="text-slate-400 text-sm font-medium hover:text-white transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-indigo-900/50 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="../../public/favicone.png" alt=""  className="w-8"/>
            <span className="font-bold text-white text-base">Helpdesk</span>
          </div>

          <p className="text-slate-400 text-sm">© Copyright Helpdesk 2025.</p>
        </div>
      </div>
    </footer>
  );
}