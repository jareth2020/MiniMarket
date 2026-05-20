import { useNavigate } from "react-router-dom";
import { clearAuth, getAuth } from "../auth/auth.js";

export default function Navbar() {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex flex-col gap-4 px-6 pt-6 pb-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Analytics</div>
          <div className="text-2xl font-display font-semibold text-slate-900">Control Dashboard</div>
        </div>
        <span className="hidden md:inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          Active
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <div className="flex w-full max-w-md items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Search</span>
          <input
            className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            placeholder="Buscar reportes, pedidos, usuarios"
          />
        </div>
        <div className="hidden lg:flex items-center gap-4 text-sm text-slate-500">
          <span>Active</span>
          <span>link</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
            {auth.username || "Admin"}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
          >
            Salir
          </button>
        </div>
      </div>
    </header>
  );
}
