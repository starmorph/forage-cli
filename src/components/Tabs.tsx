import React from "react";
import { Box, Text } from "ink";
import type { DetailTab } from "../store/detailStore.js";

const TAB_LABELS: Array<{ id: DetailTab; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "versions", label: "Versions" },
  { id: "dependencies", label: "Dependencies" },
];

export function Tabs({ activeTab }: { activeTab: DetailTab }) {
  return (
    <Box flexDirection="row" gap={1}>
      {TAB_LABELS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <Text
            key={tab.id}
            bold={isActive}
            color={isActive ? "cyan" : "gray"}
            underline={isActive}
          >
            {tab.label}
          </Text>
        );
      })}
    </Box>
  );
}
