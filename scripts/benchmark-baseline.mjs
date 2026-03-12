import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const demoRoot = path.join(repoRoot, "demos", "Vlox");
const debugRoot = path.join(demoRoot, "debug");
const staticRoot = path.join(repoRoot, "static");
const screenshotsRoot = path.join(
  repoRoot,
  "assets",
  "Screenshots",
  "Foundation",
  "Classic"
);
const benchmarksRoot = path.join(repoRoot, "Docs", "benchmarks");
const runDate = new Date().toISOString().slice(0, 10);
const runLabel = process.argv.includes("--label")
  ? process.argv[process.argv.indexOf("--label") + 1] || "baseline"
  : "baseline";
const outputMarkdown = path.join(benchmarksRoot, `${runLabel}-${runDate}.md`);
const serverPort = Number(process.env.DVE_BENCHMARK_PORT || 9011);
const sampleDelayMs = Number(process.env.DVE_BENCHMARK_DELAY_MS || 5000);

const scenes = [
  {
    id: "rocky-overview",
    title: "Rocky Overview",
    demo: "classic",
    notes:
      "Exterior baseline para relieve general, horizonte y materiales de roca/suelo.",
  },
  {
    id: "forest-canopy",
    title: "Forest Canopy",
    demo: "forest",
    notes:
      "Escena para densidad visual, lectura de vegetacion y variacion de superficie.",
  },
  {
    id: "ether-valley",
    title: "Ether Valley",
    demo: "dream-ether",
    notes:
      "Escena de contraste fuerte para profundidad, atmosfera y lectura de materiales exoticos.",
  },
];

function getRunQueryParams() {
  const params = new URLSearchParams({
    "terrain-benchmark": runLabel,
    renderer: runLabel === "pbr-premium" || runLabel === "pbr-premium-v2" ? "pbr" : "classic",
  });

  if (runLabel === "material-preview") {
    params.set("terrain-v2", "1");
    params.set("terrain-triplanar", "1");
    params.set("terrain-wetness", "1");
  }

  if (runLabel === "pbr-premium" || runLabel === "pbr-premium-v2") {
    params.set("renderer-experimental", "1");
  }

  return params;
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".hdr": "application/octet-stream",
  ".babylon": "application/octet-stream",
  ".manifest": "text/plain; charset=utf-8",
};

function runCommand(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child =
      process.platform === "win32"
        ? spawn(
            process.env.ComSpec || "cmd.exe",
            ["/d", "/s", "/c", [command, ...args].map(quoteWindowsArg).join(" ")],
            {
              cwd,
              stdio: "inherit",
              shell: false,
            }
          )
        : spawn(command, args, {
            cwd,
            stdio: "inherit",
            shell: false,
          });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${command} ${args.join(" ")} exited with code ${code}`));
    });
  });
}

function quoteWindowsArg(value) {
  if (/^[A-Za-z0-9_./:-]+$/.test(value)) {
    return value;
  }

  return `"${value.replace(/"/g, '\\"')}"`;
}

async function ensureDirectory(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

function safeRelativePath(urlPath) {
  return urlPath.replace(/^\/+/, "");
}

function startStaticServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const requestPath = (req.url || "/").split("?")[0];
      const relativePath = safeRelativePath(
        requestPath === "/" ? "index.html" : requestPath
      );

      const candidatePaths = [
        path.join(debugRoot, relativePath),
        path.join(staticRoot, relativePath),
      ];

      let filePath = null;
      for (const candidatePath of candidatePaths) {
        if (
          (candidatePath.startsWith(debugRoot) ||
            candidatePath.startsWith(staticRoot)) &&
          (await exists(candidatePath))
        ) {
          filePath = candidatePath;
          break;
        }
      }

      if (!filePath && !path.extname(relativePath)) {
        const fallbackPath = path.join(debugRoot, "index.html");
        if (await exists(fallbackPath)) {
          filePath = fallbackPath;
        }
      }

      if (!filePath) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }

      const extension = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": mimeTypes[extension] || "application/octet-stream",
        "Cross-Origin-Embedder-Policy": "require-corp",
        "Cross-Origin-Opener-Policy": "same-origin",
        "Cache-Control": "no-store",
      });

      const fileBuffer = await fs.readFile(filePath);
      res.end(fileBuffer);
    } catch (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(String(error));
    }
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(serverPort, "127.0.0.1", () => resolve(server));
  });
}

