import React from "react";
import { Box, Text } from "ink";
import { CATEGORIES } from "../utils/categories.js";
import { useDiscoveryStore } from "../store/discoveryStore.js";
import { CATEGORY_COLUMNS } from "../utils/constants.js";

interface Props {
  focused: boolean;
}

export function CategoryGrid({ focused }: Props) {
  const selectedIndex = useDiscoveryStore((s) => s.categorySelectedIndex);

  const rows: Array<typeof CATEGORIES> = [];
  for (let i = 0; i < CATEGORIES.length; i += CATEGORY_COLUMNS) {
    rows.push(CATEGORIES.slice(i, i + CATEGORY_COLUMNS));
  }

  return (
    <Box flexDirection="column" paddingX={1} paddingTop={1}>
      <Text bold color={focused ? "cyan" : undefined}>
        Categories
      </Text>
      {rows.map((row, rowIndex) => (
        <Box key={rowIndex} flexDirection="row" gap={1}>
          {row.map((cat, colIndex) => {
            const catIndex = rowIndex * CATEGORY_COLUMNS + colIndex;
            const isSelected = focused && catIndex === selectedIndex;

            return (
              <Box key={cat.name} width={14}>
                <Text
                  bold={isSelected}
                  color={isSelected ? "cyan" : focused ? "white" : undefined}
                  dimColor={!focused && !isSelected}
                >
                  {isSelected ? "> " : "  "}
                  {cat.name}
                </Text>
              </Box>
            );
          })}
        </Box>
      ))}
    </Box>
  );
}
