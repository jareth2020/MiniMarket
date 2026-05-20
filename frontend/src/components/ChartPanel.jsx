const defaultSeries = [18, 24, 22, 28, 26, 30, 34];

function buildPoints(series) {
  const safeSeries = series.length ? series : defaultSeries;
  const maxValue = Math.max(...safeSeries, 1);
  return safeSeries
    .map((value, index) => {
      const x = (index / (safeSeries.length - 1 || 1)) * 100;
      const y = 100 - (value / maxValue) * 100;
      return `${x},${y}`;
    })
    .join(" ");
}

export default function ChartPanel({
  title,
  subtitle,
  series = defaultSeries,
  legend,
  variant = "line",
  accentClass = "text-sky-600",
  accentBg = "bg-sky-100"
}) {
  const points = buildPoints(series);

  return (
    <div className="card-surface card-rise rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Graph</div>
          <h3 className="mt-1 font-display text-lg text-slate-900">{title}</h3>
        </div>
        <span className="text-xs text-slate-400">{subtitle}</span>
      </div>
      <div className="mt-6 h-36 rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4">
        {variant === "line" ? (
          <svg viewBox="0 0 100 100" className={`h-full w-full ${accentClass}`}>
            <polyline
              points={points}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={`0,100 ${points} 100,100`}
              fill="currentColor"
              opacity="0.12"
            />
          </svg>
        ) : (
          <div className="flex h-full items-end gap-2">
            {series.map((value, index) => (
              <div key={index} className="flex-1">
                <div
                  className={`w-full rounded-lg ${accentBg}`}
                  style={{ height: `${value}%` }}
                ></div>
              </div>
            ))}
          </div>
        )}
      </div>
      {legend ? (
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
          <span className={`h-2 w-2 rounded-full ${accentBg}`}></span>
          {legend}
        </div>
      ) : null}
    </div>
  );
}
