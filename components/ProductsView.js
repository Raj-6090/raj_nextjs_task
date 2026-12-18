"use client";

import { useEffect, useMemo, useState } from "react";
import { useFilterStore } from "@/store/useFilterStore";
import FilterBar from "./FilterBar";
import ProductForm from "./ProductForm";
import ProductCard, { ProductCardSkeleton } from "./ProductCard";

export default function ProductsView() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sort = useFilterStore((s) => s.sort);
  const [deleteError, setDeleteError] = useState("");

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

  function handleAdded(product) {
    setProducts((current) => [product, ...current]);
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setDeleteError("");
    try {
      const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      // A 404 means it is already gone on the server, so remove it here too.
      if (!res.ok && res.status !== 404) throw new Error("Delete failed");
      setProducts((current) => current.filter((p) => p.id !== product.id));
    } catch {
      setDeleteError(`Could not delete "${product.name}". Please try again.`);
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
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <ProductForm onAdded={handleAdded} />

      <section className="space-y-4" aria-labelledby="products-heading">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="products-heading" className="text-lg font-semibold text-zinc-900">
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

        {deleteError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {deleteError}
          </p>
        )}

        {loading && (
          <div role="status" aria-live="polite">
            <p className="mb-3 text-sm text-zinc-500">Loading products...</p>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((n) => (
                <ProductCardSkeleton key={n} />
              ))}
            </ul>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="font-medium text-zinc-900">No products found</p>
            <p className="mt-1 text-sm text-zinc-500">
              {products.length === 0
                ? "Add your first product using the form above."
                : "Try a different search or clear the filters."}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onDelete={handleDelete} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}