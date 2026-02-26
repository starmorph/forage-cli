import React from "react";
import { Box, Text } from "ink";
import { sparkline, formatDownloads } from "../utils/format.js";

interface SparklineProps {
  data: number[];
  label?: string;
  total?: number;
}

export function SparklineChart({ data, label, total }: SparklineProps) {
  return (
    <Box flexDirection="row" gap={1}>
      {label && <Text dimColor>{label}</Text>}
      <Text color="cyan">{sparkline(data)}</Text>
      {total !== undefined && (
        <Text color="yellow">{formatDownloads(total)}</Text>
      )}
    </Box>
  );
}
