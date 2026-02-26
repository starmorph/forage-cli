import { useEffect } from "react";
import { useLocalStore } from "../store/localStore.js";
import { NPM_REGISTRY_PACKAGE_URL } from "../utils/constants.js";

interface NpmPackumentMini {
  "dist-tags": { latest?: string };
}

async function fetchLatestVersion(name: string): Promise<string | null> {
  try {
    const url = `${NPM_REGISTRY_PACKAGE_URL}/${encodeURIComponent(name)}`;
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.npm.install-v1+json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as NpmPackumentMini;
    return data["dist-tags"]["latest"] ?? null;
  } catch {
    return null;
  }
}

function isOutdated(range: string, latest: string): boolean {
  const installed = range.replace(/^[\^~>=<\s]+/, "");
  return installed !== latest;
}

const BATCH_SIZE = 5;

export function useLocalPackages() {
  const projectInfo = useLocalStore((s) => s.projectInfo);
  const hasFetched = useLocalStore((s) => s.hasFetched);
  const setLatestVersion = useLocalStore((s) => s.setLatestVersion);
  const setLoading = useLocalStore((s) => s.setLoading);
  const setHasFetched = useLocalStore((s) => s.setHasFetched);
  const setError = useLocalStore((s) => s.setError);

  useEffect(() => {
    if (!projectInfo || hasFetched) return;

    let cancelled = false;
    setLoading(true);
    setHasFetched(true);

    const deps = projectInfo.dependencies;

    async function fetchAll() {
      for (let i = 0; i < deps.length && !cancelled; i += BATCH_SIZE) {
        const batch = deps.slice(i, i + BATCH_SIZE);

        await Promise.allSettled(
          batch.map(async (dep) => {
            const latest = await fetchLatestVersion(dep.name);
            if (latest && !cancelled) {
              setLatestVersion(dep.name, {
                name: dep.name,
                latestVersion: latest,
                isOutdated: isOutdated(dep.versionRange, latest),
              });
            }
          }),
        );

        if (i + BATCH_SIZE < deps.length && !cancelled) {
          await new Promise((r) => setTimeout(r, 100));
        }
      }
      if (!cancelled) setLoading(false);
    }

    void fetchAll().catch((err) => {
      if (!cancelled) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch versions",
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [projectInfo, hasFetched, setLatestVersion, setLoading, setHasFetched, setError]);
}
