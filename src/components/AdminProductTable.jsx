function AdminProductTable({ products, onToggleStock, onDelete, onEdit }) {
  if (!products.length) {
    return (
      <div className="alert alert-info text-xs">
        <span>
          No products in the catalog yet. Create one using the form on the
          right.
        </span>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-base-200 rounded-xl border border-base-300">
      <table className="table table-xs">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th className="text-right">Price</th>
            <th className="text-center">Stock</th>
            <th className="text-center">Rating</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const priceLabel = `₹${p.price.toLocaleString("en-IN")}`;
            const ratingLabel =
              p.ratingCount > 0
                ? `${p.rating.toFixed(1)} (${p.ratingCount})`
                : "—";

            return (
              <tr key={p.id}>
                <td>
                  <div className="font-medium text-xs">{p.name}</div>
                  <div className="text-[10px] text-base-content/60">
                    {p.id.slice(0, 16)}…
                  </div>
                </td>
                <td className="text-xs">{p.category}</td>
                <td className="text-right text-primary text-xs">
                  {priceLabel}
                </td>
                <td className="text-center">
                  <button
                    type="button"
                    className={`btn btn-xs ${
                      p.inStock ? "btn-success" : "btn-outline"
                    }`}
                    onClick={() => onToggleStock(p.id)}
                  >
                    {p.inStock ? "In stock" : "Out of stock"}
                  </button>
                </td>
                <td className="text-center text-xs">{ratingLabel}</td>
                <td className="text-right">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      className="btn btn-ghost btn-xs"
                      onClick={() => onEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-xs text-error"
                      onClick={() => onDelete(p.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProductTable;
