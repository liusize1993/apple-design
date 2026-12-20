import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Demo site build. Relative base keeps GitHub Pages project sites working. */
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "dist" },
});
