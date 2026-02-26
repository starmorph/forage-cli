import React from "react";
import { Box, Text } from "ink";
import { useAppStore } from "../store/appStore.js";
import { useSearchStore } from "../store/searchStore.js";

export function StatusBar() {
  const currentView = useAppStore((s) => s.currentView);
  const searchInputFocused = useAppStore((s) => s.searchInputFocused);
  const results = useSearchStore((s) => s.results);

  let hints: Array<{ key: string; action: string }>;

  if (currentView === "discovery") {
    hints = [
      { key: "tab", action: "section" },
      { key: "j/k", action: "navigate" },
      { key: "enter", action: "select" },
      { key: "/", action: "search" },
      { key: "q", action: "quit" },
    ];
  } else if (currentView === "detail") {
    hints = [
      { key: "esc", action: "back" },
      { key: "tab", action: "tab" },
      { key: "j/k", action: "scroll" },
      { key: "y", action: "copy" },
      { key: "o/r/d", action: "open" },
      { key: "q", action: "quit" },
    ];
  } else if (currentView === "local") {
    hints = [
      { key: "esc", action: "back" },
      { key: "j/k", action: "navigate" },
      { key: "enter", action: "details" },
      { key: "y", action: "copy install" },
      { key: "g/G", action: "top/bottom" },
      { key: "q", action: "quit" },
    ];
  } else if (searchInputFocused) {
    hints = [{ key: "esc", action: "navigate" }];
  } else {
    hints = [
      { key: "esc", action: "dashboard" },
      { key: "/", action: "search" },
      ...(results.length > 0
        ? [
            { key: "j/k", action: "navigate" },
            { key: "enter", action: "details" },
            { key: "y", action: "copy install" },
            { key: "o", action: "npm" },
            { key: "l", action: "local deps" },
            { key: "g/G", action: "top/bottom" },
          ]
        : [{ key: "l", action: "local deps" }]),
      { key: "q", action: "quit" },
    ];
  }

  return (
    <Box
      borderStyle="single"
      borderTop
      borderBottom={false}
      borderLeft={false}
      borderRight={false}
      paddingX={1}
    >
      <Box flexDirection="row" gap={2} overflow="hidden">
        {hints.map((hint) => (
          <Box key={hint.key} gap={0} flexShrink={0}>
            <Text bold color="cyan">
              {hint.key}
            </Text>
            <Text dimColor> {hint.action}</Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
