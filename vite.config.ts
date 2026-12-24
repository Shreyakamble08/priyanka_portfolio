import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
// `npm run build` = normal site. `npm run build:single` = one self-contained HTML file.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [react(), tailwind(), ...(mode === "single" ? [viteSingleFile()] : [])],
  build: { outDir: mode === "single" ? "dist-single" : "dist" },
}));
