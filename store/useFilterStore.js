import { create } from "zustand";

// One store for the list filters: search text and selected category.
export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  resetFilters: () => set({ search: "", category: "All" }),
}));
