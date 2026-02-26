import { useEffect } from "react";
import { useDetailStore } from "../store/detailStore.js";
import { getPackageDetail, getDownloadRange } from "../services/registry.js";

export function usePackageDetail(packageName: string) {
  const setDetail = useDetailStore((s) => s.setDetail);
  const setDownloads = useDetailStore((s) => s.setDownloads);
  const setLoading = useDetailStore((s) => s.setLoading);
  const setError = useDetailStore((s) => s.setError);
  const reset = useDetailStore((s) => s.reset);

  useEffect(() => {
    reset();
    setLoading(true);

    let cancelled = false;

    void Promise.allSettled([
      getPackageDetail(packageName),
      getDownloadRange(packageName),
    ]).then(([detailResult, downloadsResult]) => {
      if (cancelled) return;

      if (detailResult.status === "rejected") {
        setError(
          detailResult.reason instanceof Error
            ? detailResult.reason.message
            : "Failed to load package",
        );
        return;
      }

      setDetail(detailResult.value);

      if (downloadsResult.status === "fulfilled") {
        setDownloads(downloadsResult.value);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [packageName, reset, setLoading, setDetail, setDownloads, setError]);
}
