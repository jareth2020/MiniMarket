import { useNavigate } from "react-router-dom";
import { clearAuth, getAuth } from "../auth/auth.js";

export default function EmployeeLayout({ children }) {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex flex-col gap-3 px-6 pt-6 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
            M
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">MiniMarket</div>
            <div className="text-lg font-display font-semibold text-slate-900">Punto de venta</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
            {auth.username || "Empleado"}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
          >
            Salir
          </button>
        </div>
      </header>
      <main className="px-6 pb-10">{children}</main>
    </div>
  );
}
