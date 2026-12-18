"use client";

import { useEffect, useMemo, useState } from "react";
import { useFilterStore } from "@/store/useFilterStore";
import FilterBar from "./FilterBar";
import ProductForm from "./ProductForm";
import ProductCard, { ProductListSkeleton } from "./ProductCard";
import ProductTable from "./ProductTable";
import StatsRow from "./StatsRow";
import Modal from "./Modal";
import ConfirmDialog from "./ConfirmDialog";
import ToastStack from "./ToastStack";

const TOAST_MS = 3500;

export default function ProductsView() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toasts, setToasts] = useState([]);

  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sort = useFilterStore((s) => s.sort);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Server returned an error");
        const data = await res.json();
        if (!cancelled) setProducts(data);
      } catch {
        if (!cancelled) setError("Could not load products. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function retry() {
    setError("");
    setLoading(true);
    setReloadKey((k) => k + 1);
  }

  function dismissToast(id) {
    setToasts((current) => current.filter((t) => t.id !== id));
  }

  function showToast(type, message) {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, type, message }]);
    setTimeout(() => dismissToast(id), TOAST_MS);
  }

  function closeForm() {
    setAddOpen(false);
    setEditing(null);
  }

  function handleSaved(product) {
    if (editing) {
      setProducts((current) =>
        current.map((p) => (p.id === product.id ? product : p))
      );
      showToast("success", `"${product.name}" updated successfully`);
    } else {
      setProducts((current) => [product, ...current]);
      showToast("success", `"${product.name}" added successfully`);
    }
    closeForm();
  }

  async function confirmDelete() {
    if (!toDelete) return;
    const product = toDelete;
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      // A 404 means it is already gone on the server, so remove it here too.
      if (!res.ok && res.status !== 404) throw new Error("Delete failed");
      setProducts((current) => current.filter((p) => p.id !== product.id));
      showToast("success", `"${product.name}" deleted successfully`);
    } catch {
      showToast("error", `Could not delete "${product.name}". Please try again.`);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  }

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const result = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(term)
    );
    if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
    if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-5">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
              <path d="M3 8l9 5 9-5M12 13v8" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-bold leading-tight text-zinc-900 sm:text-2xl">
              Product Listing
            </h1>
            <p className="hidden truncate text-sm text-zinc-500 sm:block">
              Browse, search, sort, add, edit and delete products.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            aria-label="Add product"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-600 p-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2 sm:rounded-lg sm:px-4 sm:py-2.5"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="hidden sm:inline">Add product</span>
          </button>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
        {!loading && !error && <StatsRow products={products} />}

        <section className="space-y-4" aria-labelledby="products-heading">
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id="products-heading"
              className="text-lg font-semibold text-zinc-900"
            >
              Products
            </h2>
            {!loading && !error && (
              <p className="text-sm text-zinc-500">
                Showing {filtered.length} of {products.length}
              </p>
            )}
          </div>

          <FilterBar categories={categories} />

          {error && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={retry}
                className="rounded-lg bg-white px-3 py-1.5 font-medium text-red-700 ring-1 ring-inset ring-red-200 transition hover:bg-red-100"
              >
                Retry
              </button>
            </div>
          )}

          {loading && (
            <div role="status" aria-live="polite">
              <p className="mb-3 text-sm text-zinc-500">Loading products...</p>
              <ProductListSkeleton />

            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <p className="font-medium text-zinc-900">No products found</p>
              <p className="mt-1 text-sm text-zinc-500">
                {products.length === 0
                  ? "Click the + button at the top to add your first product."
                  : "Try a different search or clear the filters."}
              </p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <>
              <div className="hidden md:block">
                <ProductTable
                  products={filtered}
                  onEdit={setEditing}
                  onDelete={setToDelete}
                />
              </div>
              <ul className="space-y-3 md:hidden">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onEdit={setEditing}
                    onDelete={setToDelete}
                  />
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      <Modal
        open={addOpen || editing !== null}
        onClose={closeForm}
        title={editing ? "Edit product" : "Add a product"}
        description={
          editing
            ? "Change the details and save."
            : "Fill in the details to add it to the list."
        }
      >
        <ProductForm
          key={editing ? editing.id : "new"}
          product={editing}
          onSaved={handleSaved}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete product?"
        message={
          toDelete
            ? `Are you sure you want to delete "${toDelete.name}"? This cannot be undone.`
            : ""
        }
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
