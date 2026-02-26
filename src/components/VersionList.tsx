import React from "react";
import { Box, Text } from "ink";
import type { VersionInfo } from "../services/registry.js";
import { formatRelativeDate } from "../utils/format.js";

interface VersionListProps {
  versions: VersionInfo[];
  latestVersion: string;
  scrollOffset: number;
  maxHeight: number;
}

export function VersionList({
  versions,
  latestVersion,
  scrollOffset,
  maxHeight,
}: VersionListProps) {
  if (versions.length === 0) {
    return <Text dimColor>No version history available</Text>;
  }

  const clampedOffset = Math.min(
    scrollOffset,
    Math.max(0, versions.length - maxHeight),
  );
  const visible = versions.slice(clampedOffset, clampedOffset + maxHeight);

  return (
    <Box flexDirection="column">
      {visible.map((v) => {
        const isLatest = v.version === latestVersion;
        return (
          <Box key={v.version} flexDirection="row" gap={2}>
            <Text bold={isLatest} color={isLatest ? "cyan" : "white"}>
              {v.version}
            </Text>
            <Text dimColor>{formatRelativeDate(v.publishedAt)}</Text>
            {isLatest && <Text color="green">latest</Text>}
          </Box>
        );
      })}
      {versions.length > maxHeight && (
        <Box paddingTop={1}>
          <Text dimColor>
            {clampedOffset + 1}-
            {Math.min(clampedOffset + maxHeight, versions.length)} of{" "}
            {versions.length}
          </Text>
        </Box>
      )}
    </Box>
  );
}
