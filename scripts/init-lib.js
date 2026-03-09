// scripts/init-lib.js
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const libPath = process.argv[2];
const distPath = `${libPath}/dist`;
const scope = process.argv[3];
console.log(distPath, scope);
if (!libPath || !scope) {
  console.error("Usage: node init-lib.js <lib-path> <scope>");
  process.exit(1);
}

// 1. Ensure dist path exists
fs.mkdirSync(distPath, { recursive: true });

// 2. Clean dist directory
try {
  const files = fs.readdirSync(distPath);
  for (const file of files) {
    fs.rmSync(path.join(distPath, file), { recursive: true, force: true });
  }
} catch (e) {
  console.log("Error cleaning dist:", e);
}

// 3. Copy package.json
const sourcePkgPath = path.join(libPath, "package.json");
const distPkgPath = path.join(distPath, "package.json");
fs.copyFileSync(sourcePkgPath, distPkgPath);

try {
  // 4. Run TypeScript compiler equivalent to "cd ./src && npx tsc"
  execSync("npx tsc", {
    cwd: path.join(libPath, "src"),
    stdio: "inherit",
  });
} catch (error) {
  console.error(error);
  process.exit(1);
}

// Patch package.json
const pkgPath = path.join(distPath, "package.json");
console.log(pkgPath);
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
delete pkg.dependencies;
delete pkg.devDependencies;
delete pkg.peerDependencies;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log(`Cleaned dependencies from ${pkgPath}`);

execSync(`npm init -y --scope ${scope} -w ${distPath}`, { stdio: "inherit" });
