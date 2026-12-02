import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const cvVersion = createHash("sha256")
  .update(readFileSync(new URL("./public/CV.pdf", import.meta.url)))
  .digest("hex")
  .slice(0, 12);

export default defineConfig({
  define: {
    "import.meta.env.VITE_CV_VERSION": JSON.stringify(cvVersion),
  },
  base: "/portfolio-main/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
