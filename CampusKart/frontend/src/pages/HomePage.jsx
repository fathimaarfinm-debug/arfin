import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppContext from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { categories, fetchProducts, products, setSearch, search } = useContext(AppContext);
  const [featured, setFeatured] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchProducts();
      setFeatured(data.slice(0, 4));
    };
    load();
  }, []);

  const handleSearch = async () => {
    const data = await fetchProducts('', search);
    setSearchResults(data);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Hero + Search */}
      <section className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-[2rem] bg-indigo-600 px-8 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
            Campus marketplace for students
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
            Shop campus essentials with ease
          </h1>
          <p className="mt-6 max-w-xl text-base text-indigo-100">
            Discover textbooks, electronics, fashion, and campus gear from a curated student marketplace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-slate-100"
            >
              Explore products
            </Link>
            <Link
              to="/products"
              className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Browse products
            </Link>
          </div>
        </div>

        {/* Search box */}
        <div className="rounded-[2rem] bg-white p-8 shadow-xl">
          <h2 className="text-xl font-semibold text-slate-900">Search marketplace</h2>
          <div className="mt-6 flex gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search books, electronics, accessories..."
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 shadow-sm focus:border-indigo-500"
            />
            <button
              onClick={handleSearch}
              className="rounded-3xl bg-indigo-600 px-6 py-4 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Search
            </button>
          </div>

          {/* ✅ Search results appear immediately below */}
          {searchResults.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-slate-900">Search Results</h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="mt-8 grid gap-3">
            <h3 className="text-sm uppercase tracking-[0.2em] text-slate-500">Categories</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => fetchProducts(category, '')}
                  className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-left text-sm text-slate-900 transition hover:border-indigo-500"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Newest listings first */}
      <section className="mt-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-600">Latest</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Newest listings</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* ✅ Trending products after newest */}
      <section className="mt-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-600">Featured</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Trending products</h2>
          </div>
          <button
            onClick={() => fetchProducts()}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Refresh
          </button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
