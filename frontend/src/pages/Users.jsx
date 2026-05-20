const users = [
  {
    id: 1,
    name: "Sanny Miul",
    role: "Administrador",
    activity: "Revisando reportes",
    tone: "bg-teal-400"
  },
  {
    id: 2,
    name: "Papper Marty",
    role: "Empleado",
    activity: "Procesando venta",
    tone: "bg-violet-400"
  },
  {
    id: 3,
    name: "Joel Stu",
    role: "Cliente",
    activity: "Consultando inventario",
    tone: "bg-amber-300"
  },
  {
    id: 4,
    name: "Papper Marty",
    role: "Supervisor",
    activity: "Validando stock",
    tone: "bg-lime-400"
  },
  {
    id: 5,
    name: "Joel Stu",
    role: "Cajero",
    activity: "Cerrando caja",
    tone: "bg-cyan-400"
  },
  {
    id: 6,
    name: "Sanny Miul",
    role: "Operador",
    activity: "Actualizando precios",
    tone: "bg-emerald-400"
  }
];

export default function Users() {
  return (
    <section className="card-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Usuarios</div>
          <h2 className="font-display text-2xl text-slate-900">Usuarios activos</h2>
        </div>
        <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
          Gestionar usuarios
        </button>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-4 border-b border-slate-100 px-5 py-4 last:border-b-0"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${user.tone}`}>
              <span className="h-6 w-6 rounded-full bg-white/70"></span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <div className="truncate text-sm font-semibold text-slate-900">{user.name}</div>
                <div className="text-xs text-slate-400">{user.role}</div>
              </div>
              <div className="truncate text-xs text-slate-500">{user.activity}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
