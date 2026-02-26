import React from "react";
import { Box, Text, useStdout } from "ink";
import { useAppStore } from "../store/appStore.js";
import { useDetailStore } from "../store/detailStore.js";
import { useLocalStore } from "../store/localStore.js";
import { usePackageDetail } from "../hooks/usePackageDetail.js";
import { Tabs } from "../components/Tabs.js";
import { SparklineChart } from "../components/Sparkline.js";
import { MetadataPanel } from "../components/MetadataPanel.js";
import { MarkdownRenderer } from "../components/MarkdownRenderer.js";
import { VersionList } from "../components/VersionList.js";
import { DependencyList } from "../components/DependencyList.js";
import { LoadingSpinner } from "../components/Spinner.js";
import { StatusBar } from "../components/StatusBar.js";
import { Toast } from "../components/Toast.js";

const CHROME_HEIGHT = 9;

export function DetailView() {
  const packageName = useAppStore((s) => s.selectedPackageName);
  const detail = useDetailStore((s) => s.detail);
  const downloads = useDetailStore((s) => s.downloads);
  const activeTab = useDetailStore((s) => s.activeTab);
  const scrollOffset = useDetailStore((s) => s.scrollOffset);
  const isLoading = useDetailStore((s) => s.isLoading);
  const error = useDetailStore((s) => s.error);
  const { stdout } = useStdout();
  const terminalHeight = stdout?.rows ?? 24;
  const maxContentHeight = Math.max(5, terminalHeight - CHROME_HEIGHT);

  const installedVersion = useLocalStore(
    (s) => s.projectInfo?.installedMap?.get(packageName ?? ""),
  );

  usePackageDetail(packageName!);

  if (isLoading) {
    return (
      <Box flexDirection="column">
        <LoadingSpinner label={`Loading ${packageName}...`} />
        <StatusBar />
      </Box>
    );
  }

  if (error) {
    return (
      <Box flexDirection="column">
        <Text color="red">Error: {error}</Text>
        <Text dimColor>Press Esc to go back</Text>
        <StatusBar />
      </Box>
    );
  }

  if (!detail) return null;

  return (
    <Box flexDirection="column">
      {/* Header */}
      <Box flexDirection="row" gap={1} paddingX={1}>
        <Text bold color="cyan">
          {detail.name}
        </Text>
        <Text dimColor>v{detail.latestVersion}</Text>
        {installedVersion && (
          <Text color="green">(installed: {installedVersion})</Text>
        )}
        <Text color="yellow">{detail.license}</Text>
        {detail.maintainers[0] && (
          <Text dimColor>by {detail.maintainers[0].name}</Text>
        )}
      </Box>

      {/* Description */}
      <Box paddingX={1}>
        <Text>{detail.description}</Text>
      </Box>

      {/* Tabs */}
      <Box paddingX={1} paddingTop={1}>
        <Tabs activeTab={activeTab} />
      </Box>

      {/* Tab content */}
      <Box flexDirection="column" paddingX={1} paddingTop={1} flexGrow={1}>
        {activeTab === "overview" && (
          <Box flexDirection="column">
            {downloads && (
              <SparklineChart
                data={downloads.dailyCounts}
                label="Downloads"
                total={downloads.total}
              />
            )}
            <MetadataPanel detail={detail} />
            <MarkdownRenderer
              content={detail.readme}
              scrollOffset={scrollOffset}
              maxHeight={maxContentHeight - 10}
            />
          </Box>
        )}
        {activeTab === "versions" && (
          <VersionList
            versions={detail.versions}
            latestVersion={detail.latestVersion}
            scrollOffset={scrollOffset}
            maxHeight={maxContentHeight}
          />
        )}
        {activeTab === "dependencies" && (
          <DependencyList
            dependencies={detail.dependencies}
            devDependencies={detail.devDependencies}
            peerDependencies={detail.peerDependencies}
            scrollOffset={scrollOffset}
            maxHeight={maxContentHeight}
          />
        )}
      </Box>

      <Toast />
      <StatusBar />
    </Box>
  );
}
