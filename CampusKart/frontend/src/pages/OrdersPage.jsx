import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../api';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_URL}/api/orders`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-slate-900">My Orders</h1>
      {orders.length === 0 ? (
        <p className="mt-4 text-slate-600">You have no orders yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-[2rem] bg-white p-6 shadow-sm">
              {/* Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">Order ID: {order._id}</p>
                  <p className="text-sm text-slate-500">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                  {order.deliveryEstimate || 'Arrives in 3 days'}
                </div>
              </div>

              {/* Totals + Status */}
              <div className="mt-4 flex flex-wrap gap-6 text-sm text-slate-600">
                <p>Total: ₹{order.total}</p>
                <p>Status: {order.status}</p>
              </div>

              {/* Cancelled message */}
              {order.isCancelled && (
                <p className="mt-4 text-red-600 font-semibold">Cancelled</p>
              )}

              {/* Items */}
              <div className="mt-4">
                <h3 className="font-semibold text-slate-900">Items:</h3>
                <div className="mt-2 space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="border-b pb-3">
                      <p className="font-semibold">{item.product?.title || item.title}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{item.product?.price || item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
