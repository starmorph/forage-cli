import clipboard from "clipboardy";
import open from "open";
import { useAppStore } from "../store/appStore.js";
import { useLocalStore } from "../store/localStore.js";
import { getInstallCommand } from "../services/local.js";

export function useActions() {
  const showToast = useAppStore((s) => s.showToast);
  const projectInfo = useLocalStore((s) => s.projectInfo);

  const copyInstallCommand = (packageName: string) => {
    const pm = projectInfo?.packageManager ?? "npm";
    const cmd = getInstallCommand(pm, packageName);
    try {
      clipboard.writeSync(cmd);
      showToast(`Copied: ${cmd}`);
    } catch {
      showToast("Clipboard unavailable");
    }
  };

  const openInBrowser = async (url: string, label: string) => {
    try {
      await open(url);
      showToast(`Opened: ${label}`);
    } catch {
      showToast(`Failed to open ${label}`);
    }
  };

  return { copyInstallCommand, openInBrowser };
}
