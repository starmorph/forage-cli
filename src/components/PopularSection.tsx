import React from "react";
import { Box, Text, useStdout } from "ink";
import { useDiscoveryStore } from "../store/discoveryStore.js";
import { useLocalStore } from "../store/localStore.js";
import { formatDownloads, truncate } from "../utils/format.js";
import { LoadingSpinner } from "./Spinner.js";
import { DASHBOARD_POPULAR_WINDOW } from "../utils/constants.js";

interface Props {
  focused: boolean;
}

export function PopularSection({ focused }: Props) {
  const packages = useDiscoveryStore((s) => s.popularPackages);
  const selectedIndex = useDiscoveryStore((s) => s.popularSelectedIndex);
  const isLoading = useDiscoveryStore((s) => s.popularLoading);
  const error = useDiscoveryStore((s) => s.popularError);
  const installedMap = useLocalStore((s) => s.projectInfo?.installedMap);
  const { stdout } = useStdout();
  const termWidth = stdout?.columns ?? 80;
  const descWidth = Math.max(15, termWidth - 50);

  if (isLoading) {
    return (
      <Box flexDirection="column" paddingX={1}>
        <Text bold color={focused ? "cyan" : undefined}>Popular</Text>
        <LoadingSpinner label="Loading popular packages..." />
      </Box>
    );
  }

  if (error) {
    return (
      <Box flexDirection="column" paddingX={1}>
        <Text bold color={focused ? "cyan" : undefined}>Popular</Text>
        <Text color="red">{error}</Text>
      </Box>
    );
  }

  if (packages.length === 0) return null;

  const halfWindow = Math.floor(DASHBOARD_POPULAR_WINDOW / 2);
  let start = Math.max(0, selectedIndex - halfWindow);
  const end = Math.min(packages.length, start + DASHBOARD_POPULAR_WINDOW);
  if (end - start < DASHBOARD_POPULAR_WINDOW) {
    start = Math.max(0, end - DASHBOARD_POPULAR_WINDOW);
  }
  const visible = packages.slice(start, end);

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box flexDirection="row" gap={1}>
        <Text bold color={focused ? "cyan" : undefined}>
          Popular
        </Text>
        {packages.length > DASHBOARD_POPULAR_WINDOW && (
          <Text dimColor>
            {start + 1}-{end} of {packages.length}
          </Text>
        )}
      </Box>
      {visible.map((pkg, i) => {
        const actualIndex = start + i;
        const isSelected = focused && actualIndex === selectedIndex;

        return (
          <Box key={pkg.name} flexDirection="row" gap={1}>
            <Text color={isSelected ? "cyan" : undefined}>
              {isSelected ? ">" : " "}
            </Text>
            <Text bold={isSelected} color={isSelected ? "cyan" : "white"}>
              {pkg.name}
            </Text>
            <Text dimColor>v{pkg.version}</Text>
            {installedMap?.has(pkg.name) && (
              <Text color="green" bold>installed</Text>
            )}
            <Text color="yellow">
              {formatDownloads(pkg.weeklyDownloads)}/wk
            </Text>
            <Text dimColor wrap="truncate">
              {truncate(pkg.description, descWidth)}
            </Text>
          </Box>
        );
      })}
    </Box>
  );
}
