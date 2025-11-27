import { useMemo, useState } from "react";
import { PRODUCTS } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

function StorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.category))),
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Storefront</h2>
          <p className="text-sm text-base-content/70">
            Browse products, filter by category, and search quickly.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-end">
          <label className="form-control w-40">
            <div className="label py-1">
              <span className="label-text text-xs">Search</span>
            </div>
            <input
              type="text"
              placeholder="Search products..."
              className="input input-sm input-bordered"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <label className="form-control w-40">
            <div className="label py-1">
              <span className="label-text text-xs">Category</span>
            </div>
            <select
              className="select select-sm select-bordered"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-sm text-base-content/60">
            No products match your filters.
          </div>
        )}
      </div>
    </div>
  );
}

export default StorePage;
