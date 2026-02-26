import React from "react";
import { Box, Text } from "ink";
import { useAppStore } from "../store/appStore.js";

export function Toast() {
  const message = useAppStore((s) => s.toastMessage);
  if (!message) return null;

  return (
    <Box paddingX={1}>
      <Text color="green" bold>
        {message}
      </Text>
    </Box>
  );
}
