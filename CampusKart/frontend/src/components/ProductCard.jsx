import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const fallbackImage = "https://via.placeholder.com/300x200.png?text=CampusKart";

  const imageSrc = product?.image?.url || fallbackImage;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img
        src={imageSrc}
        alt={product?.title || "Product"}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = fallbackImage;
        }}
        className="h-52 w-full rounded-2xl object-cover"
      />
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">
            {product?.title || "Untitled Product"}
          </h3>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
            {product?.category || "Uncategorized"}
          </span>
        </div>
        <p className="text-sm text-slate-600 line-clamp-2">
          {product?.description || "No description available"}
        </p>
        <div className="flex items-center justify-between text-sm text-slate-800">
          <span className="font-semibold">
            ₹
            {typeof product?.price === "number"
              ? product.price.toFixed(2)
              : "0.00"}
          </span>
          <Link
            to={`/products/${product?._id}`}
            className="text-indigo-600 hover:underline"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
