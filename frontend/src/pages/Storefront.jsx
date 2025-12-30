import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchLiveProducts } from "../api/products";
import ProductCard from "../components/ProductCard";

export default function Storefront() {
  
  const navigate = useNavigate();

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchLiveProducts,
    refetchInterval: 5000,
  });

  const handleAdminAccess = () => {
    const pwd = prompt("Enter admin password ");
    //password = admin
  
    if (pwd === "admin") {
      localStorage.setItem("admin_token", "supersecuretoken");
      navigate("/admin");
    } else {
      alert("Invalid password");
    }
  };

  if (isLoading) {
    return <div className="p-6">Loading products...</div>;
  }

  if (error) {
    return <div className="p-6">Error loading products</div>;
  }
  const login = () => {
    
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* HEADER */}
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold">⚡ FlashSale</h1>

          <div className="space-x-3">
            <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">
              Store
            </button>
            <button
              onClick={handleAdminAccess}
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Admin
            </button>
            <button
              onClick={login}
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* PRODUCTS */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
}
