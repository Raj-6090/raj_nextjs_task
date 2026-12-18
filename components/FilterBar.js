"use client";

import { useFilterStore } from "@/store/useFilterStore";

export default function FilterBar({ categories }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const setSearch = useFilterStore((s) => s.setSearch);
  const sort = useFilterStore((s) => s.sort);
  const setCategory = useFilterStore((s) => s.setCategory);
  const setSort = useFilterStore((s) => s.setSort);
  const resetFilters = useFilterStore((s) => s.resetFilters);

  const hasFilters = search !== "" || category !== "All" || sort !== "none";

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
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        aria-label="Sort by price"
        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:w-52"
      >
        <option value="none">Sort: Newest first</option>
        <option value="asc">Price: Low to high</option>
        <option value="desc">Price: High to low</option>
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
