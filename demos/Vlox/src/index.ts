import "./core.css";
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const params = new URLSearchParams(
      new URL(window.location.href).searchParams
    );

    if (!params.has("demo") && !params.has("terrain-scene")) {
      const { DemoSelect } = await import("./DemoSelect");
      document.body.append(DemoSelect());
      return;
    }

    const { Demo: App } = await import("./Demo");
    document.body.append(await App());
  } catch (error) {
    (window as any).__DVE_BOOT_ERROR__ = error;
    console.error("DVE bootstrap failed", error);
    const errorElement = document.createElement("pre");
    errorElement.id = "dve-boot-error";
    errorElement.textContent = String(
      error instanceof Error ? error.stack || error.message : error
    );
    document.body.append(errorElement);
  }
});
 
 
 
 
