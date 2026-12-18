"use client";

import { useEffect, useMemo, useState } from "react";
import { useFilterStore } from "@/store/useFilterStore";
import FilterBar from "./FilterBar";
import ProductForm from "./ProductForm";

function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductsView() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);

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

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(term)
    );
  }, [products, search, category]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">Product Listing</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Browse, search and add products.
        </p>
      </header>

      <ProductForm onAdded={handleAdded} />

      <section className="space-y-4">
        <FilterBar categories={categories} />

        {loading && <p className="text-sm text-zinc-600">Loading products...</p>}

        {error && (
          <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}{" "}
            <button onClick={retry} className="font-medium underline">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="text-sm text-zinc-600">
              Showing {filtered.length} of {products.length} products
            </p>
            {filtered.length === 0 ? (
              <p className="rounded-md border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-600">
                No products match your filters.
              </p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
                  >
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">
                      {p.category}
                    </p>
                    <p className="mt-3 text-lg font-bold">
                      {formatPrice(p.price)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </div>
  );
}
