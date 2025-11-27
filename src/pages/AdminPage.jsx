import { useState } from "react";
import { PRODUCTS } from "../data/products.js";
import AdminProductTable from "../components/AdminProductTable.jsx";
import AdminProductForm from "../components/AdminProductForm.jsx";

function AdminPage() {
  const [products, setProducts] = useState(PRODUCTS);
  const [mode, setMode] = useState("create"); // "create" | "edit"
  const [editingProduct, setEditingProduct] = useState(null);

  const handleToggleStock = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, inStock: !p.inStock } : p
      )
    );
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEditRequest = (product) => {
    setMode("edit");
    setEditingProduct(product);
  };

  const handleCreateRequest = () => {
    setMode("create");
    setEditingProduct(null);
  };

  const handleSave = (payload) => {
    if (mode === "create") {
      const slugBase = payload.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const newId = `${slugBase || "product"}-${Date.now()}`;

      const newProduct = {
        ...payload,
        id: newId,
        rating: 0,
        ratingCount: 0,
        descriptionShort:
          "Short description to be refined later by content team.",
      };

      setProducts((prev) => [newProduct, ...prev]);
    } else if (mode === "edit" && editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id ? { ...p, ...payload } : p
        )
      );
    }

    setMode("create");
    setEditingProduct(null);
  };

  const handleCancelEdit = () => {
    setMode("create");
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold">Admin dashboard</h2>
          <p className="text-sm text-base-content/70">
            Internal view for managing catalog. This simulates what a real
            admin tool would do with a backend.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-xs"
          onClick={handleCreateRequest}
        >
          New product
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <AdminProductTable
          products={products}
          onToggleStock={handleToggleStock}
          onDelete={handleDelete}
          onEdit={handleEditRequest}
        />
        <AdminProductForm
          key={mode === "edit" ? editingProduct?.id || "edit" : "create"}
          mode={mode}
          initialProduct={editingProduct}
          onSave={handleSave}
          onCancel={handleCancelEdit}
        />
      </div>
    </div>
  );
}

export default AdminPage;
