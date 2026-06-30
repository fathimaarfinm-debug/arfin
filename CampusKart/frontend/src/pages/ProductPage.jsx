import { useContext, useEffect, useState } from 'react';
import AppContext from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const ProductPage = () => {
  const { products, categories, fetchProducts, addToCart, user, search, setSearch } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchProducts(selectedCategory, search);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-indigo-600">Products</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Browse listings</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-900"
            placeholder="Search products"
          />
          <button
            onClick={() => fetchProducts(selectedCategory, search)}
            className="rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Search
          </button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => {
            setSelectedCategory('');
            fetchProducts('', search);
          }}
          className={`rounded-full px-5 py-2 text-sm ${selectedCategory === '' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              fetchProducts(category, search);
            }}
            className={`rounded-full px-5 py-2 text-sm ${selectedCategory === category ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product._id}>
            <ProductCard product={product} />
            <button
              onClick={() => addToCart(product._id)}
              className="mt-4 w-full rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
