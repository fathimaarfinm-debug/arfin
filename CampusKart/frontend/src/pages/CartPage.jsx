import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppContext from '../context/AppContext';

const CartPage = () => {
  const { cart, fetchCart, updateCartItem, removeCartItem, user } = useContext(AppContext);
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, [user]);

  useEffect(() => {
    setQuantities(
      cart.items?.reduce((acc, item) => {
        acc[item.product] = item.quantity;
        return acc;
      }, {})
    );
  }, [cart.items]);

  const handleQuantityChange = async (item, qty) => {
    const safeQty = Number.isNaN(Number(qty)) ? 1 : Math.max(1, Number(qty));
    setQuantities((prev) => ({ ...prev, [item.product]: safeQty }));
    try {
      await updateCartItem(item.product, safeQty);
      setMessage('');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to update quantity');
    }
  };

  if (!cart.items?.length) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-slate-600">
        <h1 className="text-3xl font-semibold text-slate-900">Your cart is empty</h1>
        <p className="mt-4">Start adding campus products to your cart to checkout faster.</p>
      </div>
    );
  }

  const itemCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {message && <div className="mb-6 rounded-3xl bg-red-100 p-4 text-sm text-red-700">{message}</div>}
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          {cart.items.map((item) => (
            <div key={item.product} className="rounded-[2rem] bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{item.title || item.product?.title}</p>
                  <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                  <p className="text-sm text-slate-700">Price: ₹{item.price}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleQuantityChange(item, Math.max(1, Number(quantities[item.product] || item.quantity) - 1))}
                      className="rounded-full border border-slate-300 px-3 py-2 text-slate-700"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantities[item.product] || item.quantity}
                      onChange={(e) => handleQuantityChange(item, Number(e.target.value))}
                      className="w-20 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 text-center text-sm"
                      min="1"
                    />
                    <button
                      onClick={() => handleQuantityChange(item, Number(quantities[item.product] || item.quantity) + 1)}
                      className="rounded-full border border-slate-300 px-3 py-2 text-slate-700"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeCartItem(item.product)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="rounded-[2rem] bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Order summary</h2>
          <div className="mt-6 space-y-4 text-slate-700">
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Total</span>
              <span className="text-xl font-semibold text-slate-900">${cart.total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="mt-8 w-full rounded-3xl bg-indigo-600 px-5 py-4 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
