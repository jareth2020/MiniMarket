export default function ActivityFeed({ items }) {
  return (
    <div className="card-surface card-rise rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Live</div>
          <h3 className="mt-1 font-display text-lg text-slate-900">Actividad en tiempo real</h3>
        </div>
        <span className="text-xs text-slate-400">Ahora</span>
      </div>
      <ul className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span className="flex-1">{item.message}</span>
            <span className="text-xs text-slate-400">{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
