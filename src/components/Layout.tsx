import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import badgeLogo from "../assets/badge-logo.png";
import shieldLogo from "../assets/shield-logo.png";
import { navItems } from "../data/site";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-command"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight/95 text-white backdrop-blur">
        <div className="section-shell">
          <div className="flex h-20 items-center justify-between gap-5">
            <Link to="/" className="focus-ring flex items-center gap-3 rounded-md" onClick={() => setOpen(false)}>
              <img src={shieldLogo} alt="San Andreas State Police shield" className="h-12 w-10 object-contain" />
              <span className="leading-tight">
                <span className="block text-sm font-black uppercase tracking-wide">San Andreas</span>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-badge">State Police</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `focus-ring rounded-md px-3 py-2 text-sm font-bold transition ${
                      isActive ? "bg-white text-command" : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <a
              href="tel:911"
              className="focus-ring hidden items-center gap-2 rounded-md bg-badge px-4 py-2 text-sm font-black uppercase tracking-wide text-midnight transition hover:bg-[#d9b86d] sm:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Emergency 911
            </a>

            <button
              type="button"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 lg:hidden"
              aria-label="Toggle navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open ? (
            <nav className="grid gap-2 border-t border-white/10 py-4 lg:hidden" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-3 text-sm font-bold ${
                      isActive ? "bg-white text-command" : "text-slate-200 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          ) : null}
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="bg-midnight py-12 text-white">
        <div className="section-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <img src={badgeLogo} alt="" className="h-20 w-20 object-contain" />
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              The San Andreas State Police provides professional law-enforcement services, traffic safety,
              emergency response, and public assistance across the state.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wide text-badge">Headquarters</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              1904 Integrity Way
              <br />
              Los Santos, San Andreas
              <br />
              Non-emergency: (555) 190-4000
            </p>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wide text-badge">Quick Links</h2>
            <div className="mt-4 grid gap-2">
              {navItems.slice(1).map((item) => (
                <Link key={item.href} to={item.href} className="text-sm text-slate-300 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
