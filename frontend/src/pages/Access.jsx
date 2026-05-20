const activeUsers = [
  { id: 1, name: "Juan M.", role: "Supervisor", location: "Caja 1" },
  { id: 2, name: "Ana P.", role: "Cajera", location: "Caja 2" },
  { id: 3, name: "Empleado 2", role: "Cajero", location: "Caja 4" }
];

const activeRegisters = [
  { id: 1, label: "Caja 1", shift: "Turno AM", status: "Operando" },
  { id: 2, label: "Caja 2", shift: "Turno AM", status: "Operando" },
  { id: 3, label: "Caja 3", shift: "Turno PM", status: "En pausa" }
];

const logs = [
  { id: 1, user: "Juan M.", method: "NFC", status: "Autorizado" },
  { id: 2, user: "Invitado", method: "QR", status: "Denegado" },
  { id: 3, user: "Empleado 2", method: "RFID", status: "Autorizado" }
];

export default function Access() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
      <section className="card-surface rounded-2xl p-6">
        <h2 className="font-display text-xl">Usuarios y cajas en funcionamiento</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/5 bg-white/70 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Usuarios logeados</div>
            <div className="mt-4 space-y-3 text-sm">
              {activeUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3">
                  <div>
                    <div className="font-medium text-slate-800">{user.name}</div>
                    <div className="text-xs text-slate-400">{user.role}</div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                    {user.location}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/70 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Cajas en funcionamiento</div>
            <div className="mt-4 space-y-3 text-sm">
              {activeRegisters.map((register) => (
                <div
                  key={register.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3"
                >
                  <div>
                    <div className="font-medium text-slate-800">{register.label}</div>
                    <div className="text-xs text-slate-400">{register.shift}</div>
                  </div>
                  <span
                    className={
                      register.status === "Operando"
                        ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600"
                        : "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600"
                    }
                  >
                    {register.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card-surface rounded-2xl p-6">
        <h3 className="font-display text-lg">Registro de accesos</h3>
        <div className="mt-6 grid gap-3">
          {logs.map((log) => (
            <div key={log.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 text-sm">
              <div>
                <div className="font-medium text-slate-800">{log.user}</div>
                <div className="text-xs text-slate-400">Metodo: {log.method}</div>
              </div>
              <span
                className={
                  log.status === "Autorizado"
                    ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600"
                    : "rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600"
                }
              >
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
