const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const sourceDir = path.resolve(projectRoot, "../../static/assets");
const targetDir = path.resolve(projectRoot, "out/assets");

if (!fs.existsSync(sourceDir)) {
  throw new Error(`Static assets source directory not found: ${sourceDir}`);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true, force: true });

console.log(`Copied static assets from ${sourceDir} to ${targetDir}`);