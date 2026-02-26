import React from "react";
import { Box } from "ink";
import { SearchInput } from "../components/SearchInput.js";
import { ResultsTable } from "../components/ResultsTable.js";
import { StatusBar } from "../components/StatusBar.js";
import { LoadingSpinner } from "../components/Spinner.js";
import { useSearch } from "../hooks/useSearch.js";
import { useSearchStore } from "../store/searchStore.js";

export function SearchView() {
  useSearch();

  const isLoading = useSearchStore((s) => s.isLoading);

  return (
    <Box flexDirection="column">
      <SearchInput />
      <Box flexDirection="column" flexGrow={1} paddingY={1}>
        {isLoading ? <LoadingSpinner /> : <ResultsTable />}
      </Box>
      <StatusBar />
    </Box>
  );
}
