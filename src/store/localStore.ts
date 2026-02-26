import { create } from "zustand";
import type { LocalProjectInfo } from "../services/local.js";

export interface LatestVersionInfo {
  name: string;
  latestVersion: string;
  isOutdated: boolean;
}

interface LocalState {
  projectInfo: LocalProjectInfo | null;
  latestVersions: Map<string, LatestVersionInfo>;
  selectedIndex: number;
  isLoading: boolean;
  error: string | null;
  hasFetched: boolean;

  setProjectInfo: (info: LocalProjectInfo) => void;
  setLatestVersion: (name: string, info: LatestVersionInfo) => void;
  setSelectedIndex: (index: number) => void;
  moveSelection: (delta: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setHasFetched: (fetched: boolean) => void;
  reset: () => void;
}

export const useLocalStore = create<LocalState>()((set, get) => ({
  projectInfo: null,
  latestVersions: new Map(),
  selectedIndex: 0,
  isLoading: false,
  error: null,
  hasFetched: false,

  setProjectInfo: (projectInfo) => set({ projectInfo }),
  setLatestVersion: (name, info) => {
    const next = new Map(get().latestVersions);
    next.set(name, info);
    set({ latestVersions: next });
  },
  setSelectedIndex: (index) => set({ selectedIndex: index }),
  moveSelection: (delta) => {
    const { projectInfo, selectedIndex } = get();
    const max = (projectInfo?.dependencies.length ?? 1) - 1;
    set({ selectedIndex: Math.max(0, Math.min(max, selectedIndex + delta)) });
  },
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  setHasFetched: (hasFetched) => set({ hasFetched }),
  reset: () => set({ selectedIndex: 0, isLoading: false, error: null }),
}));
