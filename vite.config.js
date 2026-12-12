// Vite build configuration.
// `base` matches the GitHub Pages repository name so asset paths resolve correctly.
// Plugins: React, Tailwind CSS, and an SPA fallback that copies index.html
// to 404.html so deep links load the app instead of a GitHub Pages error.
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

function spaFallback404() {
  let outDir = "dist";
  return {
    name: "spa-fallback-404",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    writeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  base: "/governorates-3d/",
  plugins: [react(), tailwindcss(), spaFallback404()],
});
