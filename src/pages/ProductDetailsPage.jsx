import { Link, useParams } from "react-router-dom";
import { getProductById } from "../data/products.js";

function ProductDetailsPage() {
  const { productId } = useParams();
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-error">Product not found</h2>
        <Link to="/store" className="btn btn-outline btn-sm">
          Back to store
        </Link>
      </div>
    );
  }

  const {
    name,
    category,
    price,
    currency,
    rating,
    ratingCount,
    inStock,
    descriptionShort,
  } = product;

  const priceLabel =
    currency === "INR"
      ? `₹${price.toLocaleString("en-IN")}`
      : `${price} ${currency}`;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card bg-base-200">
        <div className="card-body">
          <h2 className="card-title text-lg">{name}</h2>
          <p className="text-sm text-base-content/70 mb-2">{category}</p>
          <div className="badge badge-outline mb-2">
            ⭐ {rating.toFixed(1)} ({ratingCount} reviews)
          </div>
          <p className="text-sm">{descriptionShort}</p>
        </div>
      </div>

      <div className="card bg-base-200">
        <div className="card-body gap-3">
          <h3 className="text-lg font-semibold text-primary">{priceLabel}</h3>
          <span
            className={`badge ${inStock ? "badge-success" : "badge-error"}`}
          >
            {inStock ? "In stock" : "Out of stock"}
          </span>

          <div className="card-actions mt-2">
            <button
              className="btn btn-primary btn-sm"
              type="button"
              disabled={!inStock}
            >
              Add to cart
            </button>
            <button className="btn btn-outline btn-sm" type="button">
              Add to wishlist
            </button>
          </div>

          <Link to="/store" className="link text-xs mt-4">
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
