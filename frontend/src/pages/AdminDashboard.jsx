import { useQuery } from "@tanstack/react-query";
import { fetchAdminMetrics } from "../api/admin";
import MetricCard from "../components/MetricCard";
import ProductStockTable from "../components/ProductStockTable";
import AddProductForm from "../components/AddProductForm";
import SalesChart from "../components/SalesChart";


export default function AdminDashboard() {
  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["admin-metrics"],
    queryFn: fetchAdminMetrics,
    refetchInterval: 5000,
  });

  if (isLoading) {
    return <div className="p-6">Loading metrics...</div>;
  }

  if (error) {
    return <div className="p-6">Failed to load admin data</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* ADD PRODUCT */}
      <div className="mb-8">
        <AddProductForm />
        <br></br>
      </div>

      {/* METRICS */}
      <div
  className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
  style={{
    background: "linear-gradient(135deg, #f0fdf4, #ecfeff)",
    padding: "20px",
    borderRadius: "18px",
    boxShadow: "0 20px 45px rgba(0,0,0,0.08)",
    transition: "all 0.4s ease"
  }}
>
  <div style={{ transition: "all 0.3s ease" }}>
    <MetricCard title="Total Holds Created" value={data.total_holds_created} />
  </div>

  <div style={{ transition: "all 0.3s ease" }}>
    <MetricCard title="Holds Expired" value={data.holds_expired} />
  </div>

  <div style={{ transition: "all 0.3s ease" }}>
    <MetricCard title="Confirmed Orders" value={data.confirmed_orders} />
  </div>

  <div style={{ transition: "all 0.3s ease" }}>
    <MetricCard
      title="Oversell Attempts Blocked"
      value={data.oversell_attempts_blocked}
    />
  </div>
</div>
  <br></br>





      {/* STOCK TABLE */}
      <ProductStockTable products={data.stock_remaining_per_product} />



      <SalesChart data={data} />

      
    </div>
  );
}
