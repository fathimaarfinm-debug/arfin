import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AppContext from '../context/AppContext';
import { API_URL } from '../api';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useContext(AppContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await axios.get(`${API_URL}/api/products/${id}`);
      setProduct(data);
    };
    load();
  }, [id]);

  if (!product) return <div className="py-20 text-center text-slate-500">Loading product...</div>;

  const fallbackImage = 'https://via.placeholder.com/300x200.png?text=Product';

  const imageUrl =
    product?.image?.url?.trim() ||
    (typeof product?.image === 'string' && product.image.trim()) ||
    fallbackImage;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-lg">
          <img
            src={imageUrl}
            alt={product.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
            className="h-[420px] w-full rounded-[1.75rem] object-cover"
          />
          <div className="mt-8 space-y-4">
            <h1 className="text-4xl font-semibold text-slate-900">{product.title}</h1>
            <p className="text-slate-600">{product.description}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Price</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Condition</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">{product.condition}</p>
              </div>
            </div>
          </div>
        </div>
        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-lg">
          <div className="space-y-2">
          </div>
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Category</p>
            <p className="text-lg font-semibold text-slate-900">{product.category}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Created</p>
            <p className="text-lg font-semibold text-slate-900">{new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
          <button
            onClick={() => addToCart(product._id)}
            className="w-full rounded-3xl bg-indigo-600 px-5 py-4 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Add to cart
          </button>
        </aside>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
