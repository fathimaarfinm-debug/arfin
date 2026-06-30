import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from '../api';

export default function CheckoutPage() {
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          alert("❌ Please log in first.");
          return;
        }
        const res = await axios.get(`${API_URL}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(res.data);
      } catch (err) {
        console.error("Cart fetch error:", err);
        alert("❌ Failed to load cart. Check backend port or token.");
      }
    };
    fetchCart();
  }, []);

  // Handle order placement
  const handleOrder = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("❌ Please log in first.");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        `${API_URL}/api/orders`,
        {
          paymentMethod: "Cash on Delivery",
          address,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Order placed successfully! It will be delivered within 3 days.");
      setCart({ items: [], total: 0 });
      setAddress("");
    } catch (err) {
      console.error("Order placement error:", err);
      const message = err.response?.data?.message || "Failed to place order";
      alert("❌ " + message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <p className="mb-6 text-slate-600">Review your cart and place your order.</p>

      {!cart ? (
        <p>Loading cart...</p>
      ) : cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.items.map((item, idx) => (
            <div key={idx} className="border rounded p-4 bg-white shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex-1 space-y-2">
                  <p className="text-xl font-semibold text-slate-900">{item.product?.title || item.title}</p>
                  <p className="text-sm text-slate-600">Quantity: {item.quantity}</p>
                  <p className="text-sm text-slate-700">Price: ₹{item.product?.price || item.price}</p>
                </div>
              </div>
            </div>
          ))}

          <p className="font-bold text-lg">Total: ₹{cart.total}</p>

          <input
            type="text"
            placeholder="Enter delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="border rounded p-2 w-full"
          />

          <button
            onClick={handleOrder}
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}
    </div>
  );
}
