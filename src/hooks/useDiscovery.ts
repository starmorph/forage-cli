import { useEffect } from "react";
import { useDiscoveryStore } from "../store/discoveryStore.js";
import { fetchPopularPackages } from "../services/registry.js";

export function useDiscovery() {
  const hasPackages = useDiscoveryStore((s) => s.popularPackages.length > 0);
  const setPopularPackages = useDiscoveryStore((s) => s.setPopularPackages);
  const setPopularLoading = useDiscoveryStore((s) => s.setPopularLoading);
  const setPopularError = useDiscoveryStore((s) => s.setPopularError);

  useEffect(() => {
    if (hasPackages) return;

    let cancelled = false;
    setPopularLoading(true);

    void fetchPopularPackages()
      .then((packages) => {
        if (!cancelled) {
          setPopularPackages(packages);
          setPopularLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setPopularError(
            err instanceof Error ? err.message : "Failed to fetch popular packages",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hasPackages, setPopularPackages, setPopularLoading, setPopularError]);
}