async function exists(targetPath) {
  try {
    const stat = await fs.stat(targetPath);
    return stat.isFile();
  } catch {
    return false;
  }
}

async function extractBenchmarkData(page) {
  return page.evaluate(() => {
    const benchmark = window.__DVE_TERRAIN_BENCHMARK__;
    if (benchmark) {
      return {
        scene: benchmark.scene || "n/a",
        demo: benchmark.demo || "n/a",
        renderer: benchmark.renderer || "n/a",
        label: benchmark.label || "n/a",
        fps: Number.isFinite(benchmark.fps) ? benchmark.fps.toFixed(2) : "n/a",
        frameAvg: Number.isFinite(benchmark.frameAvg)
          ? `${benchmark.frameAvg.toFixed(2)} ms`
          : "n/a",
        frameP95: Number.isFinite(benchmark.frameP95)
          ? `${benchmark.frameP95.toFixed(2)} ms`
          : "n/a",
        drawCalls: benchmark.drawCalls ?? "n/a",
        activeMeshes: benchmark.activeMeshes ?? "n/a",
        preset: benchmark.preset || "n/a",
        flags: Array.isArray(benchmark.flags) ? benchmark.flags.join(", ") : "n/a",
        note: benchmark.notes || "",
      };
    }

    const panel = Array.from(document.querySelectorAll("aside,section,div")).find(
      (element) => (element.textContent || "").includes("Terrain Benchmark")
    );

    if (!panel) {
      throw new Error("Benchmark HUD panel not found in page");
    }

    const entries = {};
    let note = "";

    for (const paragraph of panel.querySelectorAll("p")) {
      const strong = paragraph.querySelector("strong");
      if (strong) {
        const label = (strong.textContent || "").replace(":", "").trim();
        const value = (paragraph.textContent || "")
          .replace(strong.textContent || "", "")
          .trim();
        entries[label] = value;
        continue;
      }

      if ((paragraph.textContent || "").trim()) {
        note = (paragraph.textContent || "").trim();
      }
    }

    return {
      scene: entries.Scene || "n/a",
      demo: entries.Demo || "n/a",
      renderer: entries.Renderer || "n/a",
      label: entries.Label || "n/a",
      fps: entries.FPS || "n/a",
      frameAvg: entries["Frame Avg"] || "n/a",
      frameP95: entries["Frame P95"] || "n/a",
      drawCalls: entries["Draw Calls"] || "n/a",
      activeMeshes: entries["Active Meshes"] || "n/a",
      preset: entries.Preset || "n/a",
      flags: entries.Flags || "n/a",
      note,
    };
  });
}

async function waitForBenchmarkMetrics(page) {
  await page.waitForFunction(() => {
    const benchmark = window.__DVE_TERRAIN_BENCHMARK__;
    if (benchmark) {
      return benchmark.stable === true;
    }

    const panel = Array.from(document.querySelectorAll("aside,section,div")).find(
      (element) => (element.textContent || "").includes("Terrain Benchmark")
    );

    if (!panel) {
      return false;
    }

    const values = {};
    for (const paragraph of panel.querySelectorAll("p")) {
      const strong = paragraph.querySelector("strong");
      if (!strong) continue;
      const label = (strong.textContent || "").replace(":", "").trim();
      const value = (paragraph.textContent || "")
        .replace(strong.textContent || "", "")
        .trim();
      values[label] = value;
    }

    const activeMeshes = Number.parseInt(values["Active Meshes"] || "0", 10);
    const drawCalls = Number.parseInt(values["Draw Calls"] || "0", 10);
    const frameAvg = values["Frame Avg"] || "";

    return (
      activeMeshes > 100 &&
      drawCalls > 1000 &&
      frameAvg !== "n/a" &&
      frameAvg.length > 0
    );
  }, { timeout: 30000 });
}

