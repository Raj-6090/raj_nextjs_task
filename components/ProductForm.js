"use client";

import { useState } from "react";
import { inputClass } from "@/lib/styles";

const emptyForm = { name: "", category: "", price: "" };

export default function ProductForm({ onAdded }) {
  const [form, setForm] = useState(emptyForm);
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
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save the product");
        return;
      }
      onAdded(data);
      setForm(emptyForm);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const labelClass = "mb-1.5 block text-sm font-medium text-zinc-700";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-zinc-900">Add a product</h2>
      <p className="mb-4 mt-0.5 text-sm text-zinc-500">
        Fill in the details and it shows up in the list straight away.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_auto] lg:items-end">
        <label className="block">
          <span className={labelClass}>Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            maxLength={100}
            placeholder="e.g. USB Cable"
            className={inputClass}
          />
        </label>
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
          <span className={labelClass}>Price (₹)</span>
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
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 lg:col-span-1 lg:w-auto"
        >
          {saving ? "Saving..." : "Add product"}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}
    </form>
  );
}
