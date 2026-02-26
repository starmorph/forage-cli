import React from "react";
import { Box, Text } from "ink";
import { useDiscovery } from "../hooks/useDiscovery.js";
import { useDiscoveryStore } from "../store/discoveryStore.js";
import { PopularSection } from "../components/PopularSection.js";
import { CategoryGrid } from "../components/CategoryGrid.js";
import { LocalSummary } from "../components/LocalSummary.js";
import { StatusBar } from "../components/StatusBar.js";
import { Toast } from "../components/Toast.js";

export function DiscoveryView() {
  useDiscovery();
  const activeSection = useDiscoveryStore((s) => s.activeSection);

  return (
    <Box flexDirection="column">
      {/* Header */}
      <Box paddingX={1}>
        <Text bold color="green">
          forage
        </Text>
        <Text dimColor> — npm package explorer</Text>
      </Box>

      <PopularSection focused={activeSection === "popular"} />
      <CategoryGrid focused={activeSection === "categories"} />
      <LocalSummary focused={activeSection === "local"} />

      <Toast />
      <StatusBar />
    </Box>
  );
}
