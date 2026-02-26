import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

export type PackageManager = "pnpm" | "yarn" | "npm";

export interface LocalDependency {
  name: string;
  versionRange: string;
  type: "dependency" | "devDependency" | "peerDependency";
}

export interface LocalProjectInfo {
  packageManager: PackageManager;
  dependencies: LocalDependency[];
  installedMap: Map<string, string>;
}

async function fileExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function detectPackageManager(cwd: string): Promise<PackageManager> {
  if (await fileExists(join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (await fileExists(join(cwd, "yarn.lock"))) return "yarn";
  return "npm";
}

export async function readLocalProject(
  cwd: string = process.cwd(),
): Promise<LocalProjectInfo | null> {
  const pkgPath = join(cwd, "package.json");
  if (!(await fileExists(pkgPath))) return null;

  let pkg: {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
  };

  try {
    const raw = await readFile(pkgPath, "utf-8");
    pkg = JSON.parse(raw) as typeof pkg;
  } catch {
    return null;
  }

  const packageManager = await detectPackageManager(cwd);
  const dependencies: LocalDependency[] = [];
  const installedMap = new Map<string, string>();

  const collect = (
    deps: Record<string, string> | undefined,
    type: LocalDependency["type"],
  ) => {
    if (!deps) return;
    for (const [name, range] of Object.entries(deps)) {
      dependencies.push({ name, versionRange: range, type });
      installedMap.set(name, range);
    }
  };

  collect(pkg.dependencies, "dependency");
  collect(pkg.devDependencies, "devDependency");
  collect(pkg.peerDependencies, "peerDependency");

  return { packageManager, dependencies, installedMap };
}

export function getInstallCommand(
  packageManager: PackageManager,
  packageName: string,
): string {
  switch (packageManager) {
    case "pnpm":
      return `pnpm add ${packageName}`;
    case "yarn":
      return `yarn add ${packageName}`;
    case "npm":
      return `npm install ${packageName}`;
  }
}
