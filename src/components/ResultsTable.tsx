import React from "react";
import { Box, Text, useStdout } from "ink";
import { useSearchStore } from "../store/searchStore.js";
import { useLocalStore } from "../store/localStore.js";
import { formatDownloads, truncate, formatRelativeDate } from "../utils/format.js";

const WINDOW_SIZE = 15;

export function ResultsTable() {
  const results = useSearchStore((s) => s.results);
  const selectedIndex = useSearchStore((s) => s.selectedIndex);
  const error = useSearchStore((s) => s.error);
  const query = useSearchStore((s) => s.query);
  const installedMap = useLocalStore((s) => s.projectInfo?.installedMap);
  const { stdout } = useStdout();
  const termWidth = stdout?.columns ?? 80;
  const descWidth = Math.max(20, termWidth - 55);

  if (error) {
    return (
      <Box paddingX={1}>
        <Text color="red">Error: {error}</Text>
      </Box>
    );
  }

  if (!query) {
    return (
      <Box paddingX={1}>
        <Text dimColor>Type to search npm packages</Text>
      </Box>
    );
  }

  if (results.length === 0) {
    return (
      <Box paddingX={1}>
        <Text dimColor>No packages found for &quot;{query}&quot;</Text>
      </Box>
    );
  }

  // Windowed scrolling centered around selected index
  const halfWindow = Math.floor(WINDOW_SIZE / 2);
  let start = Math.max(0, selectedIndex - halfWindow);
  const end = Math.min(results.length, start + WINDOW_SIZE);
  if (end - start < WINDOW_SIZE) {
    start = Math.max(0, end - WINDOW_SIZE);
  }
  const visible = results.slice(start, end);

  return (
    <Box flexDirection="column" paddingX={1}>
      {visible.map((pkg, i) => {
        const actualIndex = start + i;
        const isSelected = actualIndex === selectedIndex;

        return (
          <Box key={pkg.name} flexDirection="row" gap={1}>
            <Text color={isSelected ? "cyan" : undefined}>
              {isSelected ? ">" : " "}
            </Text>
            <Box flexDirection="column" flexGrow={1}>
              <Box flexDirection="row" gap={1}>
                <Text bold color={isSelected ? "cyan" : "white"}>
                  {pkg.name}
                </Text>
                <Text dimColor>v{pkg.version}</Text>
                {installedMap?.has(pkg.name) && (
                  <Text color="green" bold>
                    installed
                  </Text>
                )}
                <Text color="yellow">
                  {formatDownloads(pkg.weeklyDownloads)}/wk
                </Text>
                <Text dimColor>{formatRelativeDate(pkg.updated)}</Text>
              </Box>
              <Text dimColor wrap="truncate">
                {"  "}
                {truncate(pkg.description, descWidth)}
              </Text>
            </Box>
          </Box>
        );
      })}
      {results.length > WINDOW_SIZE && (
        <Box paddingTop={1}>
          <Text dimColor>
            {start + 1}-{end} of {results.length}
          </Text>
        </Box>
      )}
    </Box>
  );
}
