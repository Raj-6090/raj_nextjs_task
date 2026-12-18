"use client";

import { useFilterStore } from "@/store/useFilterStore";
import { inputClass } from "@/lib/styles";

export default function FilterBar({ categories }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sort = useFilterStore((s) => s.sort);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);
  const setSort = useFilterStore((s) => s.setSort);
  const resetFilters = useFilterStore((s) => s.resetFilters);

  const hasFilters = search !== "" || category !== "All" || sort !== "none";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm md:flex-row md:items-center">
      <div className="relative md:flex-1">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name"
          aria-label="Search products by name"
          className={`${inputClass} pl-9`}
        />
      </div>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Filter by category"
        className={`${inputClass} md:w-48`}
      >
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        aria-label="Sort by price"
        className={`${inputClass} md:w-52`}
      >
        <option value="none">Newest first</option>
        <option value="asc">Price: Low to high</option>
        <option value="desc">Price: High to low</option>
      </select>

      {hasFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        >
          Clear
        </button>
      )}
    </div>
  );
}
