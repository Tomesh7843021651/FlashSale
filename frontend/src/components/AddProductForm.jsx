import { useState } from "react";
import { api } from "../api/axios";

export default function AddProductForm() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    total_stock: "",
    sale_starts_at: "",
    sale_ends_at: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/products", form);
      alert("Product added successfully!");
      window.location.reload();
    } catch (err) {
      alert("Failed to add product");
    }
  };

  const inputBoxStyle = {
    width: "80%",
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid #d1fae5",
    outline: "none",
    fontSize: "15px",
    boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)"
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative max-w-5xl mx-auto p-8 rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.35)",
        boxShadow: "0 25px 50px rgba(0,0,0,0.18)"
      }}
    >
      {/* animated translucent bg */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-pulse"
        style={{
          background:
            "linear-gradient(135deg, rgba(22,163,74,0.09) 0%, rgba(255,255,255,0) 40%, rgba(255,193,8,0.08) 100%)",
          backgroundSize: "200% 200%",
          animation: "gradient 8s ease infinite"
        }}
      />

      <h2 className="text-center text-3xl font-bold mb-8 bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
        ✨ Add New Product
      </h2>

      {/* grid wrapper keeps everything inside the same card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
        {/* ---- reusable row ---- */}
        {[
          { label: "Product Name", name: "name", type: "text", ph: "Enter product title" },
          { label: "Product Price", name: "price", type: "number", ph: "Set selling price" },
          { label: "Available Stock", name: "total_stock", type: "number", ph: "Total items in inventory" },
          { label: "Sale Start Date", name: "sale_starts_at", type: "datetime-local", ph: "" },
          { label: "Sale End Date", name: "sale_ends_at", type: "datetime-local", ph: "" }
        ].map(({ label, name, type, ph }) => (
          <div key={name} className="flex items-center justify-between gap-4">
            <label
              className="text-sm font-semibold whitespace-nowrap"
              style={{ color: "#065f46", minWidth: "140px" }}
            >
              {label}
            </label>
            <input
              name={name}
              type={type}
              placeholder={ph}
              onChange={handleChange}
              className="input"
              style={inputBoxStyle}
            />
          </div>
        ))}
      </div>

      {/* Description full-width row */}
      <div className="flex items-start gap-4 mt-6">
        <label
          className="text-sm font-semibold pt-3"
          style={{ color: "#065f46", minWidth: "140px" }}
        >
          Product Description
        </label>
        <textarea
          name="description"
          placeholder="Brief product details"
          onChange={handleChange}
          className="input"
          style={{
            ...inputBoxStyle,
            minHeight: "120px",
            resize: "vertical"
          }}
        />
      </div>
      <br></br>

      <button
        type="submit"
        className="mt-8 w-full text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02]"
        style={{
          background: "linear-gradient(135deg, #16a34a, #22c55e)",
          boxShadow: "0 12px 30px rgba(34,197,94,0.45)"
        }}
      >
        🚀 Add Product
      </button>
    </form>
  );
}