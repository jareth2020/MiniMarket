import StatCard from "../components/StatCard.jsx";
import ChartPanel from "../components/ChartPanel.jsx";
import ActivityFeed from "../components/ActivityFeed.jsx";
import useSocket from "../hooks/useSocket.js";

const baseActivity = [
  { id: 1, message: "Venta #1023 completada", time: "Hace 2 min" },
  { id: 2, message: "Stock bajo: Agua 500ml", time: "Hace 6 min" },
  { id: 3, message: "Acceso autorizado NFC", time: "Hace 10 min" }
];

export default function Dashboard() {
  const liveMessages = useSocket("ws://localhost:8080/ws");
  const activity = liveMessages.length
    ? liveMessages.map((item, index) => ({
        id: index,
        message: item.message || "Evento en tiempo real",
        time: item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : "Ahora"
      }))
    : baseActivity;

  const stats = [
    {
      title: "Total Revenue",
      value: "$3,249",
      trend: "+12%",
      trendTone: "text-emerald-600",
      iconBg: "bg-emerald-500",
      accent: "from-emerald-50 via-white to-emerald-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M7 12h6" />
        </svg>
      )
    },
    {
      title: "Total Users",
      value: "249",
      trend: "+8%",
      trendTone: "text-fuchsia-600",
      iconBg: "bg-fuchsia-500",
      accent: "from-fuchsia-50 via-white to-fuchsia-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M16 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M2 20c0-3 3-5 6-5" />
          <path d="M14 15c4 0 8 2 8 5" />
        </svg>
      )
    },
    {
      title: "New Users",
      value: "2",
      trend: "+1",
      trendTone: "text-amber-600",
      iconBg: "bg-amber-500",
      accent: "from-amber-50 via-white to-amber-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 4v8" />
          <path d="M8 8h8" />
          <circle cx="12" cy="17" r="4" />
        </svg>
      )
    },
    {
      title: "Server Uptime",
      value: "152 days",
      trend: "+4 days",
      trendTone: "text-sky-600",
      iconBg: "bg-sky-500",
      accent: "from-sky-50 via-white to-sky-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="16" height="6" rx="2" />
          <rect x="4" y="14" width="16" height="6" rx="2" />
          <path d="M8 7h2" />
          <path d="M8 17h2" />
        </svg>
      )
    },
    {
      title: "To Do List",
      value: "7 tasks",
      trend: "-2",
      trendTone: "text-indigo-600",
      iconBg: "bg-indigo-500",
      accent: "from-indigo-50 via-white to-indigo-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 7h14" />
          <path d="M5 12h10" />
          <path d="M5 17h6" />
          <path d="M17 16l2 2 4-4" />
        </svg>
      )
    },
    {
      title: "Issues",
      value: "3",
      trend: "+1",
      trendTone: "text-rose-600",
      iconBg: "bg-rose-500",
      accent: "from-rose-50 via-white to-rose-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      )
    }
  ];

  const charts = [
    {
      title: "Page Impressions",
      subtitle: "Jan - Apr",
      legend: "Ad clicks",
      series: [12, 18, 14, 24, 20, 28, 32],
      accentClass: "text-rose-500",
      accentBg: "bg-rose-200"
    },
    {
      title: "Views",
      subtitle: "Feb - Jul",
      legend: "Weekly views",
      series: [28, 20, 26, 34, 30, 18, 22],
      accentClass: "text-teal-500",
      accentBg: "bg-teal-200"
    },
    {
      title: "Likes",
      subtitle: "Jan - Jul",
      legend: "Likes",
      series: [30, 42, 36, 50, 46, 38, 32],
      accentClass: "text-amber-500",
      accentBg: "bg-amber-200",
      variant: "bar"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat, index) => (
          <div key={stat.title} style={{ animationDelay: `${index * 70}ms` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        {charts.map((chart, index) => (
          <div key={chart.title} style={{ animationDelay: `${index * 80}ms` }}>
            <ChartPanel {...chart} />
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <ChartPanel
          title="Ad Spend"
          subtitle="Weekly"
          legend="Revenue"
          series={[14, 20, 16, 22, 19, 26, 30]}
          accentClass="text-indigo-500"
          accentBg="bg-indigo-200"
        />
        <ActivityFeed items={activity} />
      </div>
    </div>
  );
}
