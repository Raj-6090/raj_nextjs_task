"use client";

import { useFilterStore } from "@/store/useFilterStore";

export default function FilterBar({ categories }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);
  const resetFilters = useFilterStore((s) => s.resetFilters);

  const hasFilters = search !== "" || category !== "All";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name"
        aria-label="Search products by name"
        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Filter by category"
        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:w-56"
      >
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {hasFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-100"
        >
          Clear
        </button>
      )}
    </div>
  );
}
