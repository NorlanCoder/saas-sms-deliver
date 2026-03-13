import { useState } from "react";
import logo from "../../img/logo-removebg-preview.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Products", "Solutions", "Resources", "Pricing"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
        {/* <img src={logo} alt="Helpdesk Logo" className="h-8 w-auto" /> */}
        <div className="flex items-center gap-2">
          <img src="../../public/favicone.png" alt="" className="w-8" />
          <span className="font-bold text-black text-base">Helpdesk</span>
        </div>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm text-slate-600 hover:text-slate-900 px-3 py-2 transition-colors"
          >
            Log in
          </a>
          <a
            href="#"
            className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-full transition-colors"
          >
            Book a demo
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4">
          {links.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2 border-t border-slate-100">
            <a
              href="#"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Log in
            </a>
            <a
              href="#"
              className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-center transition-colors"
            >
              Get a demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
