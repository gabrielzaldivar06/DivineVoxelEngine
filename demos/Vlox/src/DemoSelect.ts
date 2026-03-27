type DemoData = {
  id: string;
  title: string;
};

function preserveRendererMode(params: URLSearchParams) {
  const rendererMode = params.get("renderer");
  if (rendererMode === "pbr" || rendererMode === "classic") {
    params.set("renderer", rendererMode);
    return;
  }
  params.set("renderer", "classic");
}

const demos: DemoData[] = [
  {
    id: "classic",
    title: "Classic",
  },
  {
    id: "dream-ether",
    title: "Dream Ether",
  },
  {
    id: "dread-ether",
    title: "Dread Ether",
  },
  {
    id: "forest",
    title: "Forest",
  },
  {
    id: "beach",
    title: "Beach",
  },
  {
    id: "dread-and-dream-world",
    title: "Dread And Dream World",
  },
];

type BenchmarkSceneData = {
  id: string;
  title: string;
  demo: string;
  terrainBenchmark?: string;
  renderer?: "classic" | "pbr";
};

const benchmarkScenes: BenchmarkSceneData[] = [
  {
    id: "rocky-overview",
    title: "Benchmark: Rocky Overview",
    demo: "classic",
  },
  {
    id: "forest-canopy",
    title: "Benchmark: Forest Canopy",
    demo: "forest",
  },
  {
    id: "ether-valley",
    title: "Benchmark: Ether Valley",
    demo: "dream-ether",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Sunlit Beach",
    demo: "beach",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Sunlit Beach Surface LOD",
    demo: "beach",
    terrainBenchmark: "pbr-surface-lod",
    renderer: "pbr",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Material Import",
    demo: "beach",
    terrainBenchmark: "material-import",
    renderer: "pbr",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Optimum Inspired",
    demo: "beach",
    terrainBenchmark: "optimum-inspired",
    renderer: "pbr",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Universalis Inspired",
    demo: "beach",
    terrainBenchmark: "universalis-inspired",
    renderer: "pbr",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: PBR Premium V2",
    demo: "beach",
    terrainBenchmark: "pbr-premium-v2",
    renderer: "pbr",
  },
  {
    id: "sunlit-beach",
    title: "Benchmark: Definitivo",
    demo: "beach",
    terrainBenchmark: "definitivo",
    renderer: "pbr",
  },
  {
    id: "material-showcase",
    title: "Benchmark: Material Showcase",
    demo: "classic",
    terrainBenchmark: "baseline",
    renderer: "pbr",
  },
  {
    id: "editor-sandbox",
    title: "Hydrology: Editor Sandbox",
    demo: "editor",
    terrainBenchmark: "definitivo",
    renderer: "pbr",
  },
  {
    id: "hydrology-waterfall-containment",
    title: "Hydrology: Waterfall Containment",
    demo: "hydrology-waterfall-containment",
  },
  {
    id: "hydrology-mls-mpm-showcase",
    title: "Hydrology: MLS-MPM Showcase",
    demo: "hydrology-mls-mpm-showcase",
  },
];

function DemoOption(data: DemoData, params: URLSearchParams) {
  const div = document.createElement("div");
  div.className = "demo-container";
  div.addEventListener("click", () => {
    preserveRendererMode(params);
    params.set("demo", data.id);
    window.location.search = params.toString();
  });
  const text = document.createElement("p");
  text.innerText = data.title;
  div.append(text);
  return div;
}

function BenchmarkOption(data: BenchmarkSceneData, params: URLSearchParams) {
  const div = document.createElement("div");
  div.className = "demo-container benchmark-option";
  div.addEventListener("click", () => {
    if (data.renderer) {
      params.set("renderer", data.renderer);
      if (data.renderer === "pbr") {
        params.set("renderer-experimental", "1");
      }
    } else {
      preserveRendererMode(params);
    }
    params.set("demo", data.demo);
    params.set("terrain-scene", data.id);
    params.set("terrain-benchmark", data.terrainBenchmark || "baseline");
    window.location.search = params.toString();
  });
  const text = document.createElement("p");
  text.innerText = data.title;
  div.append(text);
  return div;
}

function DebugMapCheckbox(params: URLSearchParams) {
  const container = document.createElement("div");
  container.className = "debug-checkbox-container";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = "debug-map";
  checkbox.checked = params.has("debug-map");

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      params.set("debug-map", "true");
    } else {
      params.delete("debug-map");
    }
  });

  const label = document.createElement("label");
  label.htmlFor = "debug-map";
  label.innerText = "Debug Map";

  container.append(checkbox, label);
  return container;
}

export function DemoSelect() {
  const appContainer = document.createDocumentFragment();
  const title = document.createElement("h1");
  title.className = "demo-title";
  title.innerText = `Divine Voxel Engine Demos`;
  appContainer.append(title);

  const params = new URLSearchParams(window.location.search);



  const demoConatiner = document.createElement("div");
  demoConatiner.className = "demos";
  demoConatiner.append(DebugMapCheckbox(params));
  for (const benchmark of benchmarkScenes) {
    demoConatiner.append(BenchmarkOption(benchmark, params));
  }
  for (const demo of demos) {
    demoConatiner.append(DemoOption(demo, params));
  }
  appContainer.append(demoConatiner);
  return appContainer;
}
