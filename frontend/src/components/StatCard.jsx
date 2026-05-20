export default function StatCard({ title, value, trend, trendTone, icon, iconBg, accent }) {
  return (
    <div className={`card-surface card-rise rounded-2xl p-5 bg-gradient-to-br ${accent}`}>
      <div className="flex items-center justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} text-white shadow-md`}>
          {icon}
        </div>
        <div className={`text-xs font-semibold ${trendTone}`}>{trend}</div>
      </div>
      <div className="mt-6">
        <div className="text-xs uppercase tracking-[0.28em] text-slate-500">{title}</div>
        <div className="mt-2 text-2xl font-display font-semibold text-slate-900">{value}</div>
      </div>
    </div>
  );
}
