import React from "react";
import { Box, Text } from "ink";
import { TextInput } from "@inkjs/ui";
import { useSearchStore } from "../store/searchStore.js";
import { useAppStore } from "../store/appStore.js";

export function SearchInput() {
  const setQuery = useSearchStore((s) => s.setQuery);
  const total = useSearchStore((s) => s.total);
  const query = useSearchStore((s) => s.query);
  const searchInputFocused = useAppStore((s) => s.searchInputFocused);

  return (
    <Box flexDirection="row" gap={1}>
      <Text bold color="green">
        forage
      </Text>
      <Text dimColor>{searchInputFocused ? ">" : "/"}</Text>
      <Box flexGrow={1}>
        <TextInput
          placeholder="Search npm packages..."
          onChange={(value) => setQuery(value)}
          isDisabled={!searchInputFocused}
        />
      </Box>
      {query && total > 0 && (
        <Text dimColor>{total.toLocaleString()} results</Text>
      )}
    </Box>
  );
}
