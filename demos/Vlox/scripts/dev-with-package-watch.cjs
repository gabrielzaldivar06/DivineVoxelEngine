const { spawn } = require("child_process");
const { createRequire } = require("module");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(projectRoot, "../..");
const packagesOnly = process.argv.includes("--packages-only");
const requireFromRepo = createRequire(path.join(repoRoot, "package.json"));
const tscEntrypoint = requireFromRepo.resolve("typescript/bin/tsc");
const webpackCliEntrypoint = requireFromRepo.resolve("webpack-cli/bin/cli.js");

const childProcesses = [];
let shuttingDown = false;

function runProcess(label, command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    env: process.env,
    stdio: ["inherit", "pipe", "pipe"],
  });

  const prefix = `[${label}]`;

  child.stdout.on("data", (data) => {
    process.stdout.write(`${prefix} ${data}`);
  });

  child.stderr.on("data", (data) => {
    process.stderr.write(`${prefix} ${data}`);
  });

  child.on("exit", (code, signal) => {
    if (shuttingDown) return;

    const reason = signal ? `signal ${signal}` : `code ${code}`;
    process.stderr.write(`${prefix} exited with ${reason}\n`);
    shutdown(code ?? 1);
  });

  childProcesses.push(child);
  return child;
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;

  for (const child of childProcesses) {
    if (!child.killed) {
      child.kill();
    }
  }

  setTimeout(() => process.exit(exitCode), 150);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

runProcess(
  "vlox",
  process.execPath,
  [tscEntrypoint, "--watch", "--preserveWatchOutput"],
  path.join(repoRoot, "packages", "vlox", "src")
);

runProcess(
  "vlox-babylon",
  process.execPath,
  [tscEntrypoint, "-b", "--watch", "--preserveWatchOutput"],
  path.join(repoRoot, "packages", "vlox-babylon", "src")
);

if (!packagesOnly) {
  runProcess(
    "demo",
    process.execPath,
    [
      webpackCliEntrypoint,
      "serve",
      "--mode",
      "development",
      "--env",
      "development",
      "--config",
      "webpack.config.dev.cjs",
    ],
    projectRoot
  );
}