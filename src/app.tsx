import React, { useEffect } from "react";
import { Box } from "ink";
import { DiscoveryView } from "./views/DiscoveryView.js";
import { SearchView } from "./views/SearchView.js";
import { DetailView } from "./views/DetailView.js";
import { LocalView } from "./views/LocalView.js";
import { useKeymap } from "./hooks/useKeymap.js";
import { useAppStore } from "./store/appStore.js";
import { useSearchStore } from "./store/searchStore.js";
import { useLocalStore } from "./store/localStore.js";
import { readLocalProject } from "./services/local.js";

interface AppProps {
  initialQuery?: string;
}

export function App({ initialQuery }: AppProps) {
  useKeymap();
  const currentView = useAppStore((s) => s.currentView);

  useEffect(() => {
    void readLocalProject().then((info) => {
      if (info) {
        useLocalStore.getState().setProjectInfo(info);
      }
    });

    if (initialQuery) {
      useSearchStore.getState().setQuery(initialQuery);
      useAppStore.getState().setView("search");
      useAppStore.getState().setSearchInputFocused(false);
    }
  }, []);

  return (
    <Box flexDirection="column" width="100%">
      {currentView === "discovery" && <DiscoveryView />}
      {currentView === "search" && <SearchView />}
      {currentView === "detail" && <DetailView />}
      {currentView === "local" && <LocalView />}
    </Box>
  );
}
