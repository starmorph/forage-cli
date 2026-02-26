import React, { useMemo } from "react";
import { Box, Text } from "ink";

interface DependencyListProps {
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  scrollOffset: number;
  maxHeight: number;
}

interface Line {
  type: "header" | "dep" | "spacer";
  text: string;
  dimText?: string;
}

export function DependencyList({
  dependencies,
  devDependencies,
  peerDependencies,
  scrollOffset,
  maxHeight,
}: DependencyListProps) {
  const lines = useMemo(() => {
    const result: Line[] = [];

    const addSection = (title: string, deps: Record<string, string>) => {
      const entries = Object.entries(deps);
      if (entries.length === 0) return;
      if (result.length > 0) result.push({ type: "spacer", text: "" });
      result.push({ type: "header", text: `${title} (${entries.length})` });
      for (const [name, range] of entries) {
        result.push({ type: "dep", text: name, dimText: range });
      }
    };

    addSection("dependencies", dependencies);
    addSection("devDependencies", devDependencies);
    addSection("peerDependencies", peerDependencies);

    return result;
  }, [dependencies, devDependencies, peerDependencies]);

  if (lines.length === 0) {
    return <Text dimColor>No dependencies</Text>;
  }

  const clampedOffset = Math.min(
    scrollOffset,
    Math.max(0, lines.length - maxHeight),
  );
  const visible = lines.slice(clampedOffset, clampedOffset + maxHeight);

  return (
    <Box flexDirection="column">
      {visible.map((line, i) => {
        const key = line.type === "dep" ? line.text : `${line.type}-${clampedOffset + i}`;
        if (line.type === "spacer") {
          return <Text key={key}> </Text>;
        }
        if (line.type === "header") {
          return (
            <Text key={key} bold color="yellow">
              {line.text}
            </Text>
          );
        }
        return (
          <Box key={key} flexDirection="row" gap={1}>
            <Text> {line.text}</Text>
            <Text dimColor>{line.dimText}</Text>
          </Box>
        );
      })}
      {lines.length > maxHeight && (
        <Box paddingTop={1}>
          <Text dimColor>
            {clampedOffset + 1}-
            {Math.min(clampedOffset + maxHeight, lines.length)} of{" "}
            {lines.length}
          </Text>
        </Box>
      )}
    </Box>
  );
}
