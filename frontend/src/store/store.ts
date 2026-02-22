import { create } from "zustand";
import { persist } from "zustand/middleware";

type FilterState = {
  filterStore: string;
  setFilterStore: (newText: string) => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      filterStore: "",
      setFilterStore: (newFilter) => set({ filterStore: newFilter }),
    }),
    {
      name: "filter-storage",
    }
  )
);