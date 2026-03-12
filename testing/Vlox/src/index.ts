import "./core.css";
document.addEventListener("DOMContentLoaded", async () => {
  const params = new URL(window.location.href).searchParams;
  const hasApp = params.has("app") || params.has("quantum") || params.has("compact-textures") || params.has("read-compact-textures");

  if (!hasApp) {
    // show launcher page
    document.body.classList.add("launcher-mode");
    return;
  }

  const launcher = document.getElementById("launcher");
  if (launcher) launcher.remove();

  const quantum = params.has("quantum");
 // if (quantum) {
 //   const { App } = await import("./QuantumApp");
 //   document.body.append(await App());
 // } else {
    const { App } = await import("./BabylonApp");
    document.body.append(await App());
//  }
});
