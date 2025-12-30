import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminChart({ chart }) {
  const data = [
    { name: "Confirmed", value: chart.confirmed },
    { name: "Expired", value: chart.expired },
  ];

  return (
    <div
      className="relative w-full h-80 rounded-2xl p-4 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.05) inset, 0 12px 30px rgba(0,0,0,0.35)"
      }}
    >
      {/* animated background gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, rgba(22,163,74,0.15) 0%, rgba(255,193,8,0.15) 25%, rgba(22,163,74,0.15) 50%, rgba(255,193,8,0.15) 75%, rgba(22,163,74,0.15) 100%)",
          animation: "spin 12s linear infinite",
          filter: "blur(40px)"
        }}
      />
  
      <h2 className="text-center text-xl font-bold mb-3 bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
        Orders Summary
      </h2>
  
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 16, right: 16, bottom: 16, left: 16 }}>
          <defs>
            {/* crazy 3-D gradient for bars */}
            <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity={1} />
              <stop offset="100%" stopColor="#16a34a" stopOpacity={0.7} />
            </linearGradient>
            {/* soft glow filter */}
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
  
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#e5e7eb", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#e5e7eb", fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(30,41,59,0.8)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "12px",
              color: "#f3f4f6"
            }}
          />
          <Bar
            dataKey="value"
            fill="url(#barGlow)"
            radius={[10, 10, 0, 0]}
            filter="url(#glow)"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
