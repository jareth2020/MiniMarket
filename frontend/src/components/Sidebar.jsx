import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/pos", label: "POS" },
  { to: "/inventory", label: "Inventario" },
  { to: "/users", label: "Usuarios" },
  { to: "/reports", label: "Reportes" },
  { to: "/access", label: "Accesos" }
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex w-64 flex-col bg-slate-900 text-white shadow-[6px_0_24px_rgba(15,23,42,0.35)]">
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800 text-lg font-semibold">M</div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">MiniMarket</div>
            <div className="text-xl font-display font-semibold">Analytics</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                  : "text-white/70 hover:bg-white/5"
              }`
            }
          >
            <span className="h-2 w-2 rounded-full bg-white/60"></span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="m-4 rounded-2xl bg-slate-800/80 p-4 text-sm">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Status</div>
        <div className="mt-3 text-sm font-semibold text-emerald-300">All systems ready</div>
        <div className="mt-1 text-xs text-slate-400">Realtime sync enabled.</div>
      </div>
    </aside>
  );
}
