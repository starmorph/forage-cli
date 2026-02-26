import React from "react";
import { Box, Text } from "ink";
import { useLocalStore } from "../store/localStore.js";

interface Props {
  focused: boolean;
}

export function LocalSummary({ focused }: Props) {
  const projectInfo = useLocalStore((s) => s.projectInfo);

  if (!projectInfo) {
    return (
      <Box flexDirection="column" paddingX={1} paddingTop={1}>
        <Text bold color={focused ? "cyan" : undefined}>
          {focused ? "> " : "  "}Local
        </Text>
        <Text dimColor>  No project detected</Text>
      </Box>
    );
  }

  const deps = projectInfo.dependencies;
  const preview = deps.slice(0, 3);
  const remaining = deps.length - preview.length;

  return (
    <Box flexDirection="column" paddingX={1} paddingTop={1}>
      <Box flexDirection="row" gap={1}>
        <Text bold color={focused ? "cyan" : undefined}>
          {focused ? "> " : "  "}Local
        </Text>
        <Text dimColor>
          {deps.length} deps · {projectInfo.packageManager}
        </Text>
      </Box>
      <Box flexDirection="row" gap={1} paddingLeft={2}>
        {preview.map((dep) => (
          <Text key={dep.name} dimColor>
            {dep.name} {dep.versionRange}
          </Text>
        ))}
        {remaining > 0 && (
          <Text dimColor>+{remaining} more</Text>
        )}
      </Box>
    </Box>
  );
}
