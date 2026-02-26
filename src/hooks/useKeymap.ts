import { useInput, useApp } from "ink";
import { useSearchStore } from "../store/searchStore.js";
import { useAppStore } from "../store/appStore.js";
import { useDetailStore } from "../store/detailStore.js";
import { useLocalStore } from "../store/localStore.js";
import { useDiscoveryStore } from "../store/discoveryStore.js";
import { useActions } from "./useActions.js";
import { DETAIL_SCROLL_AMOUNT, CATEGORY_COLUMNS } from "../utils/constants.js";
import { CATEGORIES } from "../utils/categories.js";

export function useKeymap() {
  const { exit } = useApp();
  const currentView = useAppStore((s) => s.currentView);
  const searchInputFocused = useAppStore((s) => s.searchInputFocused);
  const setSearchInputFocused = useAppStore((s) => s.setSearchInputFocused);
  const openDetail = useAppStore((s) => s.openDetail);
  const closeDetail = useAppStore((s) => s.closeDetail);
  const openLocalView = useAppStore((s) => s.openLocalView);
  const closeLocalView = useAppStore((s) => s.closeLocalView);
  const openDashboard = useAppStore((s) => s.openDashboard);
  const moveSearchSelection = useSearchStore((s) => s.moveSelection);
  const cycleTab = useDetailStore((s) => s.cycleTab);
  const scrollBy = useDetailStore((s) => s.scrollBy);
  const moveLocalSelection = useLocalStore((s) => s.moveSelection);
  const { copyInstallCommand, openInBrowser } = useActions();

  useInput((input, key) => {
    // === DISCOVERY VIEW ===
    if (currentView === "discovery") {
      const store = useDiscoveryStore.getState();

      if (key.tab) {
        store.cycleSection();
        return;
      }
      if (input === "/" || (input === "s" && !key.shift)) {
        useAppStore.getState().setView("search");
        useAppStore.getState().setSearchInputFocused(true);
        return;
      }
      if (input === "q") {
        exit();
        return;
      }

      // Section-specific keys
      if (store.activeSection === "popular") {
        if (input === "j" || key.downArrow) {
          store.movePopularSelection(1);
          return;
        }
        if (input === "k" || key.upArrow) {
          store.movePopularSelection(-1);
          return;
        }
        if (input === "g") {
          store.setPopularSelectedIndex(0);
          return;
        }
        if (input === "G") {
          const max = store.popularPackages.length - 1;
          if (max >= 0) store.setPopularSelectedIndex(max);
          return;
        }
        if (key.return) {
          const pkg = store.popularPackages[store.popularSelectedIndex];
          if (pkg) openDetail(pkg.name);
          return;
        }
        if (input === "y") {
          const pkg = store.popularPackages[store.popularSelectedIndex];
          if (pkg) copyInstallCommand(pkg.name);
          return;
        }
        if (input === "o") {
          const pkg = store.popularPackages[store.popularSelectedIndex];
          if (pkg) void openInBrowser(pkg.npmUrl, "npm");
          return;
        }
      }

      if (store.activeSection === "categories") {
        if (input === "j" || key.downArrow) {
          store.moveCategorySelection(CATEGORY_COLUMNS);
          return;
        }
        if (input === "k" || key.upArrow) {
          store.moveCategorySelection(-CATEGORY_COLUMNS);
          return;
        }
        if (input === "h" || key.leftArrow) {
          store.moveCategorySelection(-1);
          return;
        }
        if (input === "l" || key.rightArrow) {
          store.moveCategorySelection(1);
          return;
        }
        if (key.return) {
          const cat = CATEGORIES[store.categorySelectedIndex];
          if (cat) {
            useSearchStore.getState().setQuery(cat.query);
            useAppStore.getState().setView("search");
            useAppStore.getState().setSearchInputFocused(false);
          }
          return;
        }
      }

      if (store.activeSection === "local") {
        if (key.return) {
          const { projectInfo } = useLocalStore.getState();
          if (projectInfo) openLocalView();
          return;
        }
      }

      return;
    }

    // === DETAIL VIEW ===
    if (currentView === "detail") {
      if (key.escape) {
        useDetailStore.getState().reset();
        closeDetail();
        return;
      }
      if (key.tab) {
        cycleTab();
        return;
      }
      if (input === "j" || key.downArrow) {
        scrollBy(DETAIL_SCROLL_AMOUNT);
        return;
      }
      if (input === "k" || key.upArrow) {
        scrollBy(-DETAIL_SCROLL_AMOUNT);
        return;
      }
      if (input === "g") {
        useDetailStore.getState().setScrollOffset(0);
        return;
      }
      if (input === "G") {
        useDetailStore.getState().setScrollOffset(9999);
        return;
      }
      if (input === "y") {
        const name = useAppStore.getState().selectedPackageName;
        if (name) copyInstallCommand(name);
        return;
      }
      if (input === "o") {
        const detail = useDetailStore.getState().detail;
        if (detail) void openInBrowser(detail.npmUrl, "npm");
        return;
      }
      if (input === "r") {
        const detail = useDetailStore.getState().detail;
        if (detail?.repositoryUrl)
          void openInBrowser(detail.repositoryUrl, "repository");
        return;
      }
      if (input === "d") {
        const detail = useDetailStore.getState().detail;
        if (detail?.homepage) void openInBrowser(detail.homepage, "homepage");
        return;
      }
      if (input === "q") {
        exit();
        return;
      }
      return;
    }

    // === LOCAL VIEW ===
    if (currentView === "local") {
      if (key.escape) {
        closeLocalView();
        return;
      }
      if (input === "j" || key.downArrow) {
        moveLocalSelection(1);
        return;
      }
      if (input === "k" || key.upArrow) {
        moveLocalSelection(-1);
        return;
      }
      if (input === "g") {
        useLocalStore.getState().setSelectedIndex(0);
        return;
      }
      if (input === "G") {
        const { projectInfo } = useLocalStore.getState();
        if (projectInfo && projectInfo.dependencies.length > 0) {
          useLocalStore
            .getState()
            .setSelectedIndex(projectInfo.dependencies.length - 1);
        }
        return;
      }
      if (key.return) {
        const { projectInfo, selectedIndex } = useLocalStore.getState();
        const dep = projectInfo?.dependencies[selectedIndex];
        if (dep) openDetail(dep.name);
        return;
      }
      if (input === "y") {
        const { projectInfo, selectedIndex } = useLocalStore.getState();
        const dep = projectInfo?.dependencies[selectedIndex];
        if (dep) copyInstallCommand(dep.name);
        return;
      }
      if (input === "q") {
        exit();
        return;
      }
      return;
    }

    // === SEARCH VIEW ===
    if (key.escape) {
      if (searchInputFocused) {
        setSearchInputFocused(false);
      } else {
        openDashboard();
      }
      return;
    }

    if (searchInputFocused) return;

    if (input === "q") {
      exit();
      return;
    }
    if (input === "/") {
      setSearchInputFocused(true);
      return;
    }
    if (input === "j" || key.downArrow) {
      moveSearchSelection(1);
      return;
    }
    if (input === "k" || key.upArrow) {
      moveSearchSelection(-1);
      return;
    }
    if (input === "g") {
      useSearchStore.getState().setSelectedIndex(0);
      return;
    }
    if (input === "G") {
      const { results } = useSearchStore.getState();
      if (results.length > 0) {
        useSearchStore.getState().setSelectedIndex(results.length - 1);
      }
      return;
    }
    if (key.return) {
      const { results, selectedIndex } = useSearchStore.getState();
      const selected = results[selectedIndex];
      if (selected) {
        openDetail(selected.name);
      }
      return;
    }
    if (input === "y") {
      const { results, selectedIndex } = useSearchStore.getState();
      const selected = results[selectedIndex];
      if (selected) copyInstallCommand(selected.name);
      return;
    }
    if (input === "o") {
      const { results, selectedIndex } = useSearchStore.getState();
      const selected = results[selectedIndex];
      if (selected) void openInBrowser(selected.npmUrl, "npm");
      return;
    }
    if (input === "l") {
      openLocalView();
      return;
    }
  });
}
