"use client";

import { useState } from "react";
import { inputClass } from "@/lib/styles";

const emptyForm = { name: "", category: "", price: "" };

// Pass `product` to edit an existing one. Without it the form adds a new product.
export default function ProductForm({ product, onSaved, onCancel }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState(
    product
      ? { name: product.name, category: product.category, price: String(product.price) }
      : emptyForm
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch(isEdit ? `/api/products/${product.id}` : "/api/products", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save the product");
        return;
      }
      onSaved(data);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const labelClass = "mb-1.5 block text-sm font-medium text-zinc-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className={labelClass}>Name</span>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          placeholder="e.g. USB Cable"
          data-autofocus
          className={inputClass}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Category</span>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            maxLength={50}
            placeholder="e.g. Accessories"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Price (?)</span>
          <input
            name="price"
            type="number"
            step="0.01"
            inputMode="decimal"
            value={form.price}
            onChange={handleChange}
            placeholder="0.00"
            className={inputClass}
          />
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : isEdit ? "Save changes" : "Add product"}
        </button>
      </div>
    </form>
  );
}