import { useEffect, useRef, useCallback } from "react";
import { useSearchStore } from "../store/searchStore.js";
import { searchPackages } from "../services/registry.js";
import type { PackageResult } from "../services/registry.js";
import { LRUCache } from "../services/cache.js";
import { DEBOUNCE_MS, CACHE_MAX_SIZE } from "../utils/constants.js";

const cache = new LRUCache<{ results: PackageResult[]; total: number }>(
  CACHE_MAX_SIZE,
);

export function useSearch() {
  const query = useSearchStore((s) => s.query);
  const setResults = useSearchStore((s) => s.setResults);
  const setLoading = useSearchStore((s) => s.setLoading);
  const setError = useSearchStore((s) => s.setError);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const performSearch = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([], 0);
        return;
      }

      const cached = cache.get(searchQuery);
      if (cached) {
        setResults(cached.results, cached.total);
        return;
      }

      setLoading(true);

      try {
        const data = await searchPackages(searchQuery);
        cache.set(searchQuery, data);
        setResults(data.results, data.total);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      }
    },
    [setResults, setLoading, setError],
  );

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      void performSearch(query);
    }, DEBOUNCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, performSearch]);
}
