import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, isAdmin, isEmployee, setAuth } from "../auth/auth.js";

const defaultFields = {
  username: "",
  password: ""
};

const demoUsers = [
  { username: "admin", password: "admin123", roles: ["ADMIN", "EMPLOYEE", "CLIENT"] },
  { username: "employee", password: "employee123", roles: ["EMPLOYEE"] }
];

export default function Login() {
  const navigate = useNavigate();
  const [fields, setFields] = useState(defaultFields);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectByRole = (roles) => {
    if (isAdmin(roles)) {
      navigate("/dashboard", { replace: true });
      return;
    }

    if (isEmployee(roles)) {
      navigate("/pos", { replace: true });
      return;
    }

    navigate("/login", { replace: true });
  };

  const handleChange = (event) => {
    setFields((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  useEffect(() => {
    const auth = getAuth();
    if (auth.token) {
      redirectByRole(auth.roles || []);
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const username = fields.username.trim();
      const password = fields.password;
      const match = demoUsers.find(
        (user) => user.username === username && user.password === password
      );

      if (!match) {
        setError("Credenciales incorrectas.");
        return;
      }

      setAuth({
        token: `demo-token-${match.username}`,
        username: match.username,
        roles: match.roles
      });

      redirectByRole(match.roles);
    } finally {
      setLoading(false);
    }
  };

  const handleUseExisting = () => {
    const auth = getAuth();
    if (auth.token) {
      redirectByRole(auth.roles || []);
    }
  };

  return (
    <div className="min-h-screen grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <section className="hidden lg:flex flex-col justify-between p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white">
            M
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-500">MiniMarket</div>
            <div className="text-2xl font-display font-semibold text-slate-900">Control Center</div>
          </div>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-display font-semibold text-slate-900 leading-tight">
            Acceso seguro para el equipo del supermercado.
          </h1>
          <p className="text-base text-slate-600 max-w-lg">
            Administra inventario, usuarios y reportes desde el panel general o
            entra directo al punto de venta si eres empleado de caja.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Panel general", body: "Metricas de ventas en tiempo real." },
              { title: "POS rapido", body: "Venta directa con catalogo visual." },
              { title: "Seguridad", body: "Roles y permisos por usuario." },
              { title: "Reportes", body: "Descarga PDF, Excel o Word." }
            ].map((item) => (
              <div key={item.title} className="card-surface rounded-2xl p-4">
                <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                <div className="mt-2 text-xs text-slate-500">{item.body}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate-400">
          Usa tu cuenta de administrador o empleado para continuar.
        </div>
      </section>

      <section className="flex items-center justify-center p-6">
        <div className="card-surface w-full max-w-md rounded-3xl p-8 shadow-xl">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Acceso</div>
            <h2 className="mt-2 text-3xl font-display font-semibold text-slate-900">
              Inicia sesion
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Admin: panel general. Empleado: POS.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">Usuario</label>
              <input
                name="username"
                value={fields.username}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-400"
                placeholder="admin"
                autoComplete="username"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">Contrasena</label>
              <input
                type="password"
                name="password"
                value={fields.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-400"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-600">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-emerald-500 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Ingresando..." : "Entrar"}
            </button>
          </form>

          <button
            type="button"
            onClick={handleUseExisting}
            className="mt-4 w-full rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600"
          >
            Continuar con sesion activa
          </button>

          <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
            Demo admin: admin / admin123
          </div>
        </div>
      </section>
    </div>
  );
}
