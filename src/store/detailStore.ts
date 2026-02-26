import { create } from "zustand";
import type { PackageDetail, DownloadRange } from "../services/registry.js";

export type DetailTab = "overview" | "versions" | "dependencies";

const TAB_ORDER: DetailTab[] = ["overview", "versions", "dependencies"];

interface DetailState {
  detail: PackageDetail | null;
  downloads: DownloadRange | null;
  activeTab: DetailTab;
  scrollOffset: number;
  isLoading: boolean;
  error: string | null;

  setDetail: (detail: PackageDetail) => void;
  setDownloads: (downloads: DownloadRange) => void;
  setActiveTab: (tab: DetailTab) => void;
  cycleTab: () => void;
  scrollBy: (delta: number) => void;
  setScrollOffset: (offset: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useDetailStore = create<DetailState>()((set, get) => ({
  detail: null,
  downloads: null,
  activeTab: "overview",
  scrollOffset: 0,
  isLoading: false,
  error: null,

  setDetail: (detail) => set({ detail, isLoading: false, error: null }),
  setDownloads: (downloads) => set({ downloads }),
  setActiveTab: (activeTab) => set({ activeTab, scrollOffset: 0 }),
  cycleTab: () => {
    const { activeTab } = get();
    const idx = TAB_ORDER.indexOf(activeTab);
    const next = TAB_ORDER[(idx + 1) % TAB_ORDER.length]!;
    set({ activeTab: next, scrollOffset: 0 });
  },
  scrollBy: (delta) => {
    const { scrollOffset } = get();
    set({ scrollOffset: Math.max(0, scrollOffset + delta) });
  },
  setScrollOffset: (scrollOffset) =>
    set({ scrollOffset: Math.max(0, scrollOffset) }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  reset: () =>
    set({
      detail: null,
      downloads: null,
      activeTab: "overview",
      scrollOffset: 0,
      isLoading: false,
      error: null,
    }),
}));
