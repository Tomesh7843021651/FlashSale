// src/pages/Checkout.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/axios";

export default function Checkout() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [expired, setExpired] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch order details
  
    useEffect(() => {
      if (!orderId) {
        alert("Invalid order");
        navigate("/");
        return;
      }
    
      async function fetchOrder() {
        try {
          const res = await api.get(`/orders/${orderId}`);
          setOrder(res.data);
    
          const expiryTime = new Date(res.data.hold_expires_at).getTime();
          setTimeLeft(Math.floor((expiryTime - Date.now()) / 1000));
        } catch (err) {
          alert(err.response?.data?.message || "Order not found");
          navigate("/");
        } finally {
          setLoading(false);
        }
      }
    
      fetchOrder();
    }, [orderId, navigate]);

  // Countdown for hold expiry
  useEffect(() => {
    if (timeLeft <= 0) return setExpired(true);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  // Confirm order
  const handleConfirm = async () => {
    try {
      await api.post(`/orders/${orderId}/confirm`);
      alert("Order confirmed!");
      navigate("/"); // redirect to storefront after confirmation
    } catch (err) {
      alert(err.response?.data?.message || "Cannot confirm order");
      setExpired(true);
    }
  };

  if (loading) return <div className="p-6">Loading order...</div>;
  if (!order) return null;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <div className="border rounded-lg p-4 mb-4 shadow">
        <h2 className="text-lg font-semibold">{order.product.name}</h2>
        <p className="text-gray-600">{order.product.description}</p>
        <p className="mt-2 font-bold">₹{order.product.price}</p>
        <p className="mt-1">Quantity: {order.quantity}</p>
      </div>

      {/* {!expired ? (
        <p className="text-red-600 mb-2">
          Hold expires in: {Math.floor(timeLeft / 60)}m {timeLeft % 60}s
        </p>
      ) : (
        <p className="text-gray-600 mb-2">Hold expired</p>
      )}

      <button
        disabled={expired}
        onClick={handleConfirm}
        className={`w-full py-2 rounded text-white ${
          expired ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        Confirm Order
      </button> */}
{!expired ? (
  <>
    <p className="text-red-600 mb-2">
      Hold expires in: {Math.floor(timeLeft / 60)}m {timeLeft % 60}s
    </p>

    <button
      onClick={handleConfirm}
      className="w-full py-2 rounded bg-green-600 text-white hover:bg-green-700"
    >
      Confirm Order
    </button>
  </>
) : (
  <>
    <p className="text-gray-600 mb-3">⏰ Hold expired</p>

    <button
      onClick={() => navigate("/")}
      className="w-full py-2 rounded bg-black text-white hover:bg-gray-800"
    >
      Return to Store
    </button>
  </>
)}



    </div>
  );
}
