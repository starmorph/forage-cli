import React from "react";
import { Box, Text } from "ink";
import { useLocalStore } from "../store/localStore.js";
import { useLocalPackages } from "../hooks/useLocalPackages.js";
import { StatusBar } from "../components/StatusBar.js";
import { Toast } from "../components/Toast.js";

const WINDOW_SIZE = 15;

export function LocalView() {
  useLocalPackages();

  const projectInfo = useLocalStore((s) => s.projectInfo);
  const latestVersions = useLocalStore((s) => s.latestVersions);
  const selectedIndex = useLocalStore((s) => s.selectedIndex);
  const isLoading = useLocalStore((s) => s.isLoading);
  const error = useLocalStore((s) => s.error);

  if (!projectInfo) {
    return (
      <Box flexDirection="column">
        <Box paddingX={1}>
          <Text color="red">No package.json found in current directory</Text>
        </Box>
        <Toast />
        <StatusBar />
      </Box>
    );
  }

  const deps = projectInfo.dependencies;

  if (deps.length === 0) {
    return (
      <Box flexDirection="column">
        <Box paddingX={1}>
          <Text dimColor>No dependencies in package.json</Text>
        </Box>
        <Toast />
        <StatusBar />
      </Box>
    );
  }

  const halfWindow = Math.floor(WINDOW_SIZE / 2);
  let start = Math.max(0, selectedIndex - halfWindow);
  const end = Math.min(deps.length, start + WINDOW_SIZE);
  if (end - start < WINDOW_SIZE) {
    start = Math.max(0, end - WINDOW_SIZE);
  }
  const visible = deps.slice(start, end);

  return (
    <Box flexDirection="column">
      {/* Header */}
      <Box flexDirection="row" gap={1} paddingX={1}>
        <Text bold color="cyan">
          Local Dependencies
        </Text>
        <Text dimColor>({deps.length} packages)</Text>
        <Text dimColor>[{projectInfo.packageManager}]</Text>
        {isLoading && <Text color="yellow">fetching versions...</Text>}
      </Box>

      {error && (
        <Box paddingX={1}>
          <Text color="red">{error}</Text>
        </Box>
      )}

      {/* Dependency list */}
      <Box flexDirection="column" paddingX={1} paddingY={1}>
        {visible.map((dep, i) => {
          const actualIndex = start + i;
          const isSelected = actualIndex === selectedIndex;
          const latest = latestVersions.get(dep.name);
          const typeLabel =
            dep.type === "devDependency"
              ? "dev"
              : dep.type === "peerDependency"
                ? "peer"
                : "";

          return (
            <Box key={dep.name} flexDirection="row" gap={1}>
              <Text color={isSelected ? "cyan" : undefined}>
                {isSelected ? ">" : " "}
              </Text>
              <Text bold={isSelected} color={isSelected ? "cyan" : "white"}>
                {dep.name}
              </Text>
              <Text dimColor>{dep.versionRange}</Text>
              {latest && (
                <>
                  <Text dimColor>{"\u2192"}</Text>
                  <Text
                    color={latest.isOutdated ? "yellow" : "green"}
                    bold={latest.isOutdated}
                  >
                    {latest.latestVersion}
                  </Text>
                  {latest.isOutdated && <Text color="yellow">outdated</Text>}
                </>
              )}
              {typeLabel && <Text dimColor>[{typeLabel}]</Text>}
            </Box>
          );
        })}
      </Box>

      {deps.length > WINDOW_SIZE && (
        <Box paddingX={1}>
          <Text dimColor>
            {start + 1}-{end} of {deps.length}
          </Text>
        </Box>
      )}

      <Toast />
      <StatusBar />
    </Box>
  );
}