function renderMarkdown(results) {
  const sections = results
    .map((result) => {
      return `## Escena: ${result.id}

- URL: \`${result.url.replace(result.baseUrl, "")}\`
- Preset: \`${result.metrics.preset}\`
- Flags: \`${result.metrics.flags}\`
- FPS medio: ${result.metrics.fps}
- Frame Avg: ${result.metrics.frameAvg}
- Frame P95: ${result.metrics.frameP95}
- Draw Calls: ${result.metrics.drawCalls}
- Active Meshes: ${result.metrics.activeMeshes}
- Notas: ${result.notes}
- Screenshot: \`${path.relative(repoRoot, result.screenshotPath).replaceAll("\\", "/")}\`
`;
    })
    .join("\n");

  const worstByFrame = [...results].sort((left, right) => {
    const leftValue = parseFloat(String(left.metrics.frameAvg).replace(" ms", ""));
    const rightValue = parseFloat(String(right.metrics.frameAvg).replace(" ms", ""));
    return rightValue - leftValue;
  })[0];

  return `# ${runLabel[0].toUpperCase() + runLabel.slice(1)} Benchmark ${runDate}

## Metadata

- Fecha: ${runDate}
- Autor: GitHub Copilot
- Hardware: pendiente de completar manualmente
- GPU: pendiente de completar manualmente
- Navegador: Playwright Chromium
- Resolucion: 1600x900
- Commit/branch: workspace local

## Metodo De Captura

- Compilacion local del demo con webpack en modo development.
- Servidor HTTP temporal sobre \`demos/Vlox/debug\` y \`static/\` con headers \`COEP/COOP\`.
- Captura automatizada del HUD con Playwright.
- Renderer validado: \`classic\`.
- Preset validado: \`${runLabel}\`.

${sections}
## Observaciones Globales

- Corrida automatizada completada correctamente para las 3 escenas canonicas.
- Peor caso de frame time en esta corrida: \`${worstByFrame.id}\` con ${worstByFrame.metrics.frameAvg}.
- Los screenshots quedaron guardados en \`assets/Screenshots/Foundation/Classic\`.
`;
}

async function main() {
  await ensureDirectory(screenshotsRoot);
  await ensureDirectory(benchmarksRoot);

  console.log("[benchmark] compiling debug build...");
  await runCommand(
    "npx",
    [
      "webpack",
      "--mode",
      "development",
      "--env",
      "development",
      "--config",
      "webpack.config.dev.cjs",
    ],
    demoRoot
  );

  console.log("[benchmark] starting local benchmark server...");
  const server = await startStaticServer();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const baseUrl = `http://127.0.0.1:${serverPort}`;

  try {
    const results = [];

    for (const scene of scenes) {
      const query = getRunQueryParams();
      query.set("demo", scene.demo);
      query.set("terrain-scene", scene.id);
      const url = `${baseUrl}/?${query.toString()}`;
      console.log(`[benchmark] capturing ${scene.id}...`);
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(sampleDelayMs);
      await waitForBenchmarkMetrics(page);
      await page.waitForTimeout(1500);

      const metrics = await extractBenchmarkData(page);
      const screenshotPath = path.join(
        screenshotsRoot,
        `${runLabel}-${runDate}-${scene.id}.png`
      );
      await page.screenshot({ path: screenshotPath });

      results.push({
        ...scene,
        baseUrl,
        url,
        metrics,
        screenshotPath,
      });
    }

    const markdown = renderMarkdown(results);
    await fs.writeFile(outputMarkdown, markdown, "utf8");

    console.log(`[benchmark] wrote ${path.relative(repoRoot, outputMarkdown)}`);
    for (const result of results) {
      console.log(
        `[benchmark] ${result.id}: FPS ${result.metrics.fps}, Avg ${result.metrics.frameAvg}, P95 ${result.metrics.frameP95}`
      );
    }
  } finally {
    await page.close();
    await browser.close();
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve();
      });
    });
  }
}

main().catch((error) => {
  console.error("[benchmark] failed", error);
  process.exitCode = 1;
});