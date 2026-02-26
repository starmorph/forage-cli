import React, { useMemo } from "react";
import { Box, Text } from "ink";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";

marked.use(markedTerminal());

interface MarkdownRendererProps {
  content: string;
  scrollOffset: number;
  maxHeight: number;
}

export function MarkdownRenderer({
  content,
  scrollOffset,
  maxHeight,
}: MarkdownRendererProps) {
  const lines = useMemo(() => {
    if (!content) return [];
    const rendered = marked.parse(content);
    const text = typeof rendered === "string" ? rendered : "";
    return text.split("\n");
  }, [content]);

  const totalLines = lines.length;
  if (totalLines === 0) {
    return <Text dimColor>No README available</Text>;
  }

  const clampedOffset = Math.min(
    scrollOffset,
    Math.max(0, totalLines - maxHeight),
  );
  const visible = lines.slice(clampedOffset, clampedOffset + maxHeight);

  return (
    <Box flexDirection="column">
      <Text>{visible.join("\n")}</Text>
      {totalLines > maxHeight && (
        <Text dimColor>
          [{clampedOffset + 1}-
          {Math.min(clampedOffset + maxHeight, totalLines)} of {totalLines}]
        </Text>
      )}
    </Box>
  );
}
