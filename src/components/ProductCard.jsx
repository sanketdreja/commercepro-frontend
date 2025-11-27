import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    id,
    name,
    category,
    price,
    currency,
    rating,
    ratingCount,
    inStock,
    badge,
  } = product;

  const priceLabel =
    currency === "INR" ? `₹${price.toLocaleString("en-IN")}` : `${price} ${currency}`;

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product);
  };

  return (
    <div className="card bg-base-200 shadow-sm hover:shadow-md transition">
      <div className="card-body gap-2">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="card-title text-sm">{name}</h3>
            <p className="text-xs text-base-content/60">{category}</p>
          </div>
          <div className="text-right">
            <p className="text-primary font-semibold text-sm">{priceLabel}</p>
            <p className="text-[11px] text-base-content/60">
              ⭐ {rating.toFixed(1)} ({ratingCount})
            </p>
          </div>
        </div>

        {badge && (
          <div className="badge badge-primary badge-sm w-fit">{badge}</div>
        )}

        <div className="flex justify-between items-center mt-2">
          <span
            className={`badge badge-sm ${
              inStock ? "badge-success" : "badge-error"
            }`}
          >
            {inStock ? "In stock" : "Out of stock"}
          </span>

          <div className="card-actions justify-end gap-2">
            <Link to={`/products/${id}`} className="btn btn-ghost btn-xs">
              Details
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-xs"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
