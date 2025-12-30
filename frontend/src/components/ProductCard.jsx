import Countdown from "./Countdown";
import { createHold } from "../api/holds";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [currentStock, setCurrentStock] = useState(product.live_stock);

  const handleBuy = async () => {
    if (currentStock <= 0) return;
    try {
      const hold = await createHold({
        productId: product.id,
        email: "test@mail.com",
        qty: 1,
      });
      alert(`Item reserved for 2 minutes! Hold expires at ${new Date(hold.hold_expires_at).toLocaleTimeString()}`);
      setCurrentStock((prev) => prev - 1);
       
    setCurrentStock(hold.live_stock);
      window.location.href = `/checkout/${hold.orderId}`;
    } catch (err) {
      alert(err.response?.data?.message || "Unable to reserve");
    }
  };

  return (
    <div className="group relative w-full rounded-3xl overflow-hidden bg-white/60 backdrop-blur-xl border border-white/30 shadow-2xl transition-all duration-500 hover:scale-[1.03] hover:shadow-emerald-300/40">
      {/* glowing animated border */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "conic-gradient(from 180deg at 50% 50%, #16a34a, #fbbf24, #16a34a)",
          animation: "spin 4s linear infinite",
          filter: "blur(20px)",
          zIndex: 0
        }}
      />

      <div className="relative z-10 p-6 flex flex-col h-full">
        {/* title */}
        <h2 className="text-2xl font-extrabold text-gray-800 mb-2 tracking-tight">
          {product.name}
        </h2>

        {/* description */}
        <p className="text-gray-600 mb-4 flex-1">{product.description}</p>

        {/* price tag */}
        <div className="mb-4">
          <span className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold text-lg">
            ₹{product.price}
          </span>
        </div>

        {/* countdown */}
        <div className="mb-4">
          <Countdown endTime={product.sale_ends_at} />
        </div>

        {/* stock bar */}
        <div className="mb-5">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Stock</span>
            <span>{currentStock} / {product.total_stock}</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${(currentStock / product.total_stock) * 100}%` }}
            />
          </div>
        </div>

        {/* CTA button */}
        <button
          onClick={handleBuy}
          disabled={currentStock <= 0}
          className={`relative z-10 w-full py-3 rounded-xl font-bold text-lg transition-all duration-300 transform ${
            currentStock > 0
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 hover:scale-105 active:scale-95 shadow-lg hover:shadow-emerald-400/50"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          {currentStock > 0 ? "Grab Yours 🚀" : "Sold Out 💨"}
        </button>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}