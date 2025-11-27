import { useEffect, useState } from "react";

const DEFAULT_FORM = {
  name: "",
  category: "",
  price: 0,
  currency: "INR",
  inStock: true,
  badge: "",
};

function AdminProductForm({ mode, initialProduct, onSave, onCancel }) {
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    if (mode === "edit" && initialProduct) {
      setForm({
        name: initialProduct.name,
        category: initialProduct.category,
        price: initialProduct.price,
        currency: initialProduct.currency || "INR",
        inStock: initialProduct.inStock,
        badge: initialProduct.badge || "",
      });
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [mode, initialProduct]);

  const handleChange = (field) => (e) => {
    const value = field === "price" ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleStock = () => {
    setForm((prev) => ({ ...prev, inStock: !prev.inStock }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim()) return;
    if (form.price <= 0) return;

    onSave({
      name: form.name.trim(),
      category: form.category.trim(),
      price: Math.round(form.price),
      currency: form.currency,
      inStock: form.inStock,
      badge: form.badge.trim() || "",
    });
  };

  const title = mode === "edit" ? "Edit product" : "Create new product";
  const ctaLabel = mode === "edit" ? "Save changes" : "Create product";

  return (
    <div className="card bg-base-200 border border-base-300">
      <div className="card-body gap-3 text-xs">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-[11px] text-base-content/60">
          Focused on core fields: name, category, price, currency, stock, and
          optional badge. In a real app, descriptions, images, and SEO fields
          would be added here.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs">Name</span>
            </label>
            <input
              type="text"
              className="input input-bordered input-sm w-full"
              value={form.name}
              onChange={handleChange("name")}
              placeholder="Aurora Running Shoes"
            />
          </div>

          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs">Category</span>
            </label>
            <input
              type="text"
              className="input input-bordered input-sm w-full"
              value={form.category}
              onChange={handleChange("category")}
              placeholder="Footwear"
            />
          </div>

          <div className="flex gap-2">
            <div className="form-control flex-1">
              <label className="label py-1">
                <span className="label-text text-xs">Price</span>
              </label>
              <input
                type="number"
                min="0"
                className="input input-bordered input-sm w-full"
                value={form.price}
                onChange={handleChange("price")}
              />
            </div>
            <div className="form-control w-24">
              <label className="label py-1">
                <span className="label-text text-xs">Currency</span>
              </label>
              <select
                className="select select-bordered select-sm w-full"
                value={form.currency}
                onChange={handleChange("currency")}
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div className="form-control">
            <label className="label py-1">
              <span className="label-text text-xs">Badge (optional)</span>
            </label>
            <input
              type="text"
              className="input input-bordered input-sm w-full"
              value={form.badge}
              onChange={handleChange("badge")}
              placeholder="Bestseller / New / Limited"
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              className={`btn btn-xs ${
                form.inStock ? "btn-success" : "btn-outline"
              }`}
              onClick={handleToggleStock}
            >
              {form.inStock ? "In stock" : "Out of stock"}
            </button>

            <div className="flex gap-2">
              {mode === "edit" && (
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={onCancel}
                >
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-xs">
                {ctaLabel}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminProductForm;
