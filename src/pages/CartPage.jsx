import { useCart } from "../context/CartContext.jsx";

function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const formattedTotal = `₹${totalPrice.toLocaleString("en-IN")}`;

  if (items.length === 0) {
    return (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <p className="text-sm text-base-content/70">
          You haven&apos;t added anything yet. Browse the store and add some
          products to your cart.
        </p>
        <div className="alert alert-info text-xs">
          <span>
            In a real app, this area would show personalized recommendations or
            recently viewed items.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold">Your cart</h2>
          <p className="text-sm text-base-content/70">
            {totalItems} item{totalItems > 1 ? "s" : ""} in your cart.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-xs"
          onClick={clearCart}
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        {/* Items list */}
        <div className="space-y-3">
          {items.map((item) => {
            const unitPrice = `₹${item.price.toLocaleString("en-IN")}`;
            const itemTotal = `₹${(item.price * item.quantity).toLocaleString(
              "en-IN"
            )}`;

            return (
              <div
                key={item.id}
                className="card bg-base-200 border border-base-300"
              >
                <div className="card-body py-3 px-4 flex flex-row justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <p className="text-[11px] text-base-content/70">
                      {unitPrice} each
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <label className="flex items-center gap-1">
                        Qty:
                        <input
                          type="number"
                          min="1"
                          className="input input-xs input-bordered w-16"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, Number(e.target.value))
                          }
                        />
                      </label>
                      <button
                        type="button"
                        className="btn btn-ghost btn-xs"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] text-base-content/60">
                      Item total
                    </p>
                    <p className="text-sm font-semibold text-primary">
                      {itemTotal}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body gap-3">
            <h3 className="text-sm font-semibold">Order summary</h3>
            <div className="flex justify-between text-xs">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Subtotal</span>
              <span>{formattedTotal}</span>
            </div>
            <p className="text-[11px] text-base-content/60">
              Taxes and shipping are not included yet. In future we can integrate
              payments and tax calculation.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm w-full"
            >
              Proceed to checkout (mock)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
