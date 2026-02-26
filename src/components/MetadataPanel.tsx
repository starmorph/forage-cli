import React from "react";
import { Box, Text } from "ink";
import type { PackageDetail } from "../services/registry.js";

export function MetadataPanel({ detail }: { detail: PackageDetail }) {
  const items: Array<{ label: string; value: string }> = [
    ...(detail.homepage ? [{ label: "Homepage", value: detail.homepage }] : []),
    ...(detail.repositoryUrl
      ? [{ label: "Repository", value: detail.repositoryUrl }]
      : []),
    { label: "npm", value: detail.npmUrl },
    ...(detail.bugsUrl ? [{ label: "Bugs", value: detail.bugsUrl }] : []),
    ...(detail.keywords.length > 0
      ? [{ label: "Keywords", value: detail.keywords.join(", ") }]
      : []),
    ...(detail.maintainers.length > 0
      ? [
          {
            label: "Maintainers",
            value: detail.maintainers.map((m) => m.name).join(", "),
          },
        ]
      : []),
  ];

  return (
    <Box flexDirection="column" paddingY={1}>
      {items.map((item) => (
        <Box key={item.label} flexDirection="row" gap={1}>
          <Text dimColor>{item.label}:</Text>
          <Text wrap="truncate">{item.value}</Text>
        </Box>
      ))}
    </Box>
  );
}
