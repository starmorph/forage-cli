import { create } from "zustand";
import type { PackageResult } from "../services/registry.js";
import { CATEGORIES } from "../utils/categories.js";

export type DashboardSection = "popular" | "categories" | "local";

const SECTION_ORDER: DashboardSection[] = ["popular", "categories", "local"];

interface DiscoveryState {
  popularPackages: PackageResult[];
  popularSelectedIndex: number;
  popularLoading: boolean;
  popularError: string | null;
  categorySelectedIndex: number;
  activeSection: DashboardSection;

  setPopularPackages: (packages: PackageResult[]) => void;
  setPopularSelectedIndex: (index: number) => void;
  movePopularSelection: (delta: number) => void;
  setPopularLoading: (loading: boolean) => void;
  setPopularError: (error: string | null) => void;
  setCategorySelectedIndex: (index: number) => void;
  moveCategorySelection: (delta: number) => void;
  setActiveSection: (section: DashboardSection) => void;
  cycleSection: () => void;
  reset: () => void;
}

export const useDiscoveryStore = create<DiscoveryState>()((set, get) => ({
  popularPackages: [],
  popularSelectedIndex: 0,
  popularLoading: false,
  popularError: null,
  categorySelectedIndex: 0,
  activeSection: "popular",

  setPopularPackages: (popularPackages) => set({ popularPackages }),
  setPopularSelectedIndex: (index) => set({ popularSelectedIndex: index }),
  movePopularSelection: (delta) => {
    const { popularPackages, popularSelectedIndex } = get();
    const max = Math.max(0, popularPackages.length - 1);
    set({ popularSelectedIndex: Math.max(0, Math.min(max, popularSelectedIndex + delta)) });
  },
  setPopularLoading: (popularLoading) => set({ popularLoading }),
  setPopularError: (popularError) => set({ popularError, popularLoading: false }),
  setCategorySelectedIndex: (index) => set({ categorySelectedIndex: index }),
  moveCategorySelection: (delta) => {
    const { categorySelectedIndex } = get();
    const max = CATEGORIES.length - 1;
    set({ categorySelectedIndex: Math.max(0, Math.min(max, categorySelectedIndex + delta)) });
  },
  setActiveSection: (activeSection) => set({ activeSection }),
  cycleSection: () => {
    const { activeSection } = get();
    const idx = SECTION_ORDER.indexOf(activeSection);
    const next = SECTION_ORDER[(idx + 1) % SECTION_ORDER.length]!;
    set({ activeSection: next });
  },
  reset: () =>
    set({
      popularSelectedIndex: 0,
      categorySelectedIndex: 0,
      activeSection: "popular",
    }),
}));
