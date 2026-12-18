import { create } from "zustand";

// One store for the list filters: search text, selected category and price sort.
// sort is "none", "asc" (low to high) or "desc" (high to low).
export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  sort: "none",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
  resetFilters: () => set({ search: "", category: "All", sort: "none" }),
}));
