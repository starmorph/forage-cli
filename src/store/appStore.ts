import { create } from "zustand";

type View = "discovery" | "search" | "detail" | "local";

interface AppState {
  currentView: View;
  previousView: View | null;
  searchInputFocused: boolean;
  selectedPackageName: string | null;
  toastMessage: string | null;
  toastTimer: ReturnType<typeof setTimeout> | null;

  setView: (view: View) => void;
  setSearchInputFocused: (focused: boolean) => void;
  openDetail: (name: string) => void;
  closeDetail: () => void;
  openLocalView: () => void;
  closeLocalView: () => void;
  openDashboard: () => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

export const useAppStore = create<AppState>()((set, get) => ({
  currentView: "discovery",
  previousView: null,
  searchInputFocused: false,
  selectedPackageName: null,
  toastMessage: null,
  toastTimer: null,

  setView: (currentView) => set({ currentView }),
  setSearchInputFocused: (searchInputFocused) => set({ searchInputFocused }),
  openDetail: (name) =>
    set((state) => ({
      selectedPackageName: name,
      currentView: "detail",
      previousView: state.currentView,
      searchInputFocused: false,
    })),
  closeDetail: () =>
    set((state) => ({
      selectedPackageName: null,
      currentView: state.previousView ?? "discovery",
      previousView: null,
    })),
  openLocalView: () =>
    set((state) => ({
      currentView: "local",
      previousView: state.currentView,
      searchInputFocused: false,
    })),
  closeLocalView: () =>
    set((state) => ({
      currentView: state.previousView ?? "discovery",
      previousView: null,
    })),
  openDashboard: () => set({ currentView: "discovery", previousView: null }),
  showToast: (message) => {
    const { toastTimer } = get();
    if (toastTimer) clearTimeout(toastTimer);
    const timer = setTimeout(() => {
      set({ toastMessage: null, toastTimer: null });
    }, 2000);
    set({ toastMessage: message, toastTimer: timer });
  },
  clearToast: () => {
    const { toastTimer } = get();
    if (toastTimer) clearTimeout(toastTimer);
    set({ toastMessage: null, toastTimer: null });
  },
}));
