import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Library build: one entry point, identical imports on phone and desktop. */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist-lib",
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "apple-design.js",
      cssFileName: "style",
    },
    rollupOptions: { external: ["react", "react-dom", "react/jsx-runtime"] },
  },
});
