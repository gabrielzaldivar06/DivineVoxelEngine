import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);

const packageMap = {
  vlox: path.join(repoRoot, "packages", "vlox", "src"),
  "vlox-babylon": path.join(repoRoot, "packages", "vlox-babylon", "src"),
};

const requestedPackages = process.argv.slice(2);
const packagesToBuild = requestedPackages.length
  ? requestedPackages
  : Object.keys(packageMap);

if (!packagesToBuild.length) {
  console.error("No package names were provided.");
  process.exit(1);
}

const tscEntrypoint = require.resolve("typescript/bin/tsc", {
  paths: [repoRoot],
});

for (const packageName of packagesToBuild) {
  const packageSrcPath = packageMap[packageName];

  if (!packageSrcPath) {
    console.error(
      `Unknown package '${packageName}'. Use one of: ${Object.keys(packageMap).join(
        ", "
      )}.`
    );
    process.exit(1);
  }

  if (!existsSync(packageSrcPath)) {
    console.error(`Expected package source path does not exist: ${packageSrcPath}`);
    process.exit(1);
  }

  console.log(`\n[build] ${packageName} -> ${path.relative(repoRoot, packageSrcPath)}`);

  const result = spawnSync(process.execPath, [tscEntrypoint], {
    cwd: packageSrcPath,
    stdio: "inherit",
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log("\n[build] Completed requested workspace package builds.");