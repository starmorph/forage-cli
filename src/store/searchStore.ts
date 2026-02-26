import { create } from "zustand";
import type { PackageResult } from "../services/registry.js";

interface SearchState {
  query: string;
  results: PackageResult[];
  total: number;
  selectedIndex: number;
  isLoading: boolean;
  error: string | null;

  setQuery: (query: string) => void;
  setResults: (results: PackageResult[], total: number) => void;
  setSelectedIndex: (index: number) => void;
  moveSelection: (delta: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useSearchStore = create<SearchState>()((set, get) => ({
  query: "",
  results: [],
  total: 0,
  selectedIndex: 0,
  isLoading: false,
  error: null,

  setQuery: (query) => set({ query, selectedIndex: 0 }),
  setResults: (results, total) =>
    set({ results, total, isLoading: false, error: null }),
  setSelectedIndex: (index) => set({ selectedIndex: index }),
  moveSelection: (delta) => {
    const { results, selectedIndex } = get();
    const newIndex = Math.max(
      0,
      Math.min(results.length - 1, selectedIndex + delta),
    );
    set({ selectedIndex: newIndex });
  },
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  reset: () =>
    set({
      query: "",
      results: [],
      total: 0,
      selectedIndex: 0,
      isLoading: false,
      error: null,
    }),
}));
