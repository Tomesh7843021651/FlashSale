export default function MetricCard({ title, value }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white/60 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-emerald-200/50 transition-all duration-500 hover:-translate-y-1">
      {/* soft animated gradient aura */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "conic-gradient(from 90deg at 50% 50%, #d1fae5, #fbbf24, #d1fae5)",
          animation: "spin 6s linear infinite",
          filter: "blur(24px)",
          zIndex: 0
        }}
      />

      <div className="relative z-10 p-5">
        <p className="text-sm font-semibold text-gray-500">{title}</p>
        <p className="text-3xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent mt-2">
          {value}
        </p>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}