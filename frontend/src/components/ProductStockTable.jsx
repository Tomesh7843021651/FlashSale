export default function ProductStockTable({ products }) {
  return (
    <div className="w-full h-full flex flex-col rounded-3xl overflow-hidden shadow-2xl bg-white/60 backdrop-blur-sm border border-white/30">
      {/* header ribbon */}
      <div className="w-full bg-gradient-to-r from-emerald-400 to-teal-300 px-6 py-4">
        <h3 className="text-xl font-extrabold text-white tracking-wide">Product Stock</h3>
      </div>

      {/* scrollable body */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-white/80 backdrop-blur-sm">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">Product</th>
              <th className="p-4 text-left font-semibold text-gray-700">Total Stock</th>
              <th className="p-4 text-left font-semibold text-gray-700">Live Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p, i) => (
              <tr
                key={p.productId}
                className="border-b border-gray-200 transition-colors hover:bg-emerald-50"
                style={{ animation: `fadeIn 0.4s ease ${i * 0.05}s both` }}
              >
                <td className="p-4 text-gray-800">{p.name}</td>
                <td className="p-4 text-gray-600">{p.total_stock}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      p.live_stock <= 5
                        ? "bg-rose-100 text-rose-600"
                        : "bg-emerald-100 text-emerald-600"
                    }`}
                  >
                    {p.live_stock}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}