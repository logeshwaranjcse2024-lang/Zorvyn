import { Menu, Moon, Sun } from "lucide-react";
import Badge from "../ui/Badge";
import useFinanceStore from "../../store/useFinanceStore";

export default function Navbar({ onMenuClick, darkMode, toggleDarkMode }) {
  const role = useFinanceStore((state) => state.role);
  const setRole = useFinanceStore((state) => state.setRole);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 md:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-xl bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-100 lg:hidden"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Your finance command center</h2>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Badge tone="info" className="hidden sm:inline-flex">
            {role.toUpperCase()}
          </Badge>

          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Role switcher"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            <span className="hidden sm:inline">{darkMode ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
