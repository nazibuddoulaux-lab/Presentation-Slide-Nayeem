import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { classesIn, cssFor } from "./scripts/figma-css.mjs";

// Serves `virtual:figma.css`: CSS for every utility class used in src/**/*.jsx (see scripts/figma-css.mjs).
function figmaCss() {
  const id = "virtual:figma.css";
  const resolved = "\0" + id + ".css";
  const srcDir = path.resolve("src");
  const collect = () => {
    const all = new Set();
    const walk = (d) => {
      for (const f of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, f.name);
        if (f.isDirectory()) walk(p);
        else if (p.endsWith(".jsx")) for (const c of classesIn(fs.readFileSync(p, "utf8"))) all.add(c);
      }
    };
    walk(srcDir);
    return cssFor([...all].sort());
  };
  return {
    name: "figma-css",
    resolveId: (s) => (s === id ? resolved : null),
    load: (s) => (s === resolved ? collect() : null),
    handleHotUpdate({ file, server }) {
      if (file.endsWith(".jsx")) {
        const mod = server.moduleGraph.getModuleById(resolved);
        if (mod) server.moduleGraph.invalidateModule(mod);
      }
    },
  };
}

export default defineConfig({ plugins: [react(), figmaCss()] });
