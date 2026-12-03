import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { portfolioRoutes } from "./src/routes.js";

const cvVersion = createHash("sha256")
  .update(readFileSync(new URL("./public/CV.pdf", import.meta.url)))
  .digest("hex")
  .slice(0, 12);

const routePages = {
  name: "portfolio-route-pages",
  apply: "build",
  generateBundle: {
    order: "post",
    handler(_outputOptions, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") {
        this.error("The portfolio build did not generate index.html.");
      }

      // GitHub Pages serves a physical HTML entry on direct route requests.
      for (const route of Object.values(portfolioRoutes)) {
        if (route === portfolioRoutes.home) continue;

        this.emitFile({
          type: "asset",
          fileName: `${route.slice(1)}/index.html`,
          source: index.source,
        });
      }
    },
  },
};

export default defineConfig({
  define: {
    "import.meta.env.VITE_CV_VERSION": JSON.stringify(cvVersion),
  },
  base: "/portfolio-main/",
  plugins: [react(), routePages],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
