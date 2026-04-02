import { LayoutDashboard, ReceiptText, Lightbulb } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/transactions", label: "Transactions", icon: ReceiptText },
  { to: "/insights", label: "Insights", icon: Lightbulb },
];

function LinkItem({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
          isActive
            ? "bg-sky-600 text-white"
            : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

export default function Sidebar({ mobileOpen, closeMobile }) {
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 lg:block">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Finance Lens</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Dashboard</h1>
        </div>
        <nav className="space-y-2">
          {links.map((link) => (
            <LinkItem key={link.to} {...link} />
          ))}
        </nav>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/55 lg:hidden" onClick={closeMobile} aria-hidden="true" />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 border-r border-slate-200 bg-white p-6 transition-transform dark:border-slate-800 dark:bg-slate-950 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Navigate</h2>
          <button
            type="button"
            onClick={closeMobile}
            className="rounded-lg bg-slate-100 px-2 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            x
          </button>
        </div>
        <nav className="space-y-2">
          {links.map((link) => (
            <LinkItem key={link.to} {...link} onClick={closeMobile} />
          ))}
        </nav>
      </aside>

      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-3 border-t border-slate-200 bg-white/95 p-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 lg:hidden">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs ${
                isActive
                  ? "text-sky-600 dark:text-sky-300"
                  : "text-slate-500 dark:text-slate-300"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
