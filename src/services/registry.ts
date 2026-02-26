import {
  NPM_REGISTRY_SEARCH_URL,
  NPM_REGISTRY_PACKAGE_URL,
  NPM_DOWNLOADS_RANGE_URL,
  DEFAULT_PAGE_SIZE,
  POPULAR_PACKAGES_SIZE,
} from "../utils/constants.js";

/** Simplified package data for UI consumption */
export interface PackageResult {
  name: string;
  description: string;
  version: string;
  weeklyDownloads: number;
  license: string;
  publisher: string;
  updated: string;
  npmUrl: string;
  homepage?: string;
  repository?: string;
}

/** Raw npm registry search response shape */
interface NpmSearchResponse {
  objects: NpmSearchObject[];
  total: number;
  time: string;
}

interface NpmSearchObject {
  package: {
    name: string;
    version: string;
    description?: string;
    license?: string;
    date: string;
    publisher?: { username: string; email: string };
    links: {
      npm: string;
      homepage?: string;
      repository?: string;
      bugs?: string;
    };
    keywords?: string[];
  };
  downloads?: {
    weekly: number;
    monthly: number;
  };
  score: {
    final: number;
    detail: {
      popularity: number;
      quality: number;
      maintenance: number;
    };
  };
}

/** Full package detail for the detail view */
export interface PackageDetail {
  name: string;
  description: string;
  latestVersion: string;
  license: string;
  homepage?: string;
  repositoryUrl?: string;
  bugsUrl?: string;
  npmUrl: string;
  maintainers: Array<{ name: string; email?: string }>;
  keywords: string[];
  readme: string;
  versions: VersionInfo[];
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
}

export interface VersionInfo {
  version: string;
  publishedAt: string;
}

export interface DownloadRange {
  dailyCounts: number[];
  total: number;
}

/** Raw packument from GET https://registry.npmjs.org/{name} */
interface NpmPackument {
  name: string;
  description?: string;
  "dist-tags": Record<string, string>;
  readme?: string;
  license?: string;
  homepage?: string;
  repository?: { type: string; url: string };
  bugs?: { url: string };
  maintainers?: Array<{ name: string; email?: string }>;
  keywords?: string[];
  time: Record<string, string>;
  versions: Record<
    string,
    {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      peerDependencies?: Record<string, string>;
    }
  >;
}

interface NpmDownloadRangeResponse {
  downloads: Array<{ downloads: number; day: string }>;
}

function cleanRepoUrl(raw: string): string {
  return raw
    .replace(/^git\+/, "")
    .replace(/\.git$/, "")
    .replace(/^git:\/\//, "https://")
    .replace(/^ssh:\/\/git@github\.com/, "https://github.com");
}

export async function getPackageDetail(
  name: string,
): Promise<PackageDetail> {
  const url = `${NPM_REGISTRY_PACKAGE_URL}/${encodeURIComponent(name)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch package: ${response.status}`);
  }

  const data = (await response.json()) as NpmPackument;
  const latest = data["dist-tags"]["latest"] ?? "";
  const latestEntry = latest ? data.versions[latest] : undefined;

  // Build sorted version list (newest first, max 20)
  const versions: VersionInfo[] = Object.entries(data.time)
    .filter(([key]) => key !== "created" && key !== "modified")
    .map(([version, date]) => ({ version, publishedAt: date }))
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 20);

  return {
    name: data.name,
    description: data.description ?? "",
    latestVersion: latest,
    license: data.license ?? "Unknown",
    homepage: data.homepage ?? undefined,
    repositoryUrl: data.repository?.url
      ? cleanRepoUrl(data.repository.url)
      : undefined,
    bugsUrl: data.bugs?.url ?? undefined,
    npmUrl: `https://www.npmjs.com/package/${name}`,
    maintainers: data.maintainers ?? [],
    keywords: data.keywords ?? [],
    readme: data.readme ?? "",
    versions,
    dependencies: latestEntry?.dependencies ?? {},
    devDependencies: latestEntry?.devDependencies ?? {},
    peerDependencies: latestEntry?.peerDependencies ?? {},
  };
}

export async function getDownloadRange(
  name: string,
): Promise<DownloadRange> {
  const url = `${NPM_DOWNLOADS_RANGE_URL}/last-month/${encodeURIComponent(name)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch downloads: ${response.status}`);
  }

  const data = (await response.json()) as NpmDownloadRangeResponse;
  const dailyCounts = data.downloads.map((d) => d.downloads);
  const total = dailyCounts.reduce((sum, n) => sum + n, 0);

  return { dailyCounts, total };
}

function mapSearchResult(obj: NpmSearchObject): PackageResult {
  return {
    name: obj.package.name,
    description: obj.package.description ?? "",
    version: obj.package.version,
    weeklyDownloads: obj.downloads?.weekly ?? 0,
    license: obj.package.license ?? "Unknown",
    publisher: obj.package.publisher?.username ?? "unknown",
    updated: obj.package.date,
    npmUrl: obj.package.links.npm,
    homepage: obj.package.links.homepage ?? undefined,
    repository: obj.package.links.repository ?? undefined,
  };
}

export async function searchPackages(
  query: string,
  size: number = DEFAULT_PAGE_SIZE,
): Promise<{ results: PackageResult[]; total: number }> {
  const url = new URL(NPM_REGISTRY_SEARCH_URL);
  url.searchParams.set("text", query);
  url.searchParams.set("size", String(size));

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Registry search failed: ${response.status}`);
  }

  const data = (await response.json()) as NpmSearchResponse;

  return {
    results: data.objects.map(mapSearchResult),
    total: data.total,
  };
}

/** Well-known packages to feature on the discovery dashboard */
const POPULAR_PACKAGE_NAMES = [
  "react", "typescript", "express", "next", "vite", "eslint",
  "axios", "zod", "tailwindcss", "prisma", "vue", "svelte",
  "esbuild", "vitest", "prettier", "zustand", "drizzle-orm",
  "fastify", "hono", "trpc",
];

async function fetchPackageByName(name: string): Promise<PackageResult | null> {
  const url = new URL(NPM_REGISTRY_SEARCH_URL);
  url.searchParams.set("text", name);
  url.searchParams.set("size", "1");

  const response = await fetch(url.toString());
  if (!response.ok) return null;

  const data = (await response.json()) as NpmSearchResponse;
  const match = data.objects[0];
  if (!match || match.package.name !== name) return null;
  return mapSearchResult(match);
}

const FETCH_BATCH_SIZE = 5;

export async function fetchPopularPackages(
  size: number = POPULAR_PACKAGES_SIZE,
): Promise<PackageResult[]> {
  const all: PackageResult[] = [];

  for (let i = 0; i < POPULAR_PACKAGE_NAMES.length; i += FETCH_BATCH_SIZE) {
    const batch = POPULAR_PACKAGE_NAMES.slice(i, i + FETCH_BATCH_SIZE);
    const results = await Promise.allSettled(batch.map(fetchPackageByName));

    for (const r of results) {
      if (r.status === "fulfilled" && r.value) {
        all.push(r.value);
      }
    }

    if (i + FETCH_BATCH_SIZE < POPULAR_PACKAGE_NAMES.length) {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  return all
    .sort((a, b) => b.weeklyDownloads - a.weeklyDownloads)
    .slice(0, size);
}
